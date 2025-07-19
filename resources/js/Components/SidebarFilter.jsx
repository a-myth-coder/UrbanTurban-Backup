import React from 'react';
import { SlidersHorizontal } from 'lucide-react';

export default function SidebarFilter({ categories = [], className = '' }) {
    return (
        <aside className={`w-full max-w-xs border rounded-lg p-4 shadow-sm bg-white self-start ${className}`}>
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-4">
                <SlidersHorizontal className="w-5 h-5" />
                Filter by Cap Type
            </h2>
            <ul className="space-y-2">
                {categories.map((cat) => (
                    <li
                        key={cat}
                        className="px-4 py-2 rounded-md text-sm text-gray-700 bg-gray-100 hover:bg-blue-50 hover:text-blue-700 cursor-pointer transition"
                    >
                        {cat}
                    </li>
                ))}
            </ul>
        </aside>
    );
}
