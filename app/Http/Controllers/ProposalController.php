<?php
// app/Http/Controllers/ProposalController.php
namespace App\Http\Controllers;

use App\Models\Proposal;
use App\Models\File;
use App\Models\Checklist;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class ProposalController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        
        if ($user->role->userRole === 'Proponent') {
            $proposals = Proposal::where('userID', $user->userID)
                ->with(['status', 'files', 'reviews', 'reviews.reviewer', 'reviews.decision'])
                ->get();
        } else {
            $proposals = Proposal::with(['status', 'user', 'files', 'reviews', 'reviews.reviewer', 'reviews.decision'])
                ->get();
        }

        return response()->json($proposals);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'researchTitle' => 'required|string|max:255',
            'revisionFile' => 'nullable|file|mimes:pdf,doc,docx|max:10240',
            'matrixOfCompliance' => 'nullable|json',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $proposal = new Proposal();
        $proposal->researchTitle = $request->researchTitle;
        $proposal->userID = $request->user()->userID;
        $proposal->statusID = 1; // Draft status
        $proposal->matrixOfCompliance = $request->matrixOfCompliance ? json_decode($request->matrixOfCompliance, true) : null;

        if ($request->hasFile('revisionFile')) {
            $file = $request->file('revisionFile');
            $fileName = time() . '_' . $file->getClientOriginalName();
            $filePath = $file->storeAs('revisions', $fileName, 'public');
            $proposal->revisionFile = $filePath;
        }

        $proposal->save();

        return response()->json([
            'message' => 'Proposal created successfully',
            'proposal' => $proposal
        ], 201);
    }

    public function show($id)
    {
        $proposal = Proposal::with(['status', 'user', 'files', 'checklist', 'reviews', 'reviews.reviewer', 'reviews.decision', 'endorsement'])
            ->findOrFail($id);

        return response()->json($proposal);
    }

    public function update(Request $request, $id)
    {
        $proposal = Proposal::findOrFail($id);

        if ($proposal->userID !== $request->user()->userID && $request->user()->role->userRole !== 'Admin') {
            return response()->json([
                'message' => 'Unauthorized'
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'researchTitle' => 'required|string|max:255',
            'revisionFile' => 'nullable|file|mimes:pdf,doc,docx|max:10240',
            'matrixOfCompliance' => 'nullable|json',
            'statusID' => 'nullable|exists:status,statusID',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $proposal->researchTitle = $request->researchTitle;
        $proposal->matrixOfCompliance = $request->matrixOfCompliance ? json_decode($request->matrixOfCompliance, true) : null;

        if ($request->has('statusID')) {
            $proposal->statusID = $request->statusID;
        }

        if ($request->hasFile('revisionFile')) {
            // Delete old file if exists
            if ($proposal->revisionFile) {
                Storage::disk('public')->delete($proposal->revisionFile);
            }

            $file = $request->file('revisionFile');
            $fileName = time() . '_' . $file->getClientOriginalName();
            $filePath = $file->storeAs('revisions', $fileName, 'public');
            $proposal->revisionFile = $filePath;
        }

        $proposal->save();

        return response()->json([
            'message' => 'Proposal updated successfully',
            'proposal' => $proposal
        ]);
    }

    public function destroy($id)
    {
        $proposal = Proposal::findOrFail($id);
        $proposal->delete();

        return response()->json([
            'message' => 'Proposal deleted successfully'
        ]);
    }
}