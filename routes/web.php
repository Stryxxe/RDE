<?php
use Illuminate\Support\Facades\Route;

// API routes
Route::prefix('api')->group(function () {
    require __DIR__.'/api.php';
});

// Catch-all route to serve React app
Route::get('/{any}', function () {
    return view('app');
})->where('any', '.*');