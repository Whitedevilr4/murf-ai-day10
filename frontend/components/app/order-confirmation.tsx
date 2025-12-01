'use client';

import { AnimatePresence, motion } from 'motion/react';
import { Button } from '@/components/livekit/button';

interface OrderConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
  orderDetails?: {
    orderId: string;
    items: Array<{ name: string; quantity: number; price: number }>;
    total: number;
    estimatedDelivery?: string;
  };
}

export function OrderConfirmation({ isOpen, onClose, orderDetails }: OrderConfirmationProps) {
  if (!orderDetails) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 cursor-pointer"
          >
            {/* Modal */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden cursor-default relative"
            >
              {/* Success Animation */}
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-12 text-center text-white relative">
                {/* Close Button - Inside green header for better visibility */}
                <button
                  onClick={onClose}
                  type="button"
                  className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/40 hover:bg-white/60 flex items-center justify-center text-white text-3xl font-bold transition-all hover:scale-110"
                  aria-label="Close"
                >
                  ×
                </button>
                
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ 
                    delay: 0.2, 
                    type: 'spring',
                    stiffness: 200,
                    damping: 15
                  }}
                  className="text-8xl mb-4"
                >
                  ✅
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-3xl font-bold mb-2"
                >
                  Order Placed!
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="text-green-100 text-lg"
                >
                  Thank you for shopping with us
                </motion.p>
              </div>

              {/* Simple Message */}
              <div className="p-8 text-center space-y-6">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  className="text-lg text-muted-foreground"
                >
                  Your order has been successfully placed
                </motion.p>

                {orderDetails.estimatedDelivery && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.1 }}
                    className="bg-blue-50 dark:bg-blue-950 rounded-lg p-4"
                  >
                    <p className="text-sm text-muted-foreground mb-1">Estimated Delivery</p>
                    <p className="font-semibold text-blue-600 dark:text-blue-400 text-lg">
                      {orderDetails.estimatedDelivery}
                    </p>
                  </motion.div>
                )}

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.3 }}
                >
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={onClose}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6"
                  >
                    Continue Shopping
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
