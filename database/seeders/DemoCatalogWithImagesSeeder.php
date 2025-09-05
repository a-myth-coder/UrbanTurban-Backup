<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\ProductImage;
use App\Models\ProductVariant;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class DemoCatalogWithImagesSeeder extends Seeder
{
    public function run(): void
    {
        $dir = storage_path('app/seed_images');
        if (!is_dir($dir)) {
            $this->command->warn("No seed_images folder found at: {$dir}");
            return;
        }

        $files = collect(scandir($dir))
            ->filter(fn($f) => preg_match('/\.(jpe?g|png|webp)$/i', $f))
            ->values();

        if ($files->isEmpty()) {
            $this->command->warn("No image files found in seed_images.");
            return;
        }

        foreach ($files as $i => $filename) {
            $absolute = $dir . DIRECTORY_SEPARATOR . $filename;

            // Build product attributes from filename
            $name = Str::of(pathinfo($filename, PATHINFO_FILENAME))
                ->replace(['_', '-'], ' ')
                ->title();

            $slug = Str::slug($name) . '-' . Str::random(5);

            // Create product
            $product = Product::create([
                'type'         => 'cap',           // adjust if you use enum values
                'name'         => $name,
                'slug'         => $slug,
                'description'  => 'Demo product seeded from local images.',
                'status'       => 'active',        // adjust to your enum values
                'published_at' => now(),
            ]);

            // Create a default active variant
            $variant = ProductVariant::create([
                'product_id' => $product->id,
                'sku'        => 'SKU-' . strtoupper(Str::random(6)),
                'price'      => 899 + ($i * 10),
                'currency'   => 'INR',
                'stock'      => 25,
                'is_active'  => true,
                'color'      => null,
                'size'       => 'Free',
            ]);

            // Store image under public disk: products/{product_id}/original-name.ext
            $storedPath = Storage::disk('public')->putFileAs(
                "products/{$product->id}",
                new \Illuminate\Http\File($absolute),
                $filename
            );

            // Create ProductImage record (primary)
            ProductImage::create([
                'product_id' => $product->id,
                'product_variant_id' => null, // or $variant->id if variant-specific
                'path'       => $storedPath,
                'alt'        => $name,
                'is_primary' => true,
                'position'   => 1,
                'mime'       => \Illuminate\Support\Facades\File::mimeType($absolute) ?: null,
                'size_bytes' => filesize($absolute) ?: null,
            ]);
        }
    }
}
