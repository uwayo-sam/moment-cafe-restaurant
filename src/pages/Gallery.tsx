import { motion } from 'framer-motion';
import { Expand, Layers, Box, Camera } from 'lucide-react';

const images = [
  { src: "/assets/hero.png", title: "Luxury Interior", category: "Vibe", size: "large" },
  { src: "/assets/biriyani.png", title: "Signature Biriyani", category: "Cuisine", size: "medium" },
  { src: "/assets/coffee.png", title: "Artisan Coffee", category: "Craft", size: "small" },
  { src: "/assets/about.png", title: "Plating Art", category: "Process", size: "small" },
  { src: "/assets/g1.png", title: "African Heritage", category: "Culture", size: "medium" },
  { src: "/assets/g2.png", title: "The Barista", category: "Human", size: "small" },
  { src: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepgS0T_z-8RdOs-CM8NvSmaDCFwPscx3IUi7Hp_YkSQktgizXwMhBk-E5Z5_Bt2dzrgARmA4LB47X66vFySWSzHQSfGgs5kmutlyvELjSGt0Udn84qv6aJV8y1haHc-vOhP0dps7A=w1600-h1067-k-no", title: "Dining Hall", category: "Architecture", size: "medium" },
  { src: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwerO1n7GQgsAY8zumfwJZNHuvv_NYOfFkwnWwyHQrxKgsolSOaCiW6WzXHWCBUpj1UfUJ46EqjFD8qkHnBWPGtwezuznnWwaPctORDsKNlOVYJ3q7VGGWcz1J5ZkLgN22zBz7WPCbpQQ41U=w1600-h1067-k-no", title: "Slow Cooked", category: "Detail", size: "small" }
];

const Gallery = () => {
  return (
    <div className="pt-40 pb-32 bg-background min-h-screen">
      <div className="container px-6">
        {/* Modern Header */}
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8 mb-32">
          <div className="space-y-4">
            <div className="flex items-center space-x-4 text-primary justify-center md:justify-start">
              <Camera className="w-5 h-5" />
              <span className="text-[10px] uppercase font-display font-bold tracking-[0.5em]">Vision & Space</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-white tracking-tighter">
              LOOKBOOK<span className="text-primary italic">.</span>
            </h1>
          </div>
          <p className="max-w-xs text-white/30 text-sm leading-relaxed border-l border-white/10 pl-6 hidden md:block">
            A visual anthology of flavors and architecture at the heart of Kigali Business Center.
          </p>
        </div>

        {/* Dynamic Masonry-ish Bento */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[250px] md:auto-rows-[300px]">
          {images.map((image, idx) => {
            const spanClass =
              image.size === 'large' ? 'md:col-span-2 md:row-span-2' :
                image.size === 'medium' ? 'md:col-span-2' :
                  'md:col-span-1';

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className={`relative group overflow-hidden rounded-[40px] border border-white/5 bg-secondary ${spanClass}`}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                />

                {/* Overlay Details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-10 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                  <span className="text-primary text-[10px] bg-primary/10 w-fit px-3 py-1 rounded-full uppercase tracking-widest mb-4 border border-primary/20">
                    {image.category}
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">
                    {image.title}
                  </h3>
                  <div className="flex items-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                    <span className="h-[1px] w-12 bg-white/20"></span>
                    <Expand className="w-5 h-5 text-white/40 cursor-pointer hover:text-primary transition-colors" />
                  </div>
                </div>

                {/* Corner Decoration */}
                <div className="absolute top-6 right-6 p-2 rounded-full bg-white/5 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                  <Layers className="w-4 h-4 text-white/20" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Footer Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-40 bento-card border-primary/10 flex flex-col md:flex-row items-center justify-between gap-12 p-16 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-noise opacity-[0.03]"></div>
          <div className="space-y-6 text-center md:text-left relative z-10">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight">EXPERIENCE THE <br /> <span className="text-primary italic">ATMOSPHERE.</span></h2>
            <p className="text-white/40 max-w-md italic">"Trendy yet casual, Moment Cafe is where Kigali's business leaders and food lovers find their sanctuary."</p>
          </div>
          <div className="relative z-10">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-16 h-16 rounded-full border-4 border-background overflow-hidden bg-secondary">
                  <img src={`/assets/hero.png`} className="w-full h-full object-cover" />
                </div>
              ))}
              <div className="w-16 h-16 rounded-full border-4 border-background bg-primary flex items-center justify-center text-black font-bold text-xs uppercase">
                39+
              </div>
            </div>
            <p className="text-center mt-4 text-[10px] uppercase font-bold tracking-widest text-primary">Google Reviews verified</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Gallery;
