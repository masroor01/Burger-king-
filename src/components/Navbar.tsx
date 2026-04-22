import { ReactNode } from 'react';
import { ShoppingBag, MapPin, User, ChevronDown, Menu as MenuIcon, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { cn } from '@/src/lib/utils';

export const Navbar = ({ cartCount }: { cartCount: number }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      "bg-white border-b border-gray-200"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-10">
          <a href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-bk-red rounded-full flex items-center justify-center font-black text-white text-xl shadow-md">
              BK
            </div>
            <span className="font-black text-xl tracking-tighter text-bk-brown hidden sm:block uppercase">Burger King</span>
          </a>

          <div className="hidden md:flex items-center gap-8 font-black text-xs uppercase tracking-widest text-bk-brown">
            <a href="#menu" className="text-bk-red">Menu</a>
            <a href="#offers" className="hover:text-bk-red transition-colors">Offers</a>
            <a href="#stores" className="hover:text-bk-red transition-colors">Rewards</a>
            <a href="#locations" className="hover:text-bk-red transition-colors">Locations</a>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex flex-col text-right">
             <p className="text-[9px] uppercase font-black opacity-50 leading-none mb-1">Nearest Store</p>
             <p className="text-[11px] font-black leading-none">5th Ave, NY • Open</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-bk-brown/5 rounded-full transition-colors relative">
               <ShoppingBag size={22} className="text-bk-brown" />
               {cartCount > 0 && (
                 <span className="absolute -top-1 -right-1 bg-bk-red text-bk-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-black">
                    {cartCount}
                 </span>
               )}
            </button>
            <button className="bk-button btn-red">
              Order Now
            </button>
            <button 
              className="md:hidden p-2 text-bk-brown"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-bk-tan p-6 shadow-xl flex flex-col gap-6 md:hidden border-t border-bk-brown/10"
          >
            <a href="#menu" className="font-display text-xl">Our Menu</a>
            <a href="#offers" className="font-display text-xl">Latest Offers</a>
            <a href="#stores" className="font-display text-xl">Store Locator</a>
            <a href="#rewards" className="font-display text-xl">BK® Rewards</a>
            <hr className="border-bk-brown/10" />
            <button className="bk-button bk-button-primary w-full">Order Delivery</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
