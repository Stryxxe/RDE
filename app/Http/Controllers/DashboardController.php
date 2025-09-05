<?php

namespace App\Http\Controllers;

use App\Models\Proposal;
use App\Models\User;
use App\Models\Review;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        
        if (!$user) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $role = $user->role->userRole ?? null;
        $data = [];
        
        try {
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
            
            // Recent activity - you'll need to implement this based on your activity logging
            $data['recentActivity'] = [];
            
            return response()->json($data);
            
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to load dashboard data',
                'message' => $e->getMessage()
            ], 500);
        }
    }
}