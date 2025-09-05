<?php

namespace Database\Seeders;

use App\Models\{Product, ProductVariant, ProductImage, Category};
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $baseDir = resource_path('sample-images');

        if (!is_dir($baseDir)) {
            dump("⚠️ Folder not found: $baseDir");
            return;
        }

        // Map folder name -> category name in DB
        $categoryMap = [
            'baseball' => 'Baseball Cap',
            'bucket'   => 'Bucket Hat',
            'snapback' => 'Snapback',
            'trucker'  => 'Trucker Cap',
        ];

        // Iterate category folders
        foreach ($categoryMap as $folder => $categoryName) {
            $catDir = $baseDir.DIRECTORY_SEPARATOR.$folder;
            if (!is_dir($catDir)) {
                dump("ℹ️ Skipping missing folder: $catDir");
                continue;
            }

            // List all image files in this category directory (no GLOB_BRACE for Windows safety)
            $files = $this->listImageFilesInDir($catDir);
            if (empty($files)) {
                dump("⚠️ No image files in: $catDir");
                continue;
            }

            // Group images by product prefix inside this category (cap1front -> cap1)
            $groups = [];
            foreach ($files as $path) {
                $base = pathinfo($path, PATHINFO_FILENAME); // e.g., cap1front
                $key  = $this->groupKeyFromFilename($base); // e.g., cap1
                $groups[$key][] = $path;
            }

            // Sort inside each group so 'front' comes first, then natural order
            foreach ($groups as &$list) {
                usort($list, function ($a, $b) {
                    return $this->imageOrderWeight($a) <=> $this->imageOrderWeight($b)
                        ?: strnatcasecmp(basename($a), basename($b));
                });
            }
            unset($list);

            // Load matching category row
            $category = Category::where('slug', Str::slug($categoryName))->first();

            // Create one product per group (cap1, cap2, ...)
            foreach ($groups as $key => $paths) {
                // Product name & slug (include category to avoid collisions: baseball-cap1)
                $name = $this->prettyNameFromKey($key);                      // "Cap 1"
                $slug = $this->uniqueSlug(Str::slug("{$folder}-{$key}"));    // "baseball-cap1"

                $product = Product::create([
                    'slug'         => $slug,
                    'name'         => $name,
                    'description'  => "A {$categoryName} called {$name}.",
                    'status'       => 'active',
                    'type'         => 'cap',
                    'price'        => rand(799, 1999),
                    'published_at' => now(),
                ]);

                if ($category) {
                    $product->categories()->syncWithoutDetaching([$category->id]);
                }

                $variant = ProductVariant::firstOrCreate(
                    ['sku' => 'SKU-'.$product->id],
                    [
                        'product_id' => $product->id,
                        'price'      => $product->price,
                        'currency'   => 'INR',
                        'stock'      => rand(5, 50),
                        'is_active'  => true,
                        'color'      => ['Black','Navy','Olive','Maroon'][array_rand([0,1,2,3])],
                        'size'       => ['S','M','L','XL'][array_rand([0,1,2,3])],
                    ]
                );

                // Copy each image to storage and create ProductImage rows
                foreach ($paths as $i => $file) {
                    $ext      = strtolower(pathinfo($file, PATHINFO_EXTENSION));
                    $filename = "{$slug}-".($i+1).".{$ext}";
                    $dest     = "products/{$filename}";

                    if (!Storage::disk('public')->exists($dest)) {
                        Storage::disk('public')->put($dest, file_get_contents($file));
                    }

                    ProductImage::create([
                        'product_id'         => $product->id,
                        // Make the FIRST image primary & tie to variant (so it becomes main in UI)
                        'product_variant_id' => $i === 0 ? $variant->id : null,
                        'path'               => $dest,
                        'alt'                => "{$name} image ".($i+1),
                        'is_primary'         => $i === 0,
                        'position'           => $i,
                        'type'               => 'gallery',
                        'mime'               => $this->guessMime($file, $ext),
                        'size_bytes'         => Storage::disk('public')->size($dest),
                    ]);
                }

                dump("✅ {$product->name} — ".count($paths)." image(s) [Category: {$categoryName}]");
            }
        }
    }

    /** List image files in a directory (Windows-safe, no GLOB_BRACE). */
    protected function listImageFilesInDir(string $dir): array
    {
        $exts = ['jpg','jpeg','png','webp','JPG','JPEG','PNG','WEBP'];
        $all = [];
        foreach ($exts as $e) {
            foreach (glob($dir.DIRECTORY_SEPARATOR."*.{$e}") ?: [] as $f) {
                if (is_file($f)) $all[] = $f;
            }
        }
        return $all;
    }

    /** Extract group key from filename: "cap1front" => "cap1". */
    protected function groupKeyFromFilename(string $base): string
    {
        $s = strtolower($base);
        $s = preg_replace('/[^a-z0-9_-]/i', '', $s);
        // letters+digits at start (cap1, trucker3, snapback2)
        if (preg_match('/^([a-z]+[0-9]+)/i', $s, $m)) return $m[1];
        // fallback: first token up to separator
        if (preg_match('/^([a-z0-9]+)/i', $s, $m)) return $m[1];
        return $s;
    }

    /** Make a nicer product name from key: "cap1" => "Cap 1". */
    protected function prettyNameFromKey(string $key): string
    {
        if (preg_match('/^([a-z]+)([0-9]+)$/i', $key, $m)) {
            return Str::title($m[1]).' '.$m[2];
        }
        return Str::title(str_replace(['-','_'], ' ', $key));
    }

    /** Put likely-hero images first: front/main get lower weight, then side/back/detail. */
    protected function imageOrderWeight(string $path): int
    {
        $b = strtolower(basename($path));
        if (str_contains($b, 'front') || str_contains($b, 'main') || str_contains($b, 'hero')) return 0;
        if (str_contains($b, 'side')) return 5;
        if (str_contains($b, 'back')) return 6;
        if (str_contains($b, 'detail')) return 7;
        return 10; // default
    }

    protected function guessMime(string $file, string $ext): string
    {
        $map = ['jpg'=>'image/jpeg', 'jpeg'=>'image/jpeg', 'png'=>'image/png', 'webp'=>'image/webp'];
        return @mime_content_type($file) ?: ($map[$ext] ?? 'image/'.$ext);
    }

    /** Ensure slug uniqueness (append -2, -3, ...). */
    protected function uniqueSlug(string $base): string
    {
        $slug = $base; $i = 2;
        while (Product::where('slug', $slug)->exists()) {
            $slug = "{$base}-{$i}";
            $i++;
        }
        return $slug;
    }
}
