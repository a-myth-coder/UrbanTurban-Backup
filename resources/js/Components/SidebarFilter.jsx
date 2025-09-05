import React from 'react';
import { SlidersHorizontal } from 'lucide-react';

function slugify(s) {
    return String(s)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
}

export default function SidebarFilter({
    categories = [],        // [{ id?, name, slug }] or ["Baseball Cap", ...]
    selectedSlug = null,    // current selected category slug
    onSelect,               // (slug) => void
    onClear,                // () => void
    className = '',
}) {
    // Normalize to {name, slug}
    const items = (Array.isArray(categories) ? categories : [])
        .map((c) =>
            typeof c === 'string'
                ? { name: c, slug: slugify(c) }
                : { name: c?.name ?? '', slug: c?.slug ?? slugify(c?.name ?? '') }
        )
        .filter((c) => c.name && c.slug)
        .filter((c, i, arr) => arr.findIndex((x) => x.slug === c.slug) === i); // dedupe

    return (
        <aside className={`w-full max-w-xs border rounded-lg p-4 shadow-sm bg-white self-start ${className}`}>
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-4">
                <SlidersHorizontal className="w-5 h-5" />
                Filter by Cap Type
            </h2>

            <ul className="space-y-2">
                <li key="all">
                    <button
                        type="button"
                        className={`w-full text-left px-4 py-2 rounded-md text-sm transition ${!selectedSlug ? 'bg-gray-900 text-white' : 'bg-gray-100 hover:bg-blue-50 hover:text-blue-700'
                            }`}
                        onClick={() => onClear?.()}
                    >
                        All
                    </button>
                </li>

                {items.map((cat) => {
                    const active = selectedSlug === cat.slug;
                    return (
                        <li key={cat.slug}>
                            <button
                                type="button"
                                className={`w-full text-left px-4 py-2 rounded-md text-sm transition ${active ? 'bg-indigo-600 text-white' : 'bg-gray-100 hover:bg-blue-50 hover:text-blue-700'
                                    }`}
                                onClick={() => onSelect?.(cat.slug)}
                                title={cat.name}
                            >
                                {cat.name}
                            </button>
                        </li>
                    );
                })}
            </ul>
        </aside>
    );
}
