import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Star, Clock, MapPin, Coffee, Utensils, Award, ChefHat } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef } from 'react';

const Home = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);

  return (
    <div ref={containerRef} className="relative">
      {/* Cinematic Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ opacity, scale }} className="absolute inset-0 z-0">
          <img
            src="/assets/hero.png"
            alt="Moment Cafe Luxury Interior"
            className="w-full h-full object-cover animate-subtle-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-background"></div>
        </motion.div>

        <div className="container relative z-10 text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-serif font-bold text-white tracking-tighter leading-[0.8] mb-8">
              UNFORGETTABLE <br /> <span className="text-primary italic">MOMENTS.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="max-w-xl mx-auto text-white/60 text-lg md:text-xl font-light leading-relaxed font-sans"
          >
            A symphony of Somali tradition and modern Kigali elegance, served on a plate and in a cup.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/menu" className="btn-primary group w-full sm:w-auto">
              Discover Menu
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <ArrowRight className="ml-2 w-4 h-4" />
              </motion.span>
            </Link>
            <Link to="/booking" className="btn-outline w-full sm:w-auto">
              Book a Table
            </Link>
          </motion.div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4">
          <span className="text-[10px] uppercase tracking-[0.4em] text-white/30 hidden md:block">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent"
          />
        </div>
      </section>

      {/* Bento Showcase Section */}
      <section className="py-32 bg-background relative px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="space-y-4">
              <span className="text-primary font-display font-bold uppercase tracking-[0.3em] text-xs">Modern Craft</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold">The Art of <br /> The Moment.</h2>
            </div>
            <p className="max-w-md text-white/50 text-base leading-relaxed">
              We've redesigned the dining experience to be a holistic journey of flavor, atmosphere, and hospitality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-fr md:auto-rows-[250px]">
            {/* Main Big Bento */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-8 md:row-span-2 bento-card p-0 overflow-hidden relative group"
            >
              <img src="/assets/biriyani.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-12 flex flex-col justify-end">
                <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4">World Class</span>
                <h3 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">Meat-Loaded <br /> Biriyani</h3>
                <Link to="/menu" className="text-white text-sm font-bold flex items-center space-x-2 border-b border-primary w-fit pb-1 group/link">
                  <span>Explore Signature Dishes</span>
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>

            {/* Coffee Bento */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:col-span-4 bento-card flex flex-col justify-between"
            >
              <div className="p-2 bg-primary/10 rounded-xl w-fit">
                <Coffee className="w-6 h-6 text-primary" />
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-serif font-bold">Artisan Roast</h3>
                <p className="text-sm text-white/50 leading-relaxed">Expertly brewed beans from high-altitude regions.</p>
              </div>
            </motion.div>

            {/* Atmosphere Bento */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-4 bento-card p-0 overflow-hidden group"
            >
              <img src="/assets/coffee.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:rotate-2 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-serif italic text-xl">Pure Comfort.</span>
              </div>
            </motion.div>

            {/* Quick Link Bento */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-4 md:row-span-1 bento-card bg-primary flex flex-col justify-between group"
            >
              <ChefHat className="w-10 h-10 text-black group-hover:animate-bounce" />
              <div>
                <h3 className="text-2xl font-serif font-bold text-black mb-2 tracking-tight">Visit TONA House</h3>
                <Link to="/contact" className="text-black/70 text-xs font-bold uppercase tracking-widest flex items-center">
                  Get Directions <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Award Bento */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:col-span-8 bento-card flex items-center gap-8"
            >
              <div className="hidden lg:block w-32 h-32 rounded-full border border-primary/20 p-4">
                <div className="w-full h-full rounded-full bg-primary/10 flex items-center justify-center">
                  <Award className="w-12 h-12 text-primary" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex text-primary">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-primary" />)}
                </div>
                <h3 className="text-2xl font-serif font-bold">Top Rated in Kigali</h3>
                <p className="text-sm text-white/50 leading-relaxed italic">"The food is very very tasty... I love it!" - Zaiisha</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modern Menu Peek */}
      <section className="py-32 bg-secondary border-t border-white/5">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-12">
              <div className="space-y-6">
                <h2 className="text-5xl md:text-7xl font-serif font-bold leading-none">CRAFTED FOR <br /> <span className="text-primary">CONNOISSEURS.</span></h2>
                <p className="text-white/50 text-lg leading-relaxed max-w-lg">
                  Our multi-page menu is a curated journey through East African excellence and global coffee culture.
                </p>
              </div>

              <div className="space-y-8">
                {[
                  { icon: <Utensils className="w-5 h-5" />, title: "Halal Excellence", desc: "100% certified kitchen with traditional techniques." },
                  { icon: <Clock className="w-5 h-5" />, title: "Daily Service", desc: "8am to 10pm, seven days a week." },
                  { icon: <Coffee className="w-5 h-5" />, title: "Specialty Sourcing", desc: "Direct-trade beans roasted for perfection." }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6"
                  >
                    <div className="shrink-0 p-4 rounded-2xl bg-white/5 text-primary border border-white/5">
                      {item.icon}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-white text-lg">{item.title}</h4>
                      <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link to="/menu" className="btn-primary">View Full Menu</Link>
            </div>

            <div className="flex-1 relative">
              <motion.div
                animate={{ rotate: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
                className="relative z-10"
              >
                <img src="https://lh3.googleusercontent.com/gps-cs-s/AHVAwepx9KOeRlCYD2IeuQho0Kg0pqwosz8Ws1VtuXVhxr2fGLfrtlmg-Jg3cZLBToJi1WE9je_EaXkKax7hU99uol2s5f-3bGPYLQ_TiFBJQqJXUH4iG90i_oLOVitYSkMkgmECNtopUQ=w1200" className="w-full rounded-[40px] shadow-2xl hover:scale-105 transition-all duration-700" alt="Plating" />
              </motion.div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl animate-pulse delay-700"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-bronze-gradient opacity-10"></div>
        <div className="container relative z-10 text-center space-y-12">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-9xl font-serif font-bold text-white leading-none tracking-tighter"
          >
            TASTE THE <br /> <span className="text-white/20 italic">FUTURE.</span>
          </motion.h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Link to="/order" className="btn-primary w-full md:w-auto px-12 md:px-16">Order Now</Link>
            <Link to="/booking" className="btn-outline w-full md:w-auto px-12 md:px-16">Book a Table</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
