import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Star, Plus, Check, Coffee, Utensils, Droplets, IceCream, X, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart, type MenuItem } from '../context/CartContext';
import { menuData } from '../data/menuData';

const iconMap: Record<string, React.ReactNode> = {
  star: <Star className="w-5 h-5" />,
  utensils: <Utensils className="w-5 h-5" />,
  coffee: <Coffee className="w-5 h-5" />,
  droplets: <Droplets className="w-5 h-5" />,
  'ice-cream': <IceCream className="w-5 h-5" />,
};

interface DishModalProps {
  item: MenuItem;
  onClose: () => void;
  addToCart: (item: MenuItem) => void;
  isInCart: boolean;
}

const DishModal = ({ item, onClose, addToCart, isInCart }: DishModalProps) => {
  const [quantity, setQuantity] = useState(1);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-secondary rounded-3xl border border-white/10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-64 md:h-80 overflow-hidden rounded-t-3xl">
          <img
            src={item.image || "https://images.unsplash.com/photo-1550966841-3ee7adac1af1?q=80&w=800"}
            alt={item.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1550966841-3ee7adac1af1?q=80&w=800";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent" />
        </div>

        <div className="p-6 md:p-10 space-y-6 -mt-12 relative">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold">{item.category}</span>
              <h2 className="text-2xl md:text-4xl font-serif font-bold text-white leading-tight">{item.name}</h2>
            </div>
            <span className="text-primary font-serif italic text-2xl md:text-3xl shrink-0">{item.price} FRW</span>
          </div>

          <div className="flex items-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-primary fill-current" />
            ))}
            <span className="text-white/40 text-sm ml-2">Popular choice</span>
          </div>

          <p className="text-white/60 text-base md:text-lg leading-relaxed">{item.desc}</p>

          <div className="space-y-4 pt-4 border-t border-white/10">
            <h4 className="text-sm uppercase tracking-widest text-white/40 font-bold">Quantity</h4>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-2xl font-bold text-white w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-white/10">
            <div>
              <span className="text-white/40 text-sm">Total</span>
              <p className="text-primary font-serif italic text-2xl">
                {(parseInt(item.price.replace(/,/g, '')) * quantity).toLocaleString()} FRW
              </p>
            </div>
            <button
              onClick={() => {
                for (let i = 0; i < quantity; i++) {
                  addToCart(item);
                }
                onClose();
              }}
              className={`px-8 py-4 rounded-full flex items-center gap-3 font-bold text-sm uppercase tracking-widest transition-all duration-300 ${
                isInCart
                  ? 'bg-primary text-black'
                  : 'bg-primary/10 border border-primary/20 text-primary hover:bg-primary hover:text-black'
              }`}
            >
              {isInCart ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              Add to Cart
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const MenuPage = () => {
  const { addToCart, cart } = useCart();
  const cartItemIds = cart.map(item => item.id);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  return (
    <div className="pt-24 pb-32 bg-background min-h-screen">
      <div className="container px-4">
        <div className="mb-16 md:mb-24 space-y-4 md:space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3 text-primary"
          >
            <div className="w-8 md:w-12 h-[1px] bg-primary"></div>
            <span className="text-[8px] md:text-[10px] uppercase font-display font-bold tracking-[0.4em] md:tracking-[0.6em]">Portfolio of Flavors</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-[12rem] font-serif font-bold text-white tracking-tighter leading-none"
          >
            MOMENT<span className="text-primary italic">.</span>
          </motion.h1>
        </div>

        <div className="space-y-24 md:space-y-40">
          {menuData.map((section, sectionIdx) => (
            <section key={section.category} className="space-y-12">
              <div className="flex items-center justify-between border-b border-white/5 pb-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary">
                    {iconMap[section.icon] || <Utensils className="w-5 h-5" />}
                  </div>
                  <h2 className="text-3xl md:text-5xl font-serif font-bold text-white uppercase tracking-tight italic">
                    {section.category}
                  </h2>
                </div>
                <span className="hidden md:block text-[10px] uppercase font-bold tracking-widest text-white/20">
                  Chapter {sectionIdx + 1}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[300px] md:auto-rows-[350px]">
                {section.items.map((item, idx) => {
                  const spanClass =
                    item.size === 'large' ? 'md:col-span-2 md:row-span-2' :
                      item.size === 'medium' ? 'md:col-span-2' :
                        'md:col-span-1';

                  const isInCart = cartItemIds.includes(item.id);

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: idx * 0.05 }}
                      viewport={{ once: true }}
                      onClick={() => setSelectedDish(item)}
                      className={`relative group overflow-hidden rounded-3xl md:rounded-[40px] border border-white/5 bg-secondary cursor-pointer ${spanClass}`}
                    >
                      <img
                        src={item.image || "https://images.unsplash.com/photo-1550966841-3ee7adac1af1?q=80&w=1200"}
                        loading="eager"
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 md:duration-[1.5s] ease-out"
                        alt={item.name}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1550966841-3ee7adac1af1?q=80&w=1200";
                        }}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/40 p-6 md:p-10 flex flex-col justify-end">
                        <div className="space-y-2 md:space-y-4 translate-y-2 md:translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          <div className="flex justify-between items-start gap-2">
                            <h3 className="text-xl md:text-3xl font-serif font-bold text-white leading-tight">{item.name}</h3>
                            <span className="text-primary font-serif italic text-lg md:text-xl shrink-0">{item.price} FRW</span>
                          </div>
                          <p className="text-white/40 text-[10px] md:text-sm italic font-light line-clamp-2 md:opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            {item.desc}
                          </p>
                          <div className="flex items-center justify-between pt-2 md:pt-4">
                            <div className="flex items-center gap-2">
                              <Star className="w-3 h-3 text-primary fill-current" />
                              <span className="text-white/30 text-[10px] uppercase tracking-widest">View Details</span>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                addToCart(item);
                              }}
                              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                                isInCart
                                  ? 'bg-primary text-black'
                                  : 'bg-primary/10 border border-primary/20 text-primary hover:bg-primary hover:text-black'
                              }`}
                            >
                              {isInCart ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-32 md:mt-40 bento-card border-primary/10 p-10 md:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none"></div>
          <div className="space-y-6 md:space-y-10 relative z-10">
            <h2 className="text-4xl md:text-7xl font-serif font-bold text-white tracking-tighter">
              TRADITION <br /> <span className="text-primary italic">SCULPTED.</span>
            </h2>
            <div className="h-[1px] w-12 md:w-20 bg-primary mx-auto"></div>
            <p className="max-w-xl mx-auto text-white/30 text-xs md:text-sm italic font-light leading-relaxed">
              "Our kitchen is a sanctuary where age-old Somali spices are reimagined for the modern Kigali table."
            </p>
            <Link to="/order" className="btn-primary inline-flex items-center gap-2">
              View Cart & Order
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedDish && (
          <DishModal
            item={selectedDish}
            onClose={() => setSelectedDish(null)}
            addToCart={addToCart}
            isInCart={cartItemIds.includes(selectedDish.id)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default MenuPage;
