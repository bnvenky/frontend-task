import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { FavoritesProvider } from '@/context/FavoritesContext';
import { ThemeProvider } from '@/context/ThemeContext';
import Header from '@/components/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Product Explorer - Discover Amazing Products',
  description: 'Browse, search, and explore a wide variety of products with our intuitive dashboard.',
  keywords: ['products', 'shopping', 'e-commerce', 'explorer', 'dashboard'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-gray-50 dark:bg-gray-950 min-h-screen`}>
        <ThemeProvider>
          <FavoritesProvider>
            <Header />
            <main>{children}</main>
          </FavoritesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
