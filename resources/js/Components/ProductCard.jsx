import React from 'react';
import { Link } from '@inertiajs/react';
import { Heart } from 'lucide-react';

export default function ProductCard({ product }) {
    return (
        <Link href={route('products.show', { product: product.id })}>
            <div className="bg-white border rounded-lg overflow-hidden shadow hover:shadow-md transition flex flex-col hover:scale-[1.01] duration-300">
                {/* Image */}
                <div className="aspect-square bg-gray-100 overflow-hidden">
                    <img
                        // src={product.image}
                        src='/images/trucker.jpg'
                        alt={product.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Info */}
                <div className="p-4 flex flex-col justify-between flex-1">
                    <div>
                        <h2 className="text-sm text-gray-500">{product.brand ?? 'Brand'}</h2>
                        <h3 className="text-md font-semibold text-gray-900 line-clamp-1">{product.title}</h3>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                        <span className="text-blue-600 font-semibold text-lg">₹{product.price}</span>
                        <Heart className="w-5 h-5 text-gray-400" />
                    </div>
                </div>
            </div>
        </Link>
    );
}
