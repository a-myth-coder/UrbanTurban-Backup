<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Category;
use Illuminate\Support\Str;



class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $map = [
            'Caps' => ['Baseball Cap','Trucker Cap','Snapback','Dad Hat','Bucket Hat'],
        ];

        foreach ($map as $root => $children) {
            $rootCat = Category::firstOrCreate(
                ['slug' => Str::slug($root)],
                ['name' => $root, 'is_active' => true]
            );

            foreach ($children as $child) {
                Category::firstOrCreate(
                    ['slug' => Str::slug($child)],
                    ['name' => $child, 'parent_id' => $rootCat->id, 'is_active' => true]
                );
            }
        }
    }
}
