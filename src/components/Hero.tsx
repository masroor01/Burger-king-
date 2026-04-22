import { motion } from 'motion/react';
import { ArrowRight, Flame } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="pt-32 pb-16 px-6">
      <div className="max-w-7xl mx-auto h-[600px] bk-card relative overflow-hidden flex flex-col justify-end p-12 md:p-20 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0), rgba(80, 35, 20, 0.8)), url('https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=1200')` }}>
        <div className="relative z-10 text-bk-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="bg-bk-orange text-bk-brown px-4 py-1 rounded text-xs font-black uppercase mb-6 inline-block tracking-widest">
              Limited Time Only
            </span>
            <h1 className="text-6xl md:text-8xl font-black leading-none mb-6">
              THE BIGGEST<br />WHOPPER EVER.
            </h1>
            <p className="text-xl opacity-90 mb-10 max-w-lg">
              Flame-grilled beef, fresh toppings, and our signature bun. Get the Stacked King deal today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bk-button btn-red px-10 py-5 text-sm">
                Order Pickup
              </button>
              <button className="bk-button border-2 border-white text-white px-10 py-5 text-sm hover:bg-white hover:text-bk-brown transition-colors">
                Order Delivery
              </button>
            </div>
          </motion.div>
        </div>
        
        {/* Sleek shadow effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-bk-brown/40 to-transparent pointer-events-none" />
      </div>
    </section>
  );
};
