import React from 'react';

interface LoadingSkeletonProps {
    count?: number;
}

function SkeletonCard() {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden animate-pulse">
            {/* Image skeleton */}
            <div className="aspect-square bg-gray-200 dark:bg-gray-700" />

            {/* Content skeleton */}
            <div className="p-5">
                {/* Category badge skeleton */}
                <div className="w-20 h-6 bg-gray-200 dark:bg-gray-700 rounded-full mb-3" />

                {/* Title skeleton */}
                <div className="space-y-2 mb-3">
                    <div className="w-full h-4 bg-gray-200 dark:bg-gray-700 rounded" />
                    <div className="w-3/4 h-4 bg-gray-200 dark:bg-gray-700 rounded" />
                </div>

                {/* Price and rating skeleton */}
                <div className="flex items-center justify-between">
                    <div className="w-16 h-6 bg-gray-200 dark:bg-gray-700 rounded" />
                    <div className="w-20 h-4 bg-gray-200 dark:bg-gray-700 rounded" />
                </div>
            </div>
        </div>
    );
}

export default function LoadingSkeleton({ count = 8 }: LoadingSkeletonProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: count }).map((_, index) => (
                <SkeletonCard key={index} />
            ))}
        </div>
    );
}
