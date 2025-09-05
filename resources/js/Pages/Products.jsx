// resources/js/Pages/Products.jsx
import React, { useEffect, useState, useRef, useCallback } from 'react';
import { Head, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import ProductCard from '@/Components/ProductCard';
import SidebarFilter from '@/Components/SidebarFilter';

export default function Index({ products = {}, categories = [], currentCategory = null }) {
    // Normalize incoming paginator
    const initialItems = Array.isArray(products?.data) ? products.data : [];

    const [items, setItems] = useState(initialItems);
    const [nextPageUrl, setNextPageUrl] = useState(products?.next_page_url ?? null);
    const [loading, setLoading] = useState(false);
    const [showFilters, setShowFilters] = useState(false);

    const loaderRef = useRef(null);

    // Sync list when server sends fresh props (e.g., after selecting a category)
    useEffect(() => {
        setItems(initialItems);
        setNextPageUrl(products?.next_page_url ?? null);
    }, [products?.data, products?.next_page_url]); // eslint-disable-line react-hooks/exhaustive-deps

    // Fetch next page (preserves current ?category because the server paginates withQueryString)
    const fetchMore = useCallback(() => {
        if (!nextPageUrl || loading) return;

        setLoading(true);
        fetch(nextPageUrl, { headers: { Accept: 'application/json' } })
            .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Fetch failed'))))
            .then((data) => {
                const newItems = Array.isArray(data?.data) ? data.data : [];
                setItems((prev) => [...prev, ...newItems]);
                setNextPageUrl(data?.next_page_url ?? null);
            })
            .catch(() => { })
            .finally(() => setLoading(false));
    }, [nextPageUrl, loading]);

    // Infinite scroll observer
    useEffect(() => {
        if (!loaderRef.current || !nextPageUrl) return;
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting) fetchMore();
            },
            { root: null, rootMargin: '0px', threshold: 1.0 }
        );
        observer.observe(loaderRef.current);
        return () => observer.disconnect();
    }, [fetchMore, nextPageUrl]);

    // Category handlers
    const handleCategorySelect = (slug) => {
        setShowFilters(false);
        router.get(
            route('products.index'),
            slug ? { category: slug } : {},
            {
                preserveScroll: true,
                preserveState: true,
                only: ['products', 'currentCategory'], // categories already loaded
            }
        );
    };

    const handleClear = () => handleCategorySelect(null);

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
                            <div className="fixed inset-0 z-50 bg-black/50 flex">
                                <div className="w-3/4 max-w-xs bg-white p-4 sm:p-6 overflow-y-auto shadow-md">
                                    <div className="flex justify-between items-center mb-4">
                                        <h2 className="text-lg font-semibold text-gray-800">Filters</h2>
                                        <button
                                            className="text-sm text-gray-500 hover:text-red-600"
                                            onClick={() => setShowFilters(false)}
                                        >
                                            Close ✕
                                        </button>
                                    </div>
                                    <SidebarFilter
                                        categories={categories}          // [{id,name,slug}]
                                        selectedSlug={currentCategory}   // slug or null
                                        onSelect={handleCategorySelect}
                                        onClear={handleClear}
                                    />
                                </div>
                                <div className="flex-1" onClick={() => setShowFilters(false)} />
                            </div>
                        )}

                        {/* Grid Layout */}
                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                            {/* Sidebar - desktop */}
                            <div className="hidden lg:block">
                                <SidebarFilter
                                    categories={categories}
                                    selectedSlug={currentCategory}
                                    onSelect={handleCategorySelect}
                                    onClear={handleClear}
                                />
                            </div>

                            {/* Product Grid */}
                            <div className="lg:col-span-3">
                                <div className="grid gap-6 grid-cols-2 sm:grid-cols-2 md:grid-cols-3">
                                    {items.length > 0 ? (
                                        items.map((product) => <ProductCard key={product.id} product={product} />)
                                    ) : (
                                        <p className="text-gray-600 col-span-full text-center">No products found.</p>
                                    )}
                                </div>

                                {/* Infinite Scroll Loader */}
                                {nextPageUrl && (
                                    <div ref={loaderRef} className="flex justify-center py-8">
                                        <img src="/images/logo.png" alt="Loading..." className="h-10 w-10 animate-spin" />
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
