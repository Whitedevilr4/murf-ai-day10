'use client';

import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  color?: string;
  image?: string;
}

interface ProductCardProps {
  product: Product;
  index: number;
  onAddToCart?: (product: Product) => void;
}

export function ProductCard({ product, index, onAddToCart }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="bg-white dark:bg-slate-800 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition-shadow"
    >
      {/* Product Image Placeholder */}
      <div className="bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 h-40 flex items-center justify-center">
        <span className="text-5xl">📦</span>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
        
        <div className="flex items-center justify-between mt-3">
          <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
            ₹{product.price.toLocaleString()}
          </span>
          
          {onAddToCart && (
            <button
              onClick={() => onAddToCart(product)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
