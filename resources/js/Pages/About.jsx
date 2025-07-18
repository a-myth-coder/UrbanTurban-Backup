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
            <div className="relative isolate px-6 pt-5 lg:px-8">
                {/* Gradient background blur shape */}
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 -top-10 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
                >
                    <div
                        style={{
                            clipPath:
                                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                        }}
                        className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#d8b4fe] to-[#8b5cf6] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
                    />
                </div>

                {/* Content */}
                <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56 text-center">
                    <h2 className="text-5xl font-semibold tracking-tight text-gray-900 sm:text-7xl">
                        Work with us
                    </h2>
                    <p className="mt-8 text-lg font-medium text-gray-700 sm:text-xl max-w-xl mx-auto">
                        At Urban Turban, we blend culture and craftsmanship into every cap we make. Join us on our journey to bring style and soul to your headwear.
                    </p>

                    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:flex md:justify-center md:gap-x-10 text-lg font-semibold text-gray-900">
                        {links.map((link) => (
                            <a key={link.name} href={link.href} className="hover:underline">
                                {link.name} <span aria-hidden="true">→</span>
                            </a>
                        ))}
                    </div>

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