<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Category;            
use App\Models\ProductImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

use Inertia\Inertia;


class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
   public function index(Request $request)
    {
        $perPage = $request->integer('per_page', 12);

    // Accept either ?category=slug or ?categories[]=slug
    $slugs = collect((array) $request->input('categories', []));
    if ($request->filled('category')) {
        $slugs->push($request->string('category'));
    }
    $slugs = $slugs->filter()->map(fn($s) => (string) $s)->unique();

    // Resolve slugs -> IDs (also allow numeric ids just in case)
    $categoryIds = collect();
    if ($slugs->isNotEmpty()) {
        $idsBySlug = Category::whereIn('slug', $slugs)->pluck('id');
        $idsByNum  = Category::whereIn('id', $slugs->filter(fn($v)=>ctype_digit((string)$v)))->pluck('id');
        $categoryIds = $idsBySlug->merge($idsByNum)->unique()->values();
    }

    $query = Product::query();

    if ($categoryIds->isNotEmpty()) {
        $query->whereHas('categories', fn($q) => $q->whereIn('categories.id', $categoryIds));
    }

    // Subselects to keep list lightweight
    $query->addSelect([
        'default_variant_id' => ProductVariant::select('id')
            ->whereColumn('product_variants.product_id', 'products.id')
            ->where('is_active', true)->orderBy('id')->limit(1),
        'default_price' => ProductVariant::select('price')
            ->whereColumn('product_variants.product_id', 'products.id')
            ->where('is_active', true)->orderBy('id')->limit(1),
        'primary_image_path' => ProductImage::select('path')
            ->whereColumn('product_images.product_id', 'products.id')
            ->orderByDesc('is_primary')->orderBy('position')->limit(1),
    ])->orderByDesc('products.id');

    $products = $query
        ->paginate($perPage)
        ->withQueryString() // <- keeps ?category=... in next/prev links
        ->through(function ($p) {
            return [
                'id' => $p->id,
                'name' => $p->name ?? $p->title ?? 'Product',
                'slug' => $p->slug,
                'price' => $p->default_price,
                'default_variant_id' => $p->default_variant_id,
                'image_url' => $p->primary_image_path ? Storage::url($p->primary_image_path) : null,
            ];
        });

    // Sidebar categories
    $categories = Category::query()
        ->where('is_active', true)
        ->orderBy('name')
        ->get(['id','name','slug']);

    return $request->wantsJson()
        ? response()->json($products)
        : Inertia::render('Products', [
            'products'        => $products,
            'categories'      => $categories,
            'currentCategory' => $slugs->first() ?? null, // for UI highlight
        ]);
    }
    

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
            $product->load([
            'images' => fn ($q) => $q->orderByDesc('is_primary')->orderBy('position')->orderBy('id'),
            'categories:id,name,slug',
            'variants' => fn ($q) => $q->where('is_active', true)->orderBy('id'),
        ]);

        // Pick a primary image (first after ordering)
        $primary = $product->images->first();

        // Shape the payload the React page expects
        $payload = [
            'id'          => $product->id,
            'name'        => $product->name ?? $product->title ?? 'Product',
            'slug'        => $product->slug,
            'description' => $product->description,
            'price'       => $product->price ?? optional($product->variants->first())->price,
            'image_url'   => $primary ? Storage::url($primary->path) : null,
            'images'      => $product->images->map(fn ($img) => [
                'url' => Storage::url($img->path),
                'alt' => $img->alt ?? $product->name,
            ])->values(),
            'categories'  => $product->categories->map(fn ($c) => [
                'id' => $c->id, 'name' => $c->name, 'slug' => $c->slug
            ])->values(),
            // If you later add discount UI, you can also send:
            // 'compare_at_price' => optional($product->variants->first())->compare_at_price,
        ];

        return Inertia::render('Product_detail', ['product' => $payload]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        //
    }
}
