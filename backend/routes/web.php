<?php

use Illuminate\Support\Facades\Route;

Route::get('/', fn() => response()->json([
    'app'     => 'TaskFlow API',
    'version' => '1.0.0',
    'status'  => 'running',
]));
