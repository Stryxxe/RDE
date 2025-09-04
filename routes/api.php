<?php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/login', [App\Http\Controllers\AuthController::class, 'login']);
Route::post('/logout', [App\Http\Controllers\AuthController::class, 'logout'])->middleware('auth:sanctum');

Route::middleware('auth:sanctum')->group(function () {
    // User routes
    Route::get('/user', [App\Http\Controllers\AuthController::class, 'user']);
    
    // Proposals routes with role-based access
    Route::get('/proposals', [App\Http\Controllers\ProposalController::class, 'index']);
    Route::post('/proposals', [App\Http\Controllers\ProposalController::class, 'store'])->middleware('role:Proponent');
    Route::get('/proposals/{id}', [App\Http\Controllers\ProposalController::class, 'show']);
    Route::put('/proposals/{id}', [App\Http\Controllers\ProposalController::class, 'update'])->middleware('role:Proponent,Admin');
    Route::delete('/proposals/{id}', [App\Http\Controllers\ProposalController::class, 'destroy'])->middleware('role:Admin');
    
    // Dashboard route
    Route::get('/dashboard', [App\Http\Controllers\DashboardController::class, 'index']);
});