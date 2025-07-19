import React, { useEffect, useState, useRef, useCallback } from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import ProductCard from '@/Components/ProductCard';
import SidebarFilter from '@/Components/SidebarFilter';

export default function Index({ products }) {
    const initialProducts = products.data ?? [];
    const [items, setItems] = useState(initialProducts);
    const [nextPageUrl, setNextPageUrl] = useState(products.next_page_url);
    const [loading, setLoading] = useState(false);
    const [showFilters, setShowFilters] = useState(false); // Mobile filter toggle

    const loaderRef = useRef(null);

    const categories = ['Baseball Cap', 'Trucker Cap', 'Snapback', 'Dad Hat', 'Bucket Hat'];

    const fetchMore = useCallback(() => {
        if (!nextPageUrl || loading) return;

        setLoading(true);

        fetch(nextPageUrl, {
            headers: {
                Accept: 'application/json',
            },
        })
            .then((res) => res.json())
            .then((data) => {
                setItems((prev) => [...prev, ...data.data]);
                setNextPageUrl(data.next_page_url);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [nextPageUrl, loading]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    fetchMore();
                }
            },
            {
                root: null,
                rootMargin: '0px',
                threshold: 1.0,
            }
        );

        if (loaderRef.current) {
            observer.observe(loaderRef.current);
        }

        return () => {
            if (loaderRef.current) {
                observer.unobserve(loaderRef.current);
            }
        };
    }, [fetchMore]);

    return (
        <>
            <Head title="Products" />
            <AppLayout>
                <div className="bg-white py-10 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Explore Our Caps</h1>

                        {/* Mobile Filter Toggle */}
                        <div className="lg:hidden mb-6 flex justify-end">
                            <button
                                className="text-sm px-4 py-2 border rounded text-indigo-600 border-indigo-300 hover:bg-indigo-50 transition"
                                onClick={() => setShowFilters(true)}
                            >
                                Show Filters
                            </button>
                        </div>

                        {/* Mobile Filter Overlay */}
                        {showFilters && (
                            <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex">
                                <div className="w-3/4 max-w-xs bg-white p-6 overflow-y-auto shadow-md">
                                    <div className="flex justify-between items-center mb-4">
                                        <h2 className="text-lg font-semibold text-gray-800">Filters</h2>
                                        <button
                                            className="text-sm text-gray-500 hover:text-red-600"
                                            onClick={() => setShowFilters(false)}
                                        >
                                            Close ✕
                                        </button>
                                    </div>
                                    <SidebarFilter categories={categories} />
                                </div>
                                <div className="flex-1" onClick={() => setShowFilters(false)} />
                            </div>
                        )}

                        {/* Grid Layout */}
                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                            {/* Sidebar - visible only on desktop */}
                            <div className="hidden lg:block">
                                <SidebarFilter categories={categories} />
                            </div>

                            {/* Product Grid */}
                            <div className="lg:col-span-3">
                                <div className="grid gap-6 grid-cols-2 sm:grid-cols-2 md:grid-cols-3">
                                    {items.length > 0 ? (
                                        items.map((product) => (
                                            <ProductCard key={product.id} product={product} />
                                        ))
                                    ) : (
                                        <p className="text-gray-600 col-span-full text-center">No products found.</p>
                                    )}
                                </div>

                                {/* Infinite Scroll Loader */}
                                {nextPageUrl && (
                                    <div ref={loaderRef} className="flex justify-center py-8">
                                        <img
                                            src="/images/logo.png" // 🔁 Your spinning logo here
                                            alt="Loading..."
                                            className="h-10 w-10 animate-spin"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </AppLayout>
        </>
    );
}
