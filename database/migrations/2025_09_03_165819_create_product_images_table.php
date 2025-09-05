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
        Schema::create('product_images', function (Blueprint $t) {
           $t->id();
            $t->foreignId('product_id')->constrained('products')->cascadeOnDelete();
            $t->foreignId('product_variant_id')->nullable()->constrained('product_variants')->nullOnDelete();

            $t->string('path'); // storage path, not full URL
            $t->string('alt')->nullable();
            $t->boolean('is_primary')->default(false);
            $t->unsignedSmallInteger('position')->default(0);
            $t->string('type', 32)->nullable(); // gallery, thumb, etc.

            $t->unsignedInteger('width')->nullable();
            $t->unsignedInteger('height')->nullable();
            $t->unsignedBigInteger('size_bytes')->nullable();
            $t->string('mime', 64)->nullable();

            $t->softDeletes();
            $t->timestamps();

            $t->index(['product_id','position']);
            $t->index('product_variant_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product_images');
    }
};
