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
        Schema::create('product_variants', function (Blueprint $t) {
           $t->id();
            $t->foreignId('product_id')->constrained('products')->cascadeOnDelete();
            $t->string('sku')->unique();
            $t->string('barcode')->nullable();

            $t->decimal('price', 10, 2);
            $t->decimal('compare_at_price', 10, 2)->nullable();
            $t->decimal('cost_price', 10, 2)->nullable();
            $t->char('currency', 3)->default('INR');

            $t->unsignedInteger('stock')->default(0);
            $t->boolean('is_active')->default(true);

            // Simple options now (can generalize later)
            $t->string('color', 32)->nullable();
            $t->string('size', 32)->nullable();

            // Optional dims for shipping
            $t->unsignedInteger('weight_g')->nullable();
            $t->unsignedInteger('length_mm')->nullable();
            $t->unsignedInteger('width_mm')->nullable();
            $t->unsignedInteger('height_mm')->nullable();

            $t->softDeletes();
            $t->timestamps();

            $t->index('product_id');
            $t->index('is_active');
            $t->index('stock');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product_variants');
    }
};
