import React, { useMemo, useState } from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { Heart } from 'lucide-react';

export default function Show({ product }) {
    const name = product?.name ?? 'Product';
    const price = Number(product?.price ?? 0);
    const description = product?.description ?? '';
    const categories = Array.isArray(product?.categories) ? product.categories : [];
    const original = product?.original_price ?? product?.compare_at_price ?? null;
    const discount = original ? Math.max(0, Math.round(((original - price) / original) * 100)) : null;

    // gallery is already ordered with variant image first by the controller
    const gallery = useMemo(() => {
        const urls = (Array.isArray(product?.images) ? product.images : [])
            .map(i => i?.url)
            .filter(Boolean);
        if (urls.length) return urls;
        if (product?.image_url) return [product.image_url];
        return ['/images/placeholder.png'];
    }, [product]);

    const [selected, setSelected] = useState(gallery[0]);

    return (
        <>
            <Head title={name} />
            <AppLayout>
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
                    {!!categories.length && (
                        <div className="mb-6 flex flex-wrap gap-2">
                            {categories.map((c) => (
                                <span key={c.slug ?? c.name} className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                                    {c.name}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* 60/40 main row */}
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-stretch">
                        {/* LEFT (60%) */}
                        <div className="lg:col-span-3 h-full">
                            <div className="h-full rounded-2xl bg-white shadow-sm p-4 flex flex-col">
                                {discount && (
                                    <span className="mb-2 inline-block rounded bg-green-600 px-2 py-0.5 text-[11px] font-semibold text-white">
                                        {discount}% OFF
                                    </span>
                                )}
                                {/* Main image */}
                                <div className="flex-1 grid place-items-center bg-gray-50 rounded-xl">
                                    <img
                                        src={`${selected ?? product?.image_url}?pid=${product?.id ?? ''}`}
                                        alt={name}
                                        className="max-h-[92%] max-w-[92%] object-contain"
                                        loading="eager"
                                    />
                                </div>

                                {/* Mobile thumbnails directly under main image */}
                                <div className="mt-3 flex gap-2 overflow-x-auto md:hidden">
                                    {gallery.map((url, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setSelected(url)}
                                            type="button"
                                            className="rounded-lg bg-white shadow-sm transition hover:shadow"
                                            aria-label={`Thumb ${i + 1}`}
                                            title={`Image ${i + 1}`}
                                        >
                                            <div className="h-16 w-16 grid place-items-center bg-gray-50 rounded-lg">
                                                <img
                                                    src={`${url}?m=${i}`}
                                                    alt={`Thumbnail ${i + 1}`}
                                                    className="max-h-[88%] max-w-[88%] object-contain"
                                                    loading="lazy"
                                                />
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* RIGHT (40%) */}
                        <div className="lg:col-span-2 h-full flex flex-col">
                            <div>
                                <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 leading-tight">{name}</h1>

                                <div className="mt-2 flex items-center gap-2 text-yellow-500 text-sm">
                                    <span aria-hidden>⭐⭐⭐⭐☆</span>
                                    <span className="text-gray-500">(123 reviews)</span>
                                </div>

                                <div className="mt-4 flex items-center gap-3">
                                    <span className="text-2xl font-bold text-pink-600">₹{price.toFixed(2)}</span>
                                    {original && (
                                        <>
                                            <span className="text-sm text-gray-400 line-through">₹{Number(original).toFixed(2)}</span>
                                            <span className="text-sm font-medium text-green-600">{discount}% OFF</span>
                                        </>
                                    )}
                                </div>

                                {description && (
                                    <div className="mt-6">
                                        <h4 className="text-sm font-medium mb-1">Product Details</h4>
                                        <p className="text-gray-700 text-sm leading-relaxed">{description}</p>
                                    </div>
                                )}

                                <ul className="mt-6 space-y-1 text-sm text-gray-600">
                                    <li>✅ Free shipping on orders over ₹500</li>
                                    <li>🔁 7-day easy returns</li>
                                    <li>🔒 100% secure payments</li>
                                </ul>
                            </div>

                            {/* Desktop CTAs only */}
                            <div className="mt-auto pt-6 hidden md:flex gap-3">
                                <button className="flex-1 rounded-md bg-pink-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2">
                                    Add to Bag
                                </button>
                                <button className="rounded-md border px-3 py-3 text-gray-700 transition hover:text-red-500 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2" aria-label="Add to wishlist">
                                    <Heart className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Desktop thumbnails (no pink border; soft hover) */}
                    <div className="mt-5 hidden md:block">
                        <div className="flex gap-2 sm:gap-3 overflow-x-auto">
                            {gallery.map((url, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelected(url)}
                                    type="button"
                                    className="rounded-lg bg-white shadow-sm transition hover:shadow"
                                    aria-label={`Thumb ${i + 1}`}
                                >
                                    <div className="h-20 w-20 grid place-items-center bg-gray-50 rounded-lg">
                                        <img
                                            src={`${url}?d=${i}`}
                                            alt={`Thumbnail ${i + 1}`}
                                            className="max-h-[90%] max-w-[90%] object-contain"
                                            loading="lazy"
                                        />
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Mobile sticky CTA ONLY */}
                <div className="fixed inset-x-0 bottom-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-t md:hidden">
                    <div className="mx-auto max-w-6xl px-4 py-3 flex gap-3">
                        <button className="flex-1 rounded-md bg-pink-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-pink-700">
                            Add to Bag
                        </button>
                        <button className="rounded-md border px-3 py-3 text-gray-700 transition hover:text-red-500" aria-label="Add to wishlist">
                            <Heart className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </AppLayout>
        </>
    );
}
