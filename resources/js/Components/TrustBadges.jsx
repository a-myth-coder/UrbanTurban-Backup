import React from 'react';
import { Truck, Undo2, ShieldCheck, Star } from 'lucide-react';

const badges = [
    {
        icon: <Truck className="w-6 h-6 text-indigo-600" />,
        title: 'Free Shipping',
        subtitle: 'On all prepaid orders',
    },
    {
        icon: <Undo2 className="w-6 h-6 text-indigo-600" />,
        title: 'Easy Returns',
        subtitle: '7-day hassle-free return',
    },
    {
        icon: <ShieldCheck className="w-6 h-6 text-indigo-600" />,
        title: 'Secure Checkout',
        subtitle: '100% encrypted payments',
    },
    {
        icon: <Star className="w-6 h-6 text-indigo-600" />,
        title: 'Premium Quality',
        subtitle: 'Crafted for comfort & style',
    },
];

export default function TrustBadges() {
    return (
        <div className="bg-white border-y border-gray-100 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {badges.map((badge, index) => (
                    <div key={index} className="flex flex-col items-center gap-2">
                        <div className="p-3 bg-gray-100 rounded-full">
                            {badge.icon}
                        </div>
                        <h4 className="text-sm font-semibold text-gray-900">{badge.title}</h4>
                        <p className="text-xs text-gray-500">{badge.subtitle}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
