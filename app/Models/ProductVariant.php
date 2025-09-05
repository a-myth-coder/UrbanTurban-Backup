<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProductVariant extends Model
{
    protected $fillable = [
        'product_id','sku','barcode','price','compare_at_price','cost_price','currency',
        'stock','is_active','color','size','weight_g','length_mm','width_mm','height_mm'
    ];

    public function product() { 
        return $this->belongsTo(Product::class);
     }
}
