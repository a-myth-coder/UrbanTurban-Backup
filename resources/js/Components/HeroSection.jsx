import React from "react";
import { Link } from "@inertiajs/react";

export default function HeroSection() {
    return (
        <div className="relative isolate w-full overflow-hidden pt-14 bg-white">
            {/* 🔥 Animated Gradient Background */}
            <div className="absolute inset-0 w-screen h-full z-0 bg-gradient-to-r from-pink-100 via-indigo-50 to-purple-100 bg-[length:200%_200%] animate-gradient-x" />

            {/* 🌫️ Top Fade to White */}
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none" />

            {/* 🌫️ Bottom Fade to Gray-100 */}
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-gray-100 to-transparent z-10 pointer-events-none" />

            {/* 🌫️ Left & Right Edge Fade */}
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white via-white/60 to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white via-white/60 to-transparent z-10 pointer-events-none" />

            {/* 🌫️ Center Soft Fade Overlay */}
            <div className="absolute inset-0 bg-white/20 mix-blend-lighten z-10 pointer-events-none" />

            {/* 💎 Hero Content */}
            <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-36 text-center">
                <h1 className="text-5xl font-semibold tracking-tight text-gray-900 sm:text-7xl">
                    Style That Speaks.
                </h1>
                <p className="mt-8 text-lg font-medium text-gray-600 sm:text-xl">
                    Discover exclusive caps for every vibe — only at Urban Turban.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                    <Link
                        href="/products"
                        className="rounded-md bg-black px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-gray-900"
                    >
                        Shop Now
                    </Link>
                    <Link
                        href="/about"
                        className="text-sm font-semibold text-gray-900"
                    >
                        Learn more <span aria-hidden="true">→</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
