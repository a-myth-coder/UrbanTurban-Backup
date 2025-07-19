import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { Heart } from 'lucide-react';

export default function Show({ product }) {
    const discount = product.original_price
        ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
        : null;

    // Simulated gallery images (you can replace with product.gallery if available)
    const galleryImages = product.images ?? [
        '/images/trucker.jpg',
        '/images/trucker.jpg',
        '/images/trucker.jpg',
    ];

    const [selectedImage, setSelectedImage] = useState(galleryImages[0]);

    return (
        <>
            <Head title={product.title} />
            <AppLayout>
                <div className="max-w-7xl mx-auto px-4 py-10 relative">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Image Gallery */}
                        <div>
                            <div className="relative bg-gray-100 rounded-xl overflow-hidden group">
                                {discount && (
                                    <div className="absolute top-4 left-4 bg-green-600 text-white text-xs px-2 py-1 rounded shadow">
                                        {discount}% OFF
                                    </div>
                                )}
                                <img
                                    src={selectedImage}
                                    alt={product.title}
                                    className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>

                            {/* Thumbnail Slider */}
                            <div className="mt-4 flex gap-2 overflow-x-auto">
                                {galleryImages.map((img, index) => (
                                    <img
                                        key={index}
                                        src={img}
                                        onClick={() => setSelectedImage(img)}
                                        className={`w-20 h-20 object-cover rounded-lg border-2 cursor-pointer transition ${selectedImage === img ? 'border-pink-500' : 'border-transparent'
                                            }`}
                                        alt={`Thumb ${index}`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="flex flex-col justify-between">
                            <div>
                                <h2 className="text-gray-500 text-sm uppercase tracking-wide">{product.brand}</h2>
                                <h1 className="text-2xl font-bold text-gray-900 mt-1">{product.title}</h1>

                                <div className="mt-2 flex items-center gap-1 text-yellow-500 text-sm">
                                    {'⭐'.repeat(4)}<span className="text-gray-500 ml-2">(123 reviews)</span>
                                </div>

                                <div className="mt-4 flex items-center gap-3">
                                    <span className="text-xl font-bold text-pink-600">₹{product.price}</span>
                                    {product.original_price && (
                                        <>
                                            <span className="line-through text-gray-400 text-sm">
                                                ₹{product.original_price}
                                            </span>
                                            <span className="text-green-600 text-sm font-medium">
                                                {discount}% OFF
                                            </span>
                                        </>
                                    )}
                                </div>

                                <div className="mt-6">
                                    <h4 className="text-sm font-medium mb-1">Product Details</h4>
                                    <p className="text-gray-700 text-sm leading-relaxed">{product.description}</p>
                                </div>

                                <div className="mt-6 text-sm text-gray-500 space-y-1">
                                    <p>✅ Free shipping on orders over ₹500</p>
                                    <p>🔁 7-day easy returns</p>
                                    <p>🔒 100% secure payments</p>
                                </div>
                            </div>

                            {/* Desktop Buttons */}
                            <div className="mt-8 hidden md:flex gap-4">
                                <button className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 rounded-md text-sm transition">
                                    Add to Bag
                                </button>
                                <button className="p-3 border rounded-md hover:text-red-500 transition">
                                    <Heart className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Sticky CTA */}
                    <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-md px-4 py-3 z-50 md:hidden">
                        <div className="flex gap-4">
                            <button className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 rounded-md text-sm transition">
                                Add to Bag
                            </button>
                            <button className="p-3 border rounded-md hover:text-red-500 transition">
                                <Heart className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </AppLayout>
        </>
    );
}
