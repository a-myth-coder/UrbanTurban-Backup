<?php

namespace App\Http\Controllers;

use App\Models\ProductVariant;
use App\Services\CartService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CartController extends Controller
{
    public function index(CartService $cart)
    {
        $c = $cart->getOrCreateCart()->load([
            'items.variant.product' => fn($q) => $q->select('id','product_id','price','sku')
        ]);

        return Inertia::render('Cart', [
            'cart' => [
                'id' => $c->id,
                'currency' => $c->currency,
                'items' => $c->items->map(function($i){
                    return [
                        'id' => $i->id,
                        'quantity' => $i->quantity,
                        'price_at_add' => $i->price_at_add,
                        'line_total' => $i->line_total,
                        'variant' => [
                            'id' => $i->variant->id,
                            'price' => $i->variant->price,
                            'sku' => $i->variant->sku,
                            'color' => $i->variant->color,
                            'size'  => $i->variant->size,
                            'product' => [
                                'id' => $i->variant->product->id,
                                'name' => $i->variant->product->name ?? $i->variant->product->title ?? 'Product',
                                'slug' => $i->variant->product->slug ?? null,
                            ]
                        ]
                    ];
                }),
                'subtotal' => $c->items->sum(fn($i) => $i->line_total),
            ],
        ]);
    }

    public function add(Request $request, CartService $cart, int $variantId)
    {
        $qty = max(1, (int) $request->input('qty', 1));
        $cart->addItem($variantId, $qty);
        return back()->with('success', 'Added to cart');
    }

    public function update(Request $request, CartService $cart, int $itemId)
    {
        $qty = (int) $request->input('qty', 1);
        $cart->updateQty($itemId, $qty);
        return back()->with('success', 'Cart updated');
    }

    public function remove(CartService $cart, int $itemId)
    {
        $cart->removeItem($itemId);
        return back()->with('success', 'Item removed');
    }

    public function clear(CartService $cart)
    {
        $cart->clear();
        return back()->with('success', 'Cart cleared');
    }
}
