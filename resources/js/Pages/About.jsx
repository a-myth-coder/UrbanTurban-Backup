import React from "react";
import AppLayout from "@/Layouts/AppLayout";

const links = [
    { name: 'Our Story', href: '#' },
    { name: 'Craftsmanship', href: '#' },
    { name: 'Sustainability', href: '#' },
    { name: 'Team', href: '#' },
];

const stats = [
    { name: 'Caps Designed', value: '150+' },
    { name: 'Happy Customers', value: '10,000+' },
    { name: 'Countries Shipped', value: '20+' },
    { name: 'Years in Business', value: '5' },
];

export default function About() {
    return (
        <AppLayout>
            <div className="relative isolate w-full overflow-hidden pt-14 bg-white">
                {/* 🔥 Animated Gradient Background */}
                <div className="absolute inset-0 w-screen h-full z-0 bg-gradient-to-r from-pink-100 via-indigo-50 to-purple-100 bg-[length:200%_200%] animate-gradient-x" />

                {/* 🌫️ Top Fade to White */}
                <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none" />

                {/* 🌫️ Bottom Fade - Lighter */}
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white via-white/60 to-transparent z-10 pointer-events-none" />

                {/* 🌫️ Left & Right Edge Fades */}
                <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white via-white/60 to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white via-white/60 to-transparent z-10 pointer-events-none" />

                {/* 🌫️ Center Soft Fade Overlay */}
                <div className="absolute inset-0 bg-white/20 mix-blend-lighten z-10 pointer-events-none" />

                {/* 💎 Content */}
                <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-28 pb-36">
                    <h2 className="text-5xl font-semibold tracking-tight text-gray-900 sm:text-7xl">
                        Work with us
                    </h2>
                    <p className="mt-8 text-lg font-medium text-gray-700 sm:text-xl max-w-xl mx-auto">
                        At Urban Turban, we blend culture and craftsmanship into every cap we make. Join us on our journey to bring style and soul to your headwear.
                    </p>

                    {/* Links */}
                    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:flex md:justify-center md:gap-x-10 text-lg font-semibold text-gray-900">
                        {links.map((link) => (
                            <a key={link.name} href={link.href} className="hover:underline">
                                {link.name} <span aria-hidden="true">→</span>
                            </a>
                        ))}
                    </div>

                    {/* Stats */}
                    <dl className="mt-16 grid grid-cols-1 gap-8 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto text-gray-800">
                        {stats.map((stat) => (
                            <div key={stat.name} className="flex flex-col-reverse gap-1">
                                <dt className="text-base">{stat.name}</dt>
                                <dd className="text-4xl font-semibold tracking-tight">{stat.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </AppLayout>
    );
}
