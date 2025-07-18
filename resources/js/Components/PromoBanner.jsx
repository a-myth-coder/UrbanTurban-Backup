import React, { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { XMarkIcon } from '@heroicons/react/24/outline';

export default function PromoBanner() {
    const { url } = usePage();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // Always show on homepage load
        if (url === "/") {
            setVisible(true);
        }
    }, [url]);

    const handleClose = () => {
        setVisible(false); // Just hide until next refresh
    };

    if (!visible) return null;

    return (
        <div className="relative bg-black text-white text-sm sm:text-base font-medium py-2 px-4 text-center z-50">
            <div className="max-w-7xl mx-auto flex justify-center items-center relative">
                <span>
                    🎉 Flat <strong>40% OFF</strong> on your first order —{' '}
                    <Link href="/products" className="underline hover:text-gray-300">
                        Shop Now →
                    </Link>
                </span>
                <button
                    onClick={handleClose}
                    className="absolute right-0 top-1/2 -translate-y-1/2 pr-2 text-white hover:text-gray-300"
                    aria-label="Dismiss promo"
                >
                    <XMarkIcon className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
