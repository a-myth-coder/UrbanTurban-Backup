<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Cart extends Model
{
    protected $fillable = ['user_id','session_id', 'currency', 'last_activity_at'];

    public function user(){

        return $this->belongsTo(User::class);
    }

    public function items() {
        return $this->hasMany(CartItem::class);
    }

    public function scopeForUserOrSession($q, $userId, $sessionId) {
        return $q->when($userId, fn($q)=>$q->where('user_id',$userId),
                 fn($q)=>$q->where('session_id',$sessionId));   
     }
}
