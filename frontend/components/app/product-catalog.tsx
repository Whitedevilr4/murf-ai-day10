'use client';

import { motion } from 'motion/react';
import { ProductCard } from './product-card';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  color?: string;
}

interface ProductCatalogProps {
  products: Product[];
  onAddToCart?: (product: Product) => void;
}

export function ProductCatalog({ products, onAddToCart }: ProductCatalogProps) {
  if (products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <span className="text-6xl mb-4 block">🔍</span>
        <p className="text-lg font-semibold mb-2">No products to display</p>
        <p className="text-sm text-muted-foreground">
          Say &quot;Show me smartphones&quot; or &quot;Browse laptops&quot; to see products
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Products ({products.length})</h2>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
}
