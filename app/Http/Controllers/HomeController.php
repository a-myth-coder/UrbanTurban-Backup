<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index() {

        $products = Product::all();

        return Inertia::render('Home',[
            'products' => $products,
            'auth' => [
            'check' => auth()->check(),
            'user' => auth()->user(),
        ],
        ]);
    }
}
