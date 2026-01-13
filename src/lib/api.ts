import { Product, ProductsResponse } from '@/types/product';

const API_BASE_URL = 'https://fakestoreapi.com';

export class ApiError extends Error {
    constructor(public status: number, message: string) {
        super(message);
        this.name = 'ApiError';
    }
}

async function fetchApi<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        next: { revalidate: 300 }, // Cache for 5 minutes
    });

    if (!response.ok) {
        throw new ApiError(response.status, `Failed to fetch ${endpoint}`);
    }

    return response.json();
}

export async function getProducts(): Promise<ProductsResponse> {
    return fetchApi<ProductsResponse>('/products');
}

export async function getProduct(id: number): Promise<Product> {
    return fetchApi<Product>(`/products/${id}`);
}

export async function getCategories(): Promise<string[]> {
    return fetchApi<string[]>('/products/categories');
}

// Filter products by search term and category (client-side)
export function filterProducts(
    products: Product[],
    search: string,
    category: string,
    favorites: number[],
    showFavorites: boolean
): Product[] {
    return products.filter((product) => {
        // Search filter
        const matchesSearch = search
            ? product.title.toLowerCase().includes(search.toLowerCase())
            : true;

        // Category filter
        const matchesCategory = category ? product.category === category : true;

        // Favorites filter
        const matchesFavorites = showFavorites
            ? favorites.includes(product.id)
            : true;

        return matchesSearch && matchesCategory && matchesFavorites;
    });
}
