<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;
use Illuminate\Support\Str;
use Illuminate\Auth\Events\Registered; 

class GoogleController extends Controller
{
    public function redirect()
    {
        return Socialite::driver('google')->redirect();
        // If you’re behind a proxy or using API-only flows, use ->stateless()
    }

    public function callback()
    {
        $google = Socialite::driver('google')->stateless()->user();

        // Optional: store Google id on the user model
        $user = User::updateOrCreate(
            ['email' => $google->getEmail()],
            [
                'name' => $google->getName() ?: $google->getNickname() ?: 'Google User',
                'google_id' => $google->getId(),
                // set a random password so the column is not null
                'password' => bcrypt(Str::random(32)),
                // optionally: 'avatar' => $google->getAvatar(),
            ]
        );
        if ($user->wasRecentlyCreated) {
    event(new Registered($user));
}

        Auth::login($user, remember: true);
        app(\App\Services\CartService::class)->adoptSessionCartToUser($user->id, session()->getId());


        return redirect()->intended('/'); // or your dashboard route
    }
}
