<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;


class ProductImage extends Model
{
    protected $fillable = [
        'product_id','product_variant_id','path','alt','is_primary','position',
        'type','width','height','size_bytes','mime',
    ];
    
    protected $appends = ['url'];


    public function product() {
         return $this->belongsTo(Product::class);
    }
    public function variant() { 
        return $this->belongsTo(ProductVariant::class); 
    }

    public function getUrlAttribute(): ?string
    {
        return $this->path ? Storage::url($this->path) : null;    
    }
}
