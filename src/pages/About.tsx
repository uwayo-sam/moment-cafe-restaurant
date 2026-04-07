import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Coffee, Users, History, Award } from 'lucide-react';

const About = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const headerY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <div ref={containerRef} className="bg-background">
      {/* Dynamic Header */}
      <section className="h-[70vh] flex items-center justify-center relative overflow-hidden px-6 pt-20">
        <motion.div style={{ y: headerY }} className="text-center space-y-8 z-10">
          <div className="flex items-center justify-center space-x-4 text-primary mb-4">
             <span className="w-8 h-[1px] bg-primary"></span>
             <span className="text-[10px] uppercase font-display font-bold tracking-[0.5em]">The Story</span>
             <span className="w-8 h-[1px] bg-primary"></span>
          </div>
          <h1 className="text-5xl sm:text-7xl md:text-9xl font-serif font-bold text-white tracking-tighter leading-none">
            HERITAGE <br /> <span className="text-primary italic">REIMAGINED.</span>
          </h1>
        </motion.div>
        <div className="absolute inset-0 bg-noise opacity-[0.03]"></div>
        <div className="absolute -bottom-1/2 left-1/2 -translate-x-1/2 w-[150%] h-full bg-primary/5 blur-[120px] rounded-full"></div>
      </section>

      {/* Split Content */}
      <section className="py-32 container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12 order-2 lg:order-1">
             <div className="space-y-6">
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">Authentic Somali Roots in the Heart of Kigali.</h2>
                <p className="text-white/40 text-lg leading-relaxed font-light font-sans">
                  Located on the prime 2nd floor of TONA House, Moment Cafe & Restaurant isn't just a dining venue—it's a cultural intersection. We've taken centuries-old Somali recipes and presented them through a modern lens for the contemporary Kigali connoisseur.
                </p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {[
                  { icon: <History className="w-6 h-6" />, title: "Tradition", desc: "Recipes passed down through generations, preserved with care." },
                  { icon: <Award className="w-6 h-6" />, title: "Quality", desc: "Affordable luxury without compromising on premium ingredients." }
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="space-y-4"
                  >
                    <div className="p-4 bg-white/5 border border-white/5 rounded-2xl w-fit text-primary">
                      {item.icon}
                    </div>
                    <h4 className="text-xl font-serif font-bold text-white">{item.title}</h4>
                    <p className="text-sm text-white/30 leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
             </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="order-1 lg:order-2 relative aspect-[4/5] rounded-[60px] overflow-hidden border border-white/5"
          >
            <motion.img 
              style={{ scale: imageScale }}
              src="/assets/about.png" 
              className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Stats */}
      <section className="py-32 bg-secondary border-y border-white/5 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
           {[
             { val: "100%", label: "Halal Certified" },
             { val: "4.6", label: "Google Rating" },
             { val: "24/7", label: "Care Spirit" },
             { val: "888+", label: "Happy Moments" }
           ].map((stat, i) => (
             <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="space-y-2"
             >
                <div className="text-4xl md:text-6xl font-serif font-bold text-primary tracking-tighter">{stat.val}</div>
                <div className="text-[10px] uppercase font-display font-bold tracking-[0.3em] text-white/30">{stat.label}</div>
             </motion.div>
           ))}
        </div>
      </section>

      {/* Modern Values Section */}
      <section className="py-24 md:py-40 container">
         <div className="text-center max-w-2xl mx-auto space-y-6 mb-16 md:mb-24">
            <span className="text-primary font-display font-bold uppercase tracking-[0.4em] text-xs">Our Core</span>
            <h2 className="text-4xl md:text-7xl font-serif font-bold text-white leading-none">THE VALUES <br /> WE BIND BY.</h2>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Heart />, title: "Hospitality", desc: "Every guest is treated as a premium member of our global family." },
              { icon: <Coffee />, title: "Precision", desc: "From the spice ratios to the latte foam, we seek absolute perfection." },
              { icon: <Users />, title: "Community", desc: "Proudly serving the heart of Kigali's business district every single day." }
            ].map((value, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-secondary/50 backdrop-blur-xl rounded-[40px] border border-white/5 p-8 md:p-12 space-y-8 flex flex-col items-center text-center group"
              >
                 <div className="w-20 h-20 rounded-full border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-500">
                    {value.icon}
                 </div>
                 <div className="space-y-4">
                    <h3 className="text-2xl font-serif font-bold text-white">{value.title}</h3>
                    <p className="text-sm text-white/40 leading-relaxed font-light">{value.desc}</p>
                 </div>
              </motion.div>
            ))}
         </div>
      </section>
    </div>
  );
};

export default About;
