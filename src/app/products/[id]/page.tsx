'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Product } from '@/types/product';
import { useFavorites } from '@/context/FavoritesContext';

function LoadingState() {
    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="animate-pulse">
                <div className="w-32 h-10 bg-gray-200 dark:bg-gray-700 rounded-lg mb-8" />
                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-2xl" />
                    <div className="space-y-4">
                        <div className="w-24 h-6 bg-gray-200 dark:bg-gray-700 rounded-full" />
                        <div className="w-full h-8 bg-gray-200 dark:bg-gray-700 rounded" />
                        <div className="w-3/4 h-8 bg-gray-200 dark:bg-gray-700 rounded" />
                        <div className="w-32 h-10 bg-gray-200 dark:bg-gray-700 rounded" />
                        <div className="space-y-2">
                            <div className="w-full h-4 bg-gray-200 dark:bg-gray-700 rounded" />
                            <div className="w-full h-4 bg-gray-200 dark:bg-gray-700 rounded" />
                            <div className="w-2/3 h-4 bg-gray-200 dark:bg-gray-700 rounded" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 mb-6 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                    <svg
                        className="w-10 h-10 text-red-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                        />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Product Not Found
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md">{message}</p>
                <div className="flex gap-4">
                    <Link
                        href="/"
                        className="px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                        Go Home
                    </Link>
                    <button
                        onClick={onRetry}
                        className="px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl shadow-lg shadow-violet-500/25 transition-all"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function ProductDetailPage() {
    const params = useParams();
    const productId = params.id as string;

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const { toggleFavorite, isFavorite } = useFavorites();
    const isFav = product ? isFavorite(product.id) : false;

    const fetchProduct = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
            if (!response.ok) {
                throw new Error('Product not found');
            }
            const data: Product = await response.json();
            setProduct(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load product');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (productId) {
            fetchProduct();
        }
    }, [productId]);

    const categoryColors: Record<string, string> = {
        "men's clothing": 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300',
        "women's clothing": 'bg-pink-100 text-pink-700 dark:bg-pink-900/50 dark:text-pink-300',
        jewelery: 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300',
        electronics: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300',
    };

    if (loading) {
        return <LoadingState />;
    }

    if (error || !product) {
        return (
            <ErrorState
                message={error || 'This product could not be found.'}
                onRetry={fetchProduct}
            />
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Back button */}
            <Link
                href="/"
                className="inline-flex items-center gap-2 px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition-colors mb-8"
            >
                <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                    />
                </svg>
                Back to Products
            </Link>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                {/* Product image */}
                <div className="relative aspect-square bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden p-8">
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain"
                        priority
                    />
                </div>

                {/* Product details */}
                <div className="flex flex-col">
                    {/* Category */}
                    <span
                        className={`inline-block w-fit px-3 py-1.5 text-sm font-medium rounded-full mb-4 ${categoryColors[product.category] || 'bg-gray-100 text-gray-700'
                            }`}
                    >
                        {product.category}
                    </span>

                    {/* Title */}
                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        {product.title}
                    </h1>

                    {/* Rating */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, index) => (
                                <svg
                                    key={index}
                                    className={`w-5 h-5 ${index < Math.round(product.rating.rate)
                                            ? 'text-amber-400'
                                            : 'text-gray-300 dark:text-gray-600'
                                        }`}
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" />
                                </svg>
                            ))}
                        </div>
                        <span className="text-gray-600 dark:text-gray-400">
                            {product.rating.rate} ({product.rating.count} reviews)
                        </span>
                    </div>

                    {/* Price */}
                    <div className="mb-6">
                        <span className="text-4xl font-bold text-gray-900 dark:text-white">
                            ${product.price.toFixed(2)}
                        </span>
                    </div>

                    {/* Description */}
                    <div className="mb-8">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            Description
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            {product.description}
                        </p>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-4 mt-auto">
                        <button
                            onClick={() => toggleFavorite(product.id)}
                            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-medium transition-all duration-200 ${isFav
                                    ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/25 hover:bg-rose-600'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                                }`}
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
                            {isFav ? 'Remove from Favorites' : 'Add to Favorites'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
