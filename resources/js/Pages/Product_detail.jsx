import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { Heart } from 'lucide-react';

export default function Show({ product }) {
    const discount = product.original_price
        ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
        : null;

    return (
        <>
            <Head title={product.title} />
            <AppLayout>
                <div className="max-w-7xl mx-auto px-4 py-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Product Image */}
                        <div className="bg-gray-100 rounded-xl overflow-hidden">
                            <img
                                src={product.image}
                                alt={product.title}
                                className="w-full h-full object-cover rounded-xl transition-transform duration-300 hover:scale-105"
                            />
                        </div>

                        {/* Product Info */}
                        <div className="flex flex-col justify-between">
                            <div>
                                <h2 className="text-gray-500 text-sm uppercase tracking-wide">{product.brand}</h2>
                                <h1 className="text-2xl font-bold text-gray-900 mt-1">{product.title}</h1>

                                {/* Price */}
                                <div className="mt-4 flex items-center gap-2">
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

                                {/* Description */}
                                <div className="mt-6">
                                    <h4 className="text-sm font-medium mb-1">Product Details</h4>
                                    <p className="text-gray-700 text-sm leading-relaxed">{product.description}</p>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="mt-8 flex gap-4">
                                <button className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 rounded-md text-sm transition">
                                    Add to Bag
                                </button>
                                <button className="p-3 border rounded-md hover:text-red-500 transition">
                                    <Heart className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </AppLayout>
        </>
    );
}
