import { useState, useEffect } from 'react';
import { Product } from '@/src/types';
import { ShoppingCart, Plus, Info, Star } from 'lucide-react';
import { motion } from 'motion/react';

export const MenuSection = ({ onAddToCart }: { onAddToCart: (product: Product) => void }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState("Burgers");

  const categories = ["Burgers", "Chicken", "Sides", "Drinks", "Desserts"];

  useEffect(() => {
    fetch('/api/menu')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <section id="menu" className="py-24 bg-bk-tan">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
           <div className="max-w-xl">
              <h2 className="text-5xl md:text-6xl text-bk-brown mb-4">The Grill <br/><span className="text-bk-red">Dashboard</span></h2>
              <p className="text-bk-brown/70 text-lg">Filtered for freshness. Personalized for you. Choose your legend.</p>
           </div>
           
           <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-lg font-black text-[10px] uppercase tracking-widest whitespace-nowrap transition-all ${
                    activeCategory === cat 
                    ? "bg-bk-red text-bk-white shadow-md" 
                    : "bg-gray-100 text-bk-brown hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.filter(p => p.category === activeCategory || activeCategory === "Burgers").map((product, idx) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group bk-card p-6 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-4 right-4 z-20">
                 <span className="price-tag">${product.price.toFixed(2)}</span>
              </div>
              
              <div className="relative h-40 mb-4 transform group-hover:scale-105 transition-transform duration-500">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-contain drop-shadow-md"
                />
              </div>

              <div>
                <h3 className="text-lg font-black mb-1">{product.name}</h3>
                <p className="text-bk-brown/50 text-[10px] uppercase font-black tracking-widest mb-4">
                  {product.calories} Cal • {product.category}
                </p>
                
                <div className="flex items-center justify-between mt-auto">
                   <button className="text-bk-brown/40 hover:text-bk-brown transition-colors">
                     <Info size={16} />
                   </button>
                   
                   <button 
                     onClick={() => onAddToCart(product)}
                     className="bk-button bg-gray-100 hover:bg-bk-orange text-bk-brown px-4 py-2 text-[10px]"
                   >
                     Add to Cart
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <button className="bk-button bk-button-outline">View Full Nutrition Table</button>
        </div>
      </div>
    </section>
  );
};
