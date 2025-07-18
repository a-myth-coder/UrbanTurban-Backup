import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="relative isolate w-full overflow-hidden text-gray-800">
            {/* 🔥 Animated Gradient Background (Same as Hero) */}
            <div className="absolute inset-0 w-screen h-full z-0 bg-gradient-to-r from-pink-100 via-indigo-50 to-purple-100 bg-[length:200%_200%] animate-gradient-x" />

            {/* 🌫️ Top Fade to White — made taller and softer */}
            <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none" />

            {/* 🌫️ Bottom Fade to White */}
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none" />

            {/* 🌫️ Left & Right Edge Fade */}
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white via-white/60 to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white via-white/60 to-transparent z-10 pointer-events-none" />

            {/* 🌫️ Center Soft White Overlay */}
            <div className="absolute inset-0 bg-white/20 mix-blend-lighten z-10 pointer-events-none" />

            {/* 💎 Footer Content */}
            <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {/* Brand Info */}
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Urban Turban</h3>
                        <p className="text-sm text-gray-700 leading-relaxed">
                            Premium headwear crafted with culture and style. Express yourself with our unique range of caps.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                            <li><a href="/" className="hover:text-indigo-600 transition">Home</a></li>
                            <li><a href="/about" className="hover:text-indigo-600 transition">About</a></li>
                            <li><a href="/dashboard" className="hover:text-indigo-600 transition">Dashboard</a></li>
                            <li><a href="/profile" className="hover:text-indigo-600 transition">Profile</a></li>
                        </ul>
                    </div>

                    {/* Contact & Socials */}
                    <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-4">Contact</h4>
                        <ul className="text-sm text-gray-700 space-y-2 mb-4">
                            <li>Email: support@urbanturban.com</li>
                            <li>Phone: +91 98765 43210</li>
                            <li>Instagram: @urbanturban_official</li>
                        </ul>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-600 hover:text-pink-600 transition">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="text-gray-600 hover:text-indigo-600 transition">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="text-gray-600 hover:text-blue-500 transition">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Copyright */}
                <div className="mt-10 pt-8  border-t border-gray-300 text-center text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} Urban Turban. All rights reserved.
                </div>


            </div>
        </footer>
    );
}
