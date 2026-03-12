<?php

use App\Http\Controllers\TaskController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes — TaskFlow
|--------------------------------------------------------------------------
*/

Route::prefix('tasks')->group(function () {
    Route::get('/stats',            [TaskController::class, 'stats']);
    Route::get('/',                 [TaskController::class, 'index']);
    Route::post('/',                [TaskController::class, 'store']);
    Route::get('/{task}',           [TaskController::class, 'show']);
    Route::put('/{task}',           [TaskController::class, 'update']);
    Route::delete('/{task}',        [TaskController::class, 'destroy']);
    Route::patch('/{task}/toggle',  [TaskController::class, 'toggle']);
});
