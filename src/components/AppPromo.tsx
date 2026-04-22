import { motion } from 'motion/react';
import { Smartphone, Download, Check } from 'lucide-react';

export const AppPromo = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto bk-brown rounded-3xl p-10 md:p-16 flex items-center justify-between text-bk-white relative overflow-hidden shadow-2xl">
        <div className="z-10 max-w-xl">
          <h2 className="text-4xl md:text-6xl font-black leading-tight mb-4">
            GET THE APP.<br />GET REWARDS.
          </h2>
          <p className="text-lg opacity-70 mb-8">
            Earn 10 Crowns for every $1 spent. Redeem for free food and exclusive app-only deals.
          </p>
          <div className="flex flex-wrap gap-4">
             <div className="w-36 h-12 bg-black/40 rounded-xl border border-white/20 flex items-center justify-center text-xs font-bold hover:bg-black/60 transition-colors cursor-pointer">
               App Store
             </div>
             <div className="w-36 h-12 bg-black/40 rounded-xl border border-white/20 flex items-center justify-center text-xs font-bold hover:bg-black/60 transition-colors cursor-pointer">
               Google Play
             </div>
          </div>
        </div>
        
        <div className="hidden lg:block relative">
           <div className="w-64 h-64 bg-bk-orange rounded-full flex items-center justify-center absolute -right-20 -bottom-20 opacity-20 blur-3xl"></div>
           <div className="relative z-10 p-4 bk-card rotate-6 transform transition-transform hover:rotate-0 duration-500">
              <Smartphone size={120} className="text-bk-brown opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <span className="text-bk-red font-black text-4xl italic">BK</span>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};
