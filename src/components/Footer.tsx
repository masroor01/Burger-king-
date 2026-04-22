import { Facebook, Instagram, Twitter, Youtube, ArrowUpRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-bk-brown text-bk-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div>
            <div className="w-16 h-16 bg-bk-red rounded-full flex items-center justify-center mb-8 shadow-xl">
              <span className="text-bk-white font-display text-3xl italic">BK</span>
            </div>
            <p className="text-bk-white/50 leading-relaxed mb-8">
              Flavor is our legacy. Flame-grilling is our promise. Join the family of millions who choose real food, real flavor, every single day.
            </p>
            <div className="flex gap-4">
               {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                 <a key={i} href="#" className="w-10 h-10 rounded-full bg-bk-white/5 flex items-center justify-center hover:bg-bk-red transition-all group">
                   <Icon size={20} className="text-bk-white/60 group-hover:text-bk-white" />
                 </a>
               ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-display text-xl mb-8 tracking-wider">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-bk-white/60 hover:text-bk-orange transition-colors flex items-center gap-2 group">Our Menu <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100" /></a></li>
              <li><a href="#" className="text-bk-white/60 hover:text-bk-orange transition-colors flex items-center gap-2 group">Offers & Coupons <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100" /></a></li>
              <li><a href="#" className="text-bk-white/60 hover:text-bk-orange transition-colors flex items-center gap-2 group">BK® Rewards <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100" /></a></li>
              <li><a href="#" className="text-bk-white/60 hover:text-bk-orange transition-colors flex items-center gap-2 group">Store Locator <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100" /></a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-xl mb-8 tracking-wider">About BK</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-bk-white/60 hover:text-bk-orange transition-colors">Our Story</a></li>
              <li><a href="#" className="text-bk-white/60 hover:text-bk-orange transition-colors">Sustainability</a></li>
              <li><a href="#" className="text-bk-white/60 hover:text-bk-orange transition-colors">Careers</a></li>
              <li><a href="#" className="text-bk-white/60 hover:text-bk-orange transition-colors">Investor Relations</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-xl mb-8 tracking-wider">Newsletter</h4>
            <p className="text-bk-white/50 mb-6 font-medium">Join the fire list for news and deals.</p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
               <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-bk-white/5 border border-bk-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-bk-red transition-all"
               />
               <button className="absolute right-2 top-2 bottom-2 bg-bk-red text-bk-white px-6 rounded-xl font-display text-xs hover:bg-bk-orange transition-all">
                 Join
               </button>
            </form>
          </div>
        </div>
        
        <div className="pt-12 border-t border-bk-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
           <p className="text-bk-white/30 text-xs font-medium uppercase tracking-widest">
            © 2026 Burger King Corporation. All Rights Reserved.
           </p>
           <div className="flex gap-8 text-[11px] font-bold uppercase tracking-widest text-bk-white/30">
              <a href="#" className="hover:text-bk-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-bk-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-bk-white transition-colors">Accessibility</a>
           </div>
        </div>
      </div>
    </footer>
  );
};
