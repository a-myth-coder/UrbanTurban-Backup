import React from "react";

export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white py-5 mt-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand Info */}
                    <div>
                        <h3 className="text-xl font-bold mb-2">Urban Turban</h3>
                        <p className="text-sm text-gray-400">
                            Premium headwear crafted with culture and style. Express yourself with our unique range of caps.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="/" className="hover:text-white">Home</a></li>
                            <li><a href="/about" className="hover:text-white">About</a></li>
                            <li><a href="/dashboard" className="hover:text-white">Dashboard</a></li>
                            <li><a href="/profile" className="hover:text-white">Profile</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-semibold mb-3">Contact</h4>
                        <ul className="text-sm text-gray-400 space-y-2">
                            <li>Email: support@urbanturban.com</li>
                            <li>Phone: +91 98765 43210</li>
                            <li>Instagram: @urbanturban_official</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} Urban Turban. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
