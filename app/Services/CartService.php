<?php

namespace App\Services;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\ProductVariant;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class CartService {

    public function getOrCreateCart():Cart {

    $userId = Auth::id();
    $session = session()->getId();

    $$attrs = $userId ? ['user_id'=>$userId] : ['session_id'=>$sessionId];

        return Cart::firstOrCreate($attrs, [
            'currency' => 'INR',
            'last_activity_at' => now(),
        ]);

    }

    public function addItem(int $variantId, int $qty = 1): CartItem {

        $cart = $this->getOrCreateCart();
        $variant = ProductVariant::findorFail($variantId);

        $item = $cart->items()->where('product_variant_id',$variantId)->first();

        if($item) {
            $item->update(['quantity'=> DB::raw('quantity +' .$qty)]);
        }else{
            $item = $cart->items()->create([
                'product_variant_id' => $variantId,
                'quantity' => $qty,
                'price_at_add' => $variant->price,
            ]);
        }

        $cart->update(['last_activity_at'=>now()]);

        return $item->fresh('variant.product');

    }

     public function updateQty(int $itemId, int $qty): void
    {
        $cart = $this->getOrCreateCart();
        $item = $cart->items()->whereKey($itemId)->firstOrFail();

        if ($qty <= 0) { $item->delete(); }
        else { $item->update(['quantity'=>$qty]); }

        $cart->update(['last_activity_at'=>now()]);
    }

    public function removeItem(int $itemId): void
    {
        $cart = $this->getOrCreateCart();
        $cart->items()->whereKey($itemId)->delete();
        $cart->update(['last_activity_at'=>now()]);
    }

    public function clear(): void
    {
        $cart = $this->getOrCreateCart();
        $cart->items()->delete();
        $cart->update(['last_activity_at'=>now()]);
    }

    public function adoptSessionCartToUser(int $userId, string $sessionId): void
    {
        $sessionCart = Cart::where('session_id',$sessionId)->first();
        if (!$sessionCart) return;

        $userCart = Cart::firstOrCreate(['user_id'=>$userId], [
            'currency' => $sessionCart->currency ?? 'INR',
            'last_activity_at' => now(),
        ]);

        foreach ($sessionCart->items as $it) {
            $existing = $userCart->items()->where('product_variant_id',$it->product_variant_id)->first();
            if ($existing) {
                $existing->update(['quantity' => $existing->quantity + $it->quantity]);
                $it->delete();
            } else {
                $it->update(['cart_id'=>$userCart->id]);
            }
        }

        $sessionCart->delete();
        $userCart->update(['last_activity_at'=>now()]);
    }





}


?>