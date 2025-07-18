import React from "react";
import NavBar from '@/Components/NavBar';
import Footer from '@/Components/Footer';
import PromoBanner from "@/Components/PromoBanner";

export default function AppLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <PromoBanner />
            <NavBar />

            {/* Remove `container`, let each section control layout */}
            <main className="flex-grow w-full">
                {children}
            </main>




            <Footer />
        </div>
    );
}
