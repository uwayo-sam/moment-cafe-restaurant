import { Link } from 'react-router-dom';
import { Coffee, Instagram, Facebook, MapPin, Phone, Clock, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-background pt-24 md:pt-32 pb-12 md:pb-16 border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-[0.02] pointer-events-none"></div>
      
      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          <div className="md:col-span-5 space-y-10">
            <Link to="/" className="flex items-center justify-center md:justify-start space-x-3 group">
              <div className="p-2 bg-primary/10 rounded-xl group-hover:bg-primary transition-colors duration-500">
                <Coffee className="w-8 h-8 text-primary group-hover:text-black transition-colors duration-500" />
              </div>
              <span className="text-3xl font-serif font-bold tracking-tighter text-white">
                MOMENT<span className="text-primary">.</span>
              </span>
            </Link>
            <p className="text-white/40 text-lg leading-relaxed max-w-sm font-light text-center md:text-left mx-auto md:mx-0">
              Designing unforgettably tasty moments between heritage and modern Kigali.
            </p>
            <div className="flex justify-center md:justify-start space-x-4">
              {[
                { icon: <Instagram />, label: 'Instagram', href: 'https://www.instagram.com/reel/DVi_byOkluq/' },
                { icon: <Facebook />, label: 'Facebook', href: 'https://www.facebook.com/p/Moment-cafe-Restaurant-61553426932189/' }
              ].map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-secondary border border-white/5 text-white/40 hover:text-primary hover:border-primary/50 transition-all duration-500">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 space-y-8">
            <h4 className="text-white font-display font-bold uppercase tracking-[0.3em] text-xs">Explore</h4>
            <ul className="space-y-4">
              {['Menu', 'About', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase()}`} className="text-white/40 hover:text-primary transition-colors flex items-center group">
                    <span>{item}</span>
                    <ArrowUpRight className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-all -translate-y-1" />
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/order" className="text-white/40 hover:text-primary transition-colors flex items-center group">
                  <span>Order Online</span>
                  <ArrowUpRight className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-all -translate-y-1" />
                </Link>
              </li>
              <li>
                <Link to="/booking" className="text-white/40 hover:text-primary transition-colors flex items-center group">
                  <span>Book a Table</span>
                  <ArrowUpRight className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-all -translate-y-1" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-5 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <h4 className="text-white font-display font-bold uppercase tracking-[0.3em] text-xs">Location</h4>
                <div className="flex items-start space-x-3 text-white/40 text-sm">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <span>2nd Floor, 3325+W8M Opp Gloria Hotel,<br /> TONA House, KN 59 St, Kigali</span>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-white font-display font-bold uppercase tracking-[0.3em] text-xs">Reservations</h4>
                <div className="flex items-center space-x-3 text-white/40 text-sm">
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <span>0798 693 939</span>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-[30px] bg-secondary border border-white/5 flex items-center justify-between group cursor-pointer hover:border-primary/20 transition-all duration-500">
               <div>
                  <h4 className="text-white font-bold text-lg mb-1">Weekly News</h4>
                  <p className="text-white/30 text-xs">Join our premium culinary circle.</p>
               </div>
               <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all">
                  <ArrowUpRight className="w-5 h-5" />
               </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.4em] text-white/20 font-bold">
            &copy; {new Date().getFullYear()} Moment Cafe & Restaurant
          </p>
          <div className="flex space-x-8 text-[10px] uppercase tracking-[0.4em] text-white/20 font-bold">
             <a href="#" className="hover:text-white transition-colors">Privacy</a>
             <a href="#" className="hover:text-white transition-colors">Terms</a>
             <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
