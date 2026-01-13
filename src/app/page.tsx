'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Product } from '@/types/product';
import { filterProducts } from '@/lib/api';
import { useFavorites } from '@/context/FavoritesContext';
import ProductGrid from '@/components/ProductGrid';
import SearchBar from '@/components/SearchBar';
import CategoryFilter from '@/components/CategoryFilter';
import FavoritesToggle from '@/components/FavoritesToggle';
import LoadingSkeleton from '@/components/LoadingSkeleton';
import ErrorState from '@/components/ErrorState';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter state
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showFavorites, setShowFavorites] = useState(false);

  const { favorites, favoritesCount } = useFavorites();

  // Fetch products
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const data: Product[] = await response.json();
      setProducts(data);

      // Extract unique categories
      const uniqueCategories = [...new Set(data.map((p) => p.category))];
      setCategories(uniqueCategories);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Filter products
  const filteredProducts = useMemo(() => {
    return filterProducts(products, search, selectedCategory, favorites, showFavorites);
  }, [products, search, selectedCategory, favorites, showFavorites]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Discover{' '}
          <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
            Amazing Products
          </span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Browse our curated collection of quality products. Search, filter, and save your favorites.
        </p>
      </div>

      {/* Filters section */}
      <div className="mb-8 space-y-4">
        {/* Search bar */}
        <div className="max-w-xl mx-auto">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search products by name..."
          />
        </div>

        {/* Category and favorites filters */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {!loading && categories.length > 0 && (
            <CategoryFilter
              categories={categories}
              selected={selectedCategory}
              onChange={setSelectedCategory}
            />
          )}
          <FavoritesToggle
            checked={showFavorites}
            onChange={setShowFavorites}
            count={favoritesCount}
          />
        </div>
      </div>

      {/* Results count */}
      {!loading && !error && (
        <div className="mb-6 text-sm text-gray-500 dark:text-gray-400">
          Showing{' '}
          <span className="font-medium text-gray-900 dark:text-white">
            {filteredProducts.length}
          </span>{' '}
          {filteredProducts.length === 1 ? 'product' : 'products'}
          {search && (
            <>
              {' '}
              for "<span className="font-medium">{search}</span>"
            </>
          )}
          {selectedCategory && (
            <>
              {' '}
              in <span className="font-medium capitalize">{selectedCategory}</span>
            </>
          )}
          {showFavorites && <> from your favorites</>}
        </div>
      )}

      {/* Content */}
      {loading ? (
        <LoadingSkeleton count={8} />
      ) : error ? (
        <ErrorState message={error} onRetry={fetchProducts} />
      ) : (
        <ProductGrid products={filteredProducts} />
      )}
    </div>
  );
}
