<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $t) {
            $t->id();
            $t->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();

            $t->enum('status', ['pending','paid','processing','shipped','delivered','cancelled','refunded'])->default('pending')->index();

            $t->decimal('subtotal', 10, 2);
            $t->decimal('discount_total', 10, 2)->default(0);
            $t->decimal('shipping_total', 10, 2)->default(0);
            $t->decimal('tax_total', 10, 2)->default(0);
            $t->decimal('grand_total', 10, 2);
            $t->char('currency', 3)->default('INR');

            // Billing snapshot
            $t->string('billing_name')->nullable();
            $t->string('billing_phone', 32)->nullable();
            $t->string('billing_address1')->nullable();
            $t->string('billing_address2')->nullable();
            $t->string('billing_city')->nullable();
            $t->string('billing_state')->nullable();
            $t->string('billing_postcode', 16)->nullable();
            $t->string('billing_country', 2)->nullable();

            // Shipping snapshot
            $t->string('shipping_name')->nullable();
            $t->string('shipping_phone', 32)->nullable();
            $t->string('shipping_address1')->nullable();
            $t->string('shipping_address2')->nullable();
            $t->string('shipping_city')->nullable();
            $t->string('shipping_state')->nullable();
            $t->string('shipping_postcode', 16)->nullable();
            $t->string('shipping_country', 2)->nullable();

            $t->dateTime('placed_at')->index();
            $t->softDeletes();
            $t->timestamps();

            $t->index(['user_id','placed_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
