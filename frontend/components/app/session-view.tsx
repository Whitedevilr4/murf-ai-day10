'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useVoiceAssistant, useLocalParticipant, useTrackToggle } from '@livekit/components-react';
import { Track } from 'livekit-client';
import { MicrophoneIcon, MicrophoneSlashIcon } from '@phosphor-icons/react/dist/ssr';
import type { AppConfig } from '@/app-config';
import { VoiceAnimation } from '@/components/app/voice-animation';
import { ProductCatalog } from '@/components/app/product-catalog';
import { CartBottom } from '@/components/app/cart-bottom';
import { OrderConfirmation } from '@/components/app/order-confirmation';
import { Button } from '@/components/livekit/button';
import { useChatMessages } from '@/hooks/useChatMessages';
import { useConnectionTimeout } from '@/hooks/useConnectionTimout';
import { useDebugMode } from '@/hooks/useDebug';
import { useSession } from '@/components/app/session-provider';
import { ScrollArea } from '../livekit/scroll-area/scroll-area';
import { cn } from '@/lib/utils';

const MotionBottom = motion.create('div');

const IN_DEVELOPMENT = process.env.NODE_ENV !== 'production';

interface SessionViewProps {
  appConfig: AppConfig;
}

export const SessionView = ({
  appConfig,
  ...props
}: React.ComponentProps<'section'> & SessionViewProps) => {
  useConnectionTimeout(200_000);
  useDebugMode({ enabled: IN_DEVELOPMENT });

  const messages = useChatMessages();
  const { endSession } = useSession();
  
  // Get speaking state
  const { state: agentState } = useVoiceAssistant();
  const { localParticipant } = useLocalParticipant();
  
  // Microphone toggle
  const { enabled: isMicEnabled, toggle: toggleMic } = useTrackToggle({
    source: Track.Source.Microphone,
  });
  
  const [isPlayerSpeaking, setIsPlayerSpeaking] = useState(false);
  const isAgentSpeaking = agentState === 'speaking';

  // Shopping state
  const [products, setProducts] = useState<Array<{ id: string; name: string; price: number; category: string }>>([]);
  const [cartItems, setCartItems] = useState<Array<{ id: string; name: string; price: number; quantity: number }>>([]);
  const [isCartExpanded, setIsCartExpanded] = useState(false);
  const [orderConfirmation, setOrderConfirmation] = useState<any>(null);

  // Monitor local microphone for speaking
  useEffect(() => {
    if (!localParticipant) return;

    const handleSpeakingChanged = (speaking: boolean) => {
      setIsPlayerSpeaking(speaking);
    };

    localParticipant.on('isSpeakingChanged', handleSpeakingChanged);

    return () => {
      localParticipant.off('isSpeakingChanged', handleSpeakingChanged);
    };
  }, [localParticipant]);



  const handleEndGame = () => {
    endSession();
  };

  const handleAddToCart = (product: any) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartExpanded(true);
  };

  // Parse messages for product listings and cart actions
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage && !lastMessage.from?.isLocal) {
      const text = lastMessage.message;
      console.log('📨 New message from agent:', text.substring(0, 150));
      console.log('📨 Full message length:', text.length);
      
      // Parse product listings - look for product format in message
      if (text.includes('₹') && text.includes('[id:')) {
        console.log('🔍 Message contains products, parsing...');
        console.log('📄 Full message text:', text);
        
        // Regex to match: 1. Product Name — ₹Price (category) [id: product-id]
        // This will find ALL occurrences in the text, regardless of surrounding text
        const regex = /(\d+)\.\s+(.+?)\s+—\s+₹([\d,]+)\s+\((.+?)\)\s+\[id:\s+(.+?)\]/g;
        const matches = [...text.matchAll(regex)];
        
        console.log(`🔍 Found ${matches.length} product matches in message`);
        
        if (matches.length > 0) {
          const parsedProducts = matches.map((match) => {
            const product = {
              id: match[5].trim(),
              name: match[2].trim(),
              price: parseInt(match[3].replace(/,/g, '')),
              category: match[4].trim(),
            };
            console.log('📦 Parsed product:', product);
            return product;
          });
          
          console.log('✅ Setting products state with', parsedProducts.length, 'products');
          setProducts(parsedProducts);
          
          // Force a re-render check
          setTimeout(() => {
            console.log('⏱️ Products state after 100ms:', parsedProducts.length);
          }, 100);
        } else {
          console.log('❌ Regex did not match any products');
          console.log('🔍 Checking for ₹ symbols:', (text.match(/₹/g) || []).length);
          console.log('🔍 Checking for [id: patterns:', (text.match(/\[id:/g) || []).length);
          console.log('📝 Sample text:', text.substring(0, 500));
        }
      } else {
        console.log('⚠️ Message does not contain product markers (₹ and [id:)');
      }

      // Parse cart additions from agent
      if (text.toLowerCase().includes('added') && text.toLowerCase().includes('cart')) {
        // Extract product info if agent added something
        const productMatch = text.match(/added\s+(.+?)\s+to\s+cart/i);
        if (productMatch) {
          const productName = productMatch[1];
          // Find product in our list
          const product = products.find(p => p.name.toLowerCase().includes(productName.toLowerCase()));
          if (product && !cartItems.find(item => item.id === product.id)) {
            handleAddToCart(product);
          }
        }
      }

      // Check for order confirmation and extract order ID
      if (text.toLowerCase().includes('order confirmed') || text.toLowerCase().includes('order placed') || text.includes('🎉')) {
        console.log('🎉 Order confirmation detected!');
        const orderIdMatch = text.match(/order\s+id:\s*([A-Z0-9-]+)/i);
        const orderId = orderIdMatch ? orderIdMatch[1] : `ORD-${Math.floor(Math.random() * 10000)}`;
        
        console.log('📦 Order ID:', orderId);
        console.log('🛒 Cart items:', cartItems);
        
        const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const orderDetails = {
          orderId,
          items: cartItems.length > 0 ? cartItems : [{name: 'Your items', quantity: 1, price: 0}],
          total,
          estimatedDelivery: '3-5 business days',
        };
        
        console.log('✅ Setting order confirmation:', orderDetails);
        setOrderConfirmation(orderDetails);
        setCartItems([]);
        setIsCartExpanded(false);
      }
    }
  }, [messages, cartItems]);

  return (
    <section className="bg-background relative z-10 h-full w-full overflow-hidden flex flex-col" {...props}>
      {/* Header */}
      <div className="border-b border-blue-200 dark:border-blue-800 px-6 py-4 flex items-center justify-between bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-700 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🛒</span>
          <h1 className="text-xl font-semibold text-white">Flipkart Voice Shopping</h1>
        </div>
        
        {/* Mic Status Indicator */}
        {!isMicEnabled && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-100 dark:bg-red-950 border border-red-300 dark:border-red-800">
            <MicrophoneSlashIcon weight="bold" className="w-4 h-4 text-red-600 dark:text-red-400" />
            <span className="text-xs font-medium text-red-600 dark:text-red-400">Muted</span>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="max-w-7xl mx-auto px-6 py-8">
            {/* Voice Animation */}
            <VoiceAnimation
              isAgentSpeaking={isAgentSpeaking}
              isUserSpeaking={isPlayerSpeaking}
            />

            {/* Product Catalog */}
            {products.length > 0 ? (
              <motion.div 
                key={`products-${products.length}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 bg-white dark:bg-slate-800 rounded-lg p-6 shadow-lg"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400">Available Products</h2>
                  <span className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-bold">
                    {products.length} items
                  </span>
                </div>
                <ProductCatalog products={products} onAddToCart={handleAddToCart} />
              </motion.div>
            ) : (
              <div className="text-center py-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <span className="text-6xl block">🛒</span>
                  <h2 className="text-2xl font-bold">Welcome to Flipkart Voice Shopping</h2>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    Start speaking to browse products. Try saying:
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center mt-4">
                    <span className="px-4 py-2 bg-blue-100 dark:bg-blue-900 rounded-full text-sm font-medium">
                      &quot;Show me smartphones&quot;
                    </span>
                    <span className="px-4 py-2 bg-blue-100 dark:bg-blue-900 rounded-full text-sm font-medium">
                      &quot;I need a laptop&quot;
                    </span>
                    <span className="px-4 py-2 bg-blue-100 dark:bg-blue-900 rounded-full text-sm font-medium">
                      &quot;Browse headphones&quot;
                    </span>
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Footer with controls */}
      <MotionBottom
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="border-t border-border px-4 py-4 bg-background/95 backdrop-blur-sm"
      >
        <div className="flex flex-col gap-3 max-w-4xl mx-auto">
          {/* Status Text */}
          <div className="flex items-center gap-2 justify-center">
            <span className="text-xl">🎤</span>
            <p className="text-sm text-muted-foreground text-center">
              {isMicEnabled ? 'Speak to browse products and place orders' : 'Microphone is muted'}
            </p>
          </div>

          {/* Control Buttons - Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md mx-auto">
            {/* Mute/Unmute Button */}
            <Button
              variant="outline"
              size="lg"
              onClick={() => toggleMic()}
              className={cn(
                'flex items-center justify-center gap-2 w-full',
                !isMicEnabled && 'bg-red-100 dark:bg-red-950 border-red-300 dark:border-red-800'
              )}
            >
              {isMicEnabled ? (
                <>
                  <MicrophoneIcon weight="bold" className="w-5 h-5" />
                  <span>Mute</span>
                </>
              ) : (
                <>
                  <MicrophoneSlashIcon weight="bold" className="w-5 h-5 text-red-600 dark:text-red-400" />
                  <span className="text-red-600 dark:text-red-400">Unmute</span>
                </>
              )}
            </Button>

            {/* End Call Button */}
            <Button
              variant="destructive"
              size="lg"
              onClick={handleEndGame}
              className="flex items-center justify-center gap-2 w-full"
            >
              <span>📞</span>
              <span>End Call</span>
            </Button>
          </div>
        </div>
      </MotionBottom>

      {/* Bottom Cart */}
      <CartBottom
        isOpen={isCartExpanded}
        items={cartItems}
        onToggle={() => setIsCartExpanded(!isCartExpanded)}
      />

      {/* Order Confirmation Modal */}
      <OrderConfirmation
        isOpen={!!orderConfirmation}
        onClose={() => setOrderConfirmation(null)}
        orderDetails={orderConfirmation}
      />
    </section>
  );
};