<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ProductController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\Auth\GoogleController;

Route::get('/auth/google', [GoogleController::class, 'redirect'])->name('google.redirect');
Route::get('/auth/google/callback', [GoogleController::class, 'callback'])->name('google.callback');

Route::get('/',[HomeController::class,'index']);

// Public-facing product listing and single product pages

Route::get('/products', [ProductController::class, 'index'])->name('products.index');
Route::get('/products/{product}', [ProductController::class, 'show'])->name('products.show');
Route::get('/about', function(){

    return inertia('About');
    
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::get('/cart', [CartController::class,'index'])->name('cart.index');
Route::post('/cart/add/{variantId}', [CartController::class,'add'])->name('cart.add');
Route::post('/cart/update/{itemId}', [CartController::class,'update'])->name('cart.update');
Route::delete('/cart/remove/{itemId}', [CartController::class,'remove'])->name('cart.remove');
Route::delete('/cart/clear', [CartController::class,'clear'])->name('cart.clear');

require __DIR__.'/auth.php';
