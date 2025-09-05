// resources/js/Components/ProductCard.jsx
import React from 'react';
import { Link } from '@inertiajs/react';
import { Heart } from 'lucide-react';

export default function ProductCard({ product }) {
    const name = product?.name ?? 'Product';
    const price = Number(product?.price ?? 0).toFixed(2);
    const imgSrc = product?.image_url ? `${product.image_url}?p=${product.id}` : null;
    const category =
        Array.isArray(product?.categories) && product.categories.length
            ? product.categories[0]?.name
            : null;

    const showHrefParams = { product: product.id };

    return (
        <Link href={route('products.show', showHrefParams)} aria-label={name}>
            <div
                className="
          group relative flex flex-col overflow-hidden rounded-2xl
          bg-white ring-1 ring-black/5 shadow-sm hover:shadow-md
          transition-transform duration-200 hover:scale-[1.01]
        "
            >
                {/* Image */}
                <div className="relative aspect-square bg-neutral-100 overflow-hidden">
                    {imgSrc ? (
                        <img
                            src={imgSrc}
                            alt={name}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            loading="lazy"
                            decoding="async"
                        />
                    ) : (
                        <div className="w-full h-full grid place-items-center text-neutral-400 text-sm">
                            No image
                        </div>
                    )}

                    {/* Wishlist */}
                    <div
                        className="
              absolute top-3 right-3 rounded-full backdrop-blur-md
              bg-white/70 shadow-sm ring-1 ring-black/5 p-2
              opacity-95 group-hover:opacity-100 transition
            "
                        title="Add to wishlist"
                    >
                        <Heart className="w-4 h-4 text-neutral-600 group-hover:text-neutral-800 transition" />
                    </div>
                </div>

                {/* Footer: stacks on mobile, 80/20 on md+ */}
                <div className="grid grid-cols-1 md:grid-cols-5 items-stretch">
                    {/* Info (80% on md+) */}
                    <div className="md:col-span-4 p-4">
                        {category && (
                            <div className="text-[11px] uppercase tracking-wide text-neutral-500 mb-1 line-clamp-1">
                                {category}
                            </div>
                        )}
                        <h3 className="text-[15px] sm:text-[15px] font-semibold text-neutral-900 tracking-tight line-clamp-1">
                            {name}
                        </h3>
                    </div>

                    {/* Price (20% on md+) */}
                    <div
                        className="
              md:col-span-1 p-4 bg-neutral-50
              border-t md:border-t-0 md:border-l border-neutral-100
              flex items-center md:justify-end justify-between
            "
                    >
                        <span
                            className="
                text-neutral-900 font-semibold text-[15px]
                [font-variant-numeric:tabular-nums] leading-none
              "
                        >
                            ₹{price}
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
