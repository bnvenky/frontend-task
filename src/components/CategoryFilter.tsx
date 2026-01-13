'use client';

import React from 'react';

interface CategoryFilterProps {
    categories: string[];
    selected: string;
    onChange: (category: string) => void;
}

export default function CategoryFilter({
    categories,
    selected,
    onChange,
}: CategoryFilterProps) {
    const formatCategory = (category: string) => {
        return category
            .split(' ')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    return (
        <div className="flex flex-wrap gap-2">
            <button
                onClick={() => onChange('')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${selected === ''
                        ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/25'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                aria-pressed={selected === ''}
            >
                All
            </button>
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onChange(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${selected === category
                            ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/25'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                    aria-pressed={selected === category}
                >
                    {formatCategory(category)}
                </button>
            ))}
        </div>
    );
}
