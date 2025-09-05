<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;
        protected $guarded = [];


    public function variants() {
        return $this->hasMany(ProductVariant::class);
    }
    public function images()   { 
        return $this->hasMany(ProductImage::class); 
    }
    public function image()    {
         return $this->hasOne(ProductImage::class)->where('is_primary', true); 
    }
    public function categories() { 
         return $this->belongsToMany(Category::class, 'category_product'); 
    }


     public function getPrimaryImageUrlAttribute(): ?string
    {
        // Use loaded primary image if present; else first image
        $img = $this->relationLoaded('image')
            ? $this->image
            : $this->images()->where('is_primary', true)->first();

        if (!$img) {
            $img = $this->relationLoaded('images')
                ? $this->images->first()
                : $this->images()->first();
        }

        return $img?->url;
    }
}
