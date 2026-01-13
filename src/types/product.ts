// Product type from FakeStoreAPI
export interface ProductRating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: ProductRating;
}

// API Response types
export type ProductsResponse = Product[];
export type ProductResponse = Product;

// Category type
export type Category = string;

// Filter state
export interface FilterState {
  search: string;
  category: string;
  showFavorites: boolean;
}
