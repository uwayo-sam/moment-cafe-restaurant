import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, Globe, Instagram, Facebook, Coffee } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-40 pb-32 bg-background min-h-screen">
      <div className="container px-6">
        {/* Modern Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-4 text-primary">
               <span className="w-12 h-[1px] bg-primary"></span>
               <span className="text-[10px] uppercase font-display font-bold tracking-[0.4em]">Connect</span>
            </div>
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-serif font-bold text-white tracking-tighter leading-none">
              RESERVE <br /> <span className="text-primary italic">MOMENTS.</span>
            </h1>
          </motion.div>
          <div className="flex gap-4">
              <a href="https://www.instagram.com/reel/DVi_byOkluq/" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-white/10 hover:border-primary text-white/40 hover:text-primary transition-all duration-500">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="https://www.facebook.com/p/Moment-cafe-Restaurant-61553426932189/" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-white/10 hover:border-primary text-white/40 hover:text-primary transition-all duration-500">
                <Facebook className="w-6 h-6" />
              </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="bento-card p-12 space-y-8 group hover:bg-white/5 transition-colors"
            >
               <MapPin className="w-8 h-8 md:w-10 md:h-10 text-primary" />
               <div className="space-y-4">
                  <h3 className="text-3xl font-serif font-bold text-white">The Location</h3>
                   <p className="text-white/40 leading-relaxed font-light">
                     2nd Floor, 3325+W8M Opp Gloria Hotel, TONA House, KN 59 St, Kigali
                   </p>
                   <a href="https://maps.google.com/maps?q=-1.9476562,30.0582632&z=15" className="inline-flex items-center text-primary text-xs font-bold uppercase tracking-widest border-b border-primary/20 pb-1 hover:border-primary transition-all">
                    Open in Maps
                  </a>
               </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="bento-card p-10 space-y-6"
               >
                  <Phone className="w-6 h-6 text-primary" />
                  <div className="space-y-2">
                    <h4 className="text-xs uppercase tracking-[0.3em] text-white/30 font-bold">Call Us</h4>
                    <p className="text-white font-bold">0798 693 939</p>
                  </div>
               </motion.div>
               <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bento-card p-10 space-y-6"
               >
                  <Clock className="w-6 h-6 text-primary" />
                  <div className="space-y-2">
                    <h4 className="text-xs uppercase tracking-[0.3em] text-white/30 font-bold">Opening</h4>
                    <p className="text-white font-bold">8:00 AM – 10:00 PM</p>
                  </div>
               </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="h-[300px] bento-card p-0 overflow-hidden relative"
            >
                <iframe
                 src="https://maps.google.com/maps?q=-1.9476562,30.0582632&z=15&output=embed"
                 width="100%"
                 height="100%"
                 style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(100%) brightness(80%)' }}
                 allowFullScreen={true}
                 loading="lazy"
               ></iframe>
              <div className="absolute inset-0 pointer-events-none border-[12px] border-secondary"></div>
            </motion.div>
          </div>

          {/* Right: Modern Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-7 bg-secondary p-8 md:p-20 rounded-3xl md:rounded-[60px] border border-white/5 space-y-12"
          >
             <div className="space-y-4 text-center md:text-left">
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-white">Start a Conversation</h2>
                <p className="text-white/30 font-light max-w-lg">Whether you're booking a corporate lunch or have a specific inquiry about our Somali heritage dishes, our team is ready to respond.</p>
             </div>

             <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-4">
                      <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 ml-4">Full Identity</label>
                      <input type="text" className="w-full bg-background/50 border border-white/10 rounded-full px-8 py-5 focus:border-primary outline-none transition-all text-white font-light group-hover:bg-background" placeholder="Ex: Jean Paul" />
                   </div>
                   <div className="space-y-4">
                      <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 ml-4">Digital Mail</label>
                      <input type="email" className="w-full bg-background/50 border border-white/10 rounded-full px-8 py-5 focus:border-primary outline-none transition-all text-white font-light" placeholder="jean@domain.rw" />
                   </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 ml-4">Inquiry Nature</label>
                  <div className="relative">
                    <select className="w-full bg-background/50 border border-white/10 rounded-full px-8 py-5 focus:border-primary outline-none transition-all text-white font-light appearance-none">
                      <option>Casual Table Reservation</option>
                      <option>Corporate Catering</option>
                      <option>Delivery Collaboration</option>
                      <option>Special Event (Romantic/Quiet)</option>
                    </select>
                    <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none">
                       <Globe className="w-4 h-4 text-white/20" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 ml-4">Detailed Message</label>
                  <textarea rows={4} className="w-full bg-background/50 border border-white/10 rounded-[30px] px-8 py-6 focus:border-primary outline-none transition-all text-white font-light resize-none" placeholder="Share your requirements..."></textarea>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button" 
                  className="btn-primary w-full py-6 rounded-full flex items-center justify-center space-x-3 group"
                >
                  <span className="text-sm">Initiate Moment</span>
                  <Send className="w-4 h-4 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500" />
                </motion.button>
             </form>

             <p className="text-center text-[10px] uppercase tracking-[0.4em] text-white/20">Replies typically within 2 hours</p>
          </motion.div>
        </div>

        {/* Floating Social Footer */}
        <div className="mt-40 flex flex-col items-center space-y-8">
           <div className="h-1px w-40 bg-white/5"></div>
           <p className="text-white/20 text-xs uppercase tracking-[0.5em] font-bold">Kigali Business Center Excellence</p>
           <Coffee className="w-8 h-8 text-primary/20 animate-float" />
        </div>
      </div>
    </div>
  );
};

export default Contact;
