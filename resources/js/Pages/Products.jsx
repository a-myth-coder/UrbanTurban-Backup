import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import ProductCard from '@/Components/ProductCard';
import SidebarFilter from '@/Components/SidebarFilter';

export default function Index({ products }) {
    const productList = products.data ?? [];
    const categories = ['Baseball Cap', 'Trucker Cap', 'Snapback', 'Dad Hat', 'Bucket Hat'];


    return (
        <>
            <Head title="Products" />
            <AppLayout>
                <div className="bg-white py-10 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        {/* Page Heading */}
                        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Explore Our Caps</h1>

                        {/* Grid layout with sidebar + product grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                            {/* Sidebar */}
                            <SidebarFilter categories={categories} />

                            {/* Product Grid */}
                            <div className="lg:col-span-3">
                                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                                    {productList.length > 0 ? (
                                        productList.map((product) => (
                                            <ProductCard key={product.id} product={product} />
                                        ))
                                    ) : (
                                        <p className="text-gray-600 col-span-full text-center">No products found.</p>
                                    )}
                                </div>

                                {/* Pagination */}
                                {products.links && products.links.length > 3 && (
                                    <div className="mt-10 flex justify-center space-x-2">
                                        {products.links.map((link, index) => (
                                            <Link
                                                key={index}
                                                href={link.url || ''}
                                                className={`px-3 py-1 rounded-md text-sm ${link.active
                                                    ? 'bg-blue-600 text-white'
                                                    : 'text-gray-700 hover:bg-gray-100'
                                                    } ${!link.url ? 'pointer-events-none text-gray-400' : ''}`}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        ))}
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
