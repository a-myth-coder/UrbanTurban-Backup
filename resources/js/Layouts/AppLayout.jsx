import React from "react";
import NavBar from '@/Components/NavBar';
import Footer from '@/Components/Footer';


export default function AppLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <NavBar />

            <main className="flex-grow container mx-auto px-4 py-8">
                {children}
            </main>

            <Footer />
        </div>
    );
}
