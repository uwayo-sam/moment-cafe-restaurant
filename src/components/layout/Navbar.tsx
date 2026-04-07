import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Coffee, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${
        scrolled ? 'py-4 translate-y-0' : 'py-8'
      }`}
    >
      <div className={`container transition-all duration-500 ${
        scrolled ? 'max-w-4xl' : 'max-w-7xl'
      }`}>
        <div className={`flex justify-between items-center transition-all duration-500 px-4 md:px-8 py-3 md:py-4 ${
          scrolled ? 'bg-secondary/80 backdrop-blur-2xl border border-white/10 rounded-full shadow-2xl' : 'bg-transparent'
        }`}>
          <Link to="/" className="flex items-center space-x-2 group">
            <Coffee className="w-6 h-6 text-primary group-hover:rotate-12 transition-transform duration-500" />
            <span className="text-xl font-display font-bold tracking-tighter text-white">
              MOMENT<span className="text-primary">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-[10px] uppercase font-display font-bold tracking-[0.2em] transition-all hover:text-primary relative group ${
                  location.pathname === link.path ? 'text-primary' : 'text-white/60'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full ${
                  location.pathname === link.path ? 'w-full' : ''
                }`}></span>
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/order" className="relative p-2 text-white/60 hover:text-primary transition-colors">
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            <Link to="/booking" className={`transition-all duration-500 ${
              scrolled ? 'text-primary font-bold text-xs uppercase tracking-widest hover:text-white' : 'btn-primary py-2 px-6'
            }`}>
              {scrolled ? 'Book a Table' : 'Reserve'}
            </Link>
          </div>

          {/* Mobile Nav Toggle */}
          <button
            className="md:hidden text-foreground p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-background flex flex-col justify-center items-center"
          >
             <button
              className="absolute top-10 right-10 text-white p-2"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-10 h-10" />
            </button>
            <div className="flex flex-col space-y-12 text-center">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className={`text-5xl font-serif font-bold ${
                      location.pathname === link.path ? 'text-primary' : 'text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Link
                  to="/order"
                  className="flex items-center justify-center gap-3 text-3xl font-serif font-bold text-white/60"
                >
                  <ShoppingBag className="w-6 h-6" />
                  Order
                  {itemCount > 0 && (
                    <span className="w-8 h-8 bg-primary text-black text-sm font-bold rounded-full flex items-center justify-center">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                <Link to="/booking" className="btn-primary py-4 px-12">
                  Book a Table
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
