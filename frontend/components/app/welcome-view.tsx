import { Button } from '@/components/livekit/button';

function WelcomeImage() {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="text-7xl">🛒</span>
      <span className="text-6xl">🎤</span>
      <span className="text-7xl">📦</span>
    </div>
  );
}

interface WelcomeViewProps {
  startButtonText: string;
  onStartCall: () => void;
}

export const WelcomeView = ({
  startButtonText,
  onStartCall,
  ref,
}: React.ComponentProps<'div'> & WelcomeViewProps) => {
  return (
    <div ref={ref}>
      <section className="bg-gradient-to-b from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 flex flex-col items-center justify-center text-center px-4 min-h-screen">
        <WelcomeImage />

        <h1 className="text-4xl md:text-5xl font-bold mb-3 text-blue-600 dark:text-blue-400">
          Flipkart Voice Shopping
        </h1>
        
        <p className="text-blue-800 dark:text-blue-300 max-w-prose pt-1 leading-7 text-xl font-semibold">
          Shop hands-free with your personal voice assistant
        </p>
        
        <p className="text-blue-700 dark:text-blue-400 max-w-md pt-3 text-base leading-relaxed">
          Browse products, search for items, add to cart, and place orders - all using just your voice. 
          Your AI shopping assistant is ready to help!
        </p>

        <div className="mt-8 space-y-3">
          <Button 
            variant="primary" 
            size="lg" 
            onClick={onStartCall} 
            className="w-72 text-xl py-6 bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 font-bold shadow-lg"
          >
            🛒 {startButtonText}
          </Button>
          
          <p className="text-sm text-blue-600 dark:text-blue-400 italic">
            Say &quot;Show me smartphones&quot; or &quot;I need a laptop&quot; to begin
          </p>
        </div>

        {/* Decorative elements */}
        <div className="mt-12 flex gap-4 text-4xl opacity-70">
          <span>📱</span>
          <span>💻</span>
          <span>👕</span>
          <span>📚</span>
          <span>⚡</span>
        </div>
      </section>
    </div>
  );
};
