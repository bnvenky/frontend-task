'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types/product';
import { useFavorites } from '@/context/FavoritesContext';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { toggleFavorite, isFavorite } = useFavorites();
    const isFav = isFavorite(product.id);

    const categoryColors: Record<string, string> = {
        "men's clothing": 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300',
        "women's clothing": 'bg-pink-100 text-pink-700 dark:bg-pink-900/50 dark:text-pink-300',
        jewelery: 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300',
        electronics: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300',
    };

    return (
        <article className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl dark:shadow-gray-900/50 transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700">
            {/* Favorite button */}
            <button
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleFavorite(product.id);
                }}
                className={`absolute top-3 right-3 z-10 p-2.5 rounded-full backdrop-blur-md transition-all duration-200 ${isFav
                        ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/25'
                        : 'bg-white/80 dark:bg-gray-800/80 text-gray-400 hover:text-rose-500 hover:bg-white dark:hover:bg-gray-800'
                    }`}
                aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
            >
                <svg
                    className="w-5 h-5"
                    fill={isFav ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                    />
                </svg>
            </button>

            <Link href={`/products/${product.id}`} className="block">
                {/* Image container */}
                <div className="relative aspect-square p-6 bg-gray-50 dark:bg-gray-900/50 overflow-hidden">
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain group-hover:scale-110 transition-transform duration-500"
                    />
                </div>

                {/* Content */}
                <div className="p-5">
                    {/* Category badge */}
                    <span
                        className={`inline-block px-2.5 py-1 text-xs font-medium rounded-full mb-3 ${categoryColors[product.category] || 'bg-gray-100 text-gray-700'
                            }`}
                    >
                        {product.category}
                    </span>

                    {/* Title */}
                    <h3 className="text-gray-900 dark:text-white font-semibold text-base leading-snug line-clamp-2 mb-3 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                        {product.title}
                    </h3>

                    {/* Price and rating */}
                    <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-gray-900 dark:text-white">
                            ${product.price.toFixed(2)}
                        </span>
                        <div className="flex items-center gap-1">
                            <svg
                                className="w-4 h-4 text-amber-400"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" />
                            </svg>
                            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                {product.rating.rate}
                            </span>
                            <span className="text-xs text-gray-400 dark:text-gray-500">
                                ({product.rating.count})
                            </span>
                        </div>
                    </div>
                </div>
            </Link>
        </article>
    );
}
