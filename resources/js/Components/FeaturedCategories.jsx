import React from 'react';
import { Link } from '@inertiajs/react';

const categories = [
    {
        name: 'Baseball',
        image: '/images/baseball.jpg',
        href: '/products?category=snapbacks',
        offset: 'translate-y-4',
    },
    {
        name: 'Beanies',
        image: '/images/beanie.jpg',
        href: '/products?category=beanies',
        offset: '-translate-y-2',
    },
    {
        name: 'Trucker',
        image: '/images/trucker.jpg',
        href: '/products?category=turbans',
        offset: 'translate-y-6',
    },
    {
        name: 'Casual Caps',
        image: '/images/casual.jpg',
        href: '/products?category=casual',
        offset: '-translate-y-3',
    },
];

export default function FeaturedCategories() { 
    return (
        <section className="py-20 bg-gradient-to-r from-gray-100 via-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="mb-14 text-center">
                    <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-800">
                        Shop by Category
                    </h2>
                    <p className="mt-2 text-base text-gray-500">
                        Explore our top picks by style
                    </p>
                    <div className="mt-2 mx-auto h-1 w-16 bg-gray-300 rounded-full" />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-10 justify-items-center">
                    {categories.map((category) => (
                        <Link
                            key={category.name}
                            href={category.href}
                            className={`group flex flex-col items-center text-center transition-transform hover:scale-105 ${category.offset}`}
                        >
                            <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full overflow-hidden shadow-md bg-gray-100">
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <span className="mt-4 text-base sm:text-lg font-medium text-gray-700">
                                {category.name}
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
