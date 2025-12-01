'use client';

import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartBottomProps {
  isOpen: boolean;
  items: CartItem[];
  onToggle: () => void;
}

export function CartBottom({ isOpen, items, onToggle }: CartBottomProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (items.length === 0) return null;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-20 left-0 right-0 z-30 px-4 md:px-6"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          className={cn(
            'bg-white dark:bg-slate-800 rounded-t-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden',
            'transition-all duration-300'
          )}
        >
          {/* Cart Header - Always Visible */}
          <button
            onClick={onToggle}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">🛒</span>
              <div className="text-left">
                <p className="font-semibold">Cart ({itemCount} items)</p>
                <p className="text-sm text-muted-foreground">₹{total.toLocaleString()}</p>
              </div>
            </div>
            
            <motion.span
              animate={{ rotate: isOpen ? 180 : 0 }}
              className="text-2xl"
            >
              ▼
            </motion.span>
          </button>

          {/* Cart Items - Expandable */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="border-t border-slate-200 dark:border-slate-700"
              >
                <div className="max-h-64 overflow-y-auto p-4 space-y-2">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between bg-slate-50 dark:bg-slate-900 rounded-lg p-3"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <span className="text-xl">📦</span>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm line-clamp-1">{item.name}</p>
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="font-semibold text-blue-600 dark:text-blue-400 ml-2">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-200 dark:border-slate-700 p-4 bg-slate-50 dark:bg-slate-900">
                  <p className="text-center text-sm text-muted-foreground">
                    Say <span className="font-semibold text-blue-600 dark:text-blue-400">&quot;Place order&quot;</span> to checkout
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}
