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
        Schema::table('products', function (Blueprint $t) {
            if (!Schema::hasColumn('products', 'name')) {
                $t->string('name')->nullable()->after('id');
            }
            if (!Schema::hasColumn('products', 'slug')) {
                $t->string('slug')->nullable()->unique()->after('name');
            }
            
            if (!Schema::hasColumn('products', 'type')) {
                $t->enum('type', ['cap','apparel'])->default('cap')->after('name');
            }
            if (!Schema::hasColumn('products', 'status')) {
                $t->enum('status', ['draft','active','archived'])->default('active')->index()->after('type');
            }
            if (!Schema::hasColumn('products', 'tax_class')) {
                $t->string('tax_class', 32)->nullable()->after('status');
            }
            if (!Schema::hasColumn('products', 'published_at')) {
                $t->dateTime('published_at')->nullable()->after('tax_class');
            }
            if (!Schema::hasColumn('products', 'deleted_at')) {
                $t->softDeletes();
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('products', function (Blueprint $t) {
            //
        });
    }
};
