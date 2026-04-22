import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { AppPromo } from './components/AppPromo';
import { Footer } from './components/Footer';
import { motion, useScroll, useSpring } from 'motion/react';
import { useState } from 'react';
import { Product, CartItem } from './types';

export default function App() {
  const { scrollYProgress } = useScroll();
  const [cart, setCart] = useState<CartItem[]>([]);
  
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen selection:bg-bk-red selection:text-bk-white">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-bk-red z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} />
      
      <main>
        <Hero />
        
        {/* Features / USPs Section */}
        <section className="py-20 bg-bk-tan relative overflow-hidden">
           <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bk-card p-10 flex flex-col items-center text-center">
                 <div className="w-16 h-16 bg-bk-orange/10 rounded-2xl flex items-center justify-center mb-6 text-bk-red">
                    <span className="text-3xl">🔥</span>
                 </div>
                 <h3 className="text-xl font-black mb-3 italic">Flame-Grilled</h3>
                 <p className="text-bk-brown/50 text-sm font-bold">Since 1954, we’ve been flame-grilling our beef to perfection. Real fire, real flavor.</p>
              </div>
              <div className="bk-card p-10 flex flex-col items-center text-center">
                 <div className="w-16 h-16 bg-bk-orange/10 rounded-2xl flex items-center justify-center mb-6 text-bk-red">
                    <span className="text-3xl">🌱</span>
                 </div>
                 <h3 className="text-xl font-black mb-3 italic">Real Food</h3>
                 <p className="text-bk-brown/50 text-sm font-bold">No artificial colors, flavors, or preservatives from artificial sources in our food.</p>
              </div>
              <div className="bk-card p-10 flex flex-col items-center text-center">
                 <div className="w-16 h-16 bg-bk-orange/10 rounded-2xl flex items-center justify-center mb-6 text-bk-red">
                    <span className="text-3xl">👑</span>
                 </div>
                 <h3 className="text-xl font-black mb-3 italic">Your Rules</h3>
                 <p className="text-bk-brown/50 text-sm font-bold">Your order, your rules. Customize anything on our menu to fit your unique taste.</p>
              </div>
           </div>
        </section>

        <MenuSection onAddToCart={addToCart} />
        
        <AppPromo />

        {/* Global Store CTA */}
        <section className="py-24 bg-bk-white">
           <div className="max-w-7xl mx-auto px-6 text-center">
              <h2 className="text-6xl md:text-8xl text-bk-brown mb-10 leading-none">
                Hungry Yet? <br/>
                <span className="text-bk-red italic">Find Us Nearby.</span>
              </h2>
              <div className="flex justify-center gap-6">
                <button className="bk-button bk-button-primary">Locate Store</button>
                <button className="bk-button bk-button-outline">Delivery Info</button>
              </div>
           </div>
        </section>
      </main>

      <Footer />
      
      {/* Quick Order Sticky Bar (Mobile Only) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-bk-tan border-t border-bk-brown/10 z-40">
         <button className="w-full bk-button bk-button-primary shadow-[0_-10px_30px_rgba(214,35,0,0.2)]">
            Start My Order ({cart.length})
         </button>
      </div>
    </div>
  );
}
