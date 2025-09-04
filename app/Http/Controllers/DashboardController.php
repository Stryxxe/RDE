<?php
// app/Http/Controllers/DashboardController.php
namespace App\Http\Controllers;

use App\Models\Proposal;
use App\Models\User;
use App\Models\Review;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $role = $user->role->userRole;
        
        $data = [];
        
        if ($role === 'Proponent') {
            $data['myProposals'] = Proposal::where('userID', $user->userID)->count();
            $data['underReview'] = Proposal::where('userID', $user->userID)
                ->where('statusID', 3) // Under Review status
                ->count();
            $data['approved'] = Proposal::where('userID', $user->userID)
                ->where('statusID', 5) // Approved status
                ->count();
        } 
        
        if (in_array($role, ['Reviewer', 'RDD', 'CM', 'OP', 'USUORU'])) {
            $data['pendingReviews'] = Review::where('reviewerID', $user->userID)
                ->whereHas('proposal', function($query) {
                    $query->where('statusID', 3); // Under Review status
                })
                ->count();
                
            $data['completedReviews'] = Review::where('reviewerID', $user->userID)
                ->whereHas('proposal', function($query) {
                    $query->whereIn('statusID', [4, 5, 6]); // Revisions Required, Approved, Rejected
                })
                ->count();
        }
        
        if ($role === 'Admin') {
            $data['totalUsers'] = User::count();
            $data['totalProposals'] = Proposal::count();
            $data['pendingEndorsements'] = Proposal::where('statusID', 2) // Submitted status
                ->count();
        }
        
        // Recent activity
        $data['recentActivity'] = [];
        
        return response()->json($data);
    }
}