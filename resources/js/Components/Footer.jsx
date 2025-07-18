import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="relative w-full bg-gray-50 text-gray-700 overflow-hidden">
            {/* Background elements (unchanged) */}
            <div className="absolute inset-0 w-full h-full z-0 bg-gradient-to-r from-pink-100 via-indigo-50 to-purple-100 bg-[length:200%_200%] animate-gradient-x" />
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white via-white/60 to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white via-white/60 to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-0 bg-white/20 mix-blend-lighten z-10 pointer-events-none" />

            {/* Main footer content */}
            <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8">
                {/* Three equal columns */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start justify-items-center md:justify-items-start">
                    {/* Brand Info - Centered on mobile, left-aligned on desktop */}
                    <div className="text-center md:text-left w-full max-w-xs">
                        <h3 className="text-2xl font-bold text-gray-800 mb-3">Urban Turban</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Premium headwear crafted with culture and style. Express yourself with our unique range of caps.
                        </p>
                    </div>

                    {/* Quick Links - Centered on all screens */}
                    <div className="text-center w-full max-w-xs">
                        <h4 className="text-lg font-semibold text-gray-800 mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><a href="/" className="hover:text-indigo-600 transition">Home</a></li>
                            <li><a href="/about" className="hover:text-indigo-600 transition">About</a></li>
                            <li><a href="/dashboard" className="hover:text-indigo-600 transition">Dashboard</a></li>
                            <li><a href="/profile" className="hover:text-indigo-600 transition">Profile</a></li>
                        </ul>
                    </div>

                    {/* Contact + Social - Centered on mobile, right-aligned on desktop */}
                    <div className="text-center md:text-right w-full max-w-xs">
                        <h4 className="text-lg font-semibold text-gray-800 mb-4">Contact</h4>
                        <ul className="text-sm text-gray-600 space-y-2 mb-4">
                            <li>Email: support@urbanturban.com</li>
                            <li>Phone: +91 98765 43210</li>
                            <li>Instagram: @urbanturban_official</li>
                        </ul>
                        <div className="flex justify-center md:justify-end space-x-4">
                            <a href="#" className="text-gray-500 hover:text-red-600 transition">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="text-gray-500 hover:text-indigo-600 transition">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="text-gray-500 hover:text-blue-600 transition">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright section - sits flush at bottom */}
                <div className="w-full border-t border-gray-300 mt-8 pt-4 text-center text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} Urban Turban. All rights reserved.
                </div>
            </div>
        </footer>
    );
}