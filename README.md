# Product Explorer Dashboard

A modern, production-style frontend application built with Next.js 14, TypeScript, and Tailwind CSS that displays products from the FakeStore API with filtering, search, and favorites functionality.

![Product Explorer](./screenshots/preview.png)

## 🚀 Features

### Core Features
- **Product Listing** - Responsive grid displaying products from FakeStoreAPI
- **Search** - Client-side search by product title
- **Category Filter** - Filter products by category
- **Product Details** - Dynamic routing to `/products/[id]` with full product information
- **Favorites** - Mark/unmark products as favorites with localStorage persistence
- **Favorites Filter** - Toggle to show only favorited products

### UI/UX Features
- **Loading States** - Skeleton loading animations
- **Error Handling** - User-friendly error states with retry option
- **Responsive Design** - Mobile-first layout (mobile, tablet, desktop)
- **Dark Mode** - Toggle between light and dark themes
- **Modern UI** - Premium design with gradients, shadows, and animations

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Data Persistence**: localStorage
- **API**: FakeStore API

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Product listing page
│   ├── globals.css          # Global styles
│   └── products/[id]/
│       └── page.tsx         # Product details page
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── ProductCard.tsx      # Product card component
│   ├── ProductGrid.tsx      # Product grid layout
│   ├── SearchBar.tsx        # Search input
│   ├── CategoryFilter.tsx   # Category filter buttons
│   ├── FavoritesToggle.tsx  # Favorites filter toggle
│   ├── LoadingSkeleton.tsx  # Loading skeleton cards
│   └── ErrorState.tsx       # Error state component
├── context/
│   ├── FavoritesContext.tsx # Favorites state management
│   └── ThemeContext.tsx     # Theme state management
├── lib/
│   └── api.ts               # API utilities
└── types/
    └── product.ts           # TypeScript interfaces
```

## 🚗 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Navigate to the project directory**
   ```bash
   cd product-explorer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm start
```

## 📋 Features Implemented

| Feature | Status |
|---------|--------|
| Product Listing with Grid | ✅ |
| Loading Skeletons | ✅ |
| Error State | ✅ |
| Search by Title | ✅ |
| Category Filter | ✅ |
| Product Details Page | ✅ |
| Favorites with localStorage | ✅ |
| Favorites Filter | ✅ |
| Responsive Design | ✅ |
| Dark Mode Toggle | ✅ (Bonus) |

## 🎨 Design Decisions

1. **Component Architecture** - Reusable, typed components with clear separation of concerns
2. **Context API** - Used for global state (favorites, theme) to avoid prop drilling
3. **Client-side Filtering** - Search and filters run on client for instant feedback
4. **localStorage Persistence** - Favorites and theme preferences persist across sessions
5. **Mobile-first Development** - Designed for mobile first, then scaled up for larger screens

## ⚠️ Assumptions & Trade-offs

- **Client-side Data Fetching** - Products are fetched on the client for simplicity; could be optimized with Server Components for initial load
- **No Pagination** - All 20 products from API are displayed; would implement pagination/infinite scroll for larger datasets
- **localStorage for Persistence** - Used for simplicity; would use a database for production
- **No Unit Tests** - Focused on functionality; would add Jest/RTL tests for production

## 📄 License

MIT License
