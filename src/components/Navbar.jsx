import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Leaf } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Academics', path: '/academics' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4 max-w-7xl mx-auto transition-all duration-300">
      <motion.nav 
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`w-full px-6 py-3.5 flex justify-between items-center rounded-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-transparent shadow-none border-transparent' 
            : 'bg-white/80 backdrop-blur-xl border border-white/40 shadow-[0_15px_35px_rgba(15,76,58,0.05)]'
        }`}
      >
        {/* Brand Logo - Always Visible */}
        <Link to="/" className="flex items-center gap-2.5 group relative z-50">
          <div className="w-10 h-10 bg-bloom-primary rounded-full flex items-center justify-center text-white shadow-md shadow-green-200/50 group-hover:rotate-12 transition transform duration-300">
            <Leaf size={20} className="fill-white/20" />
          </div>
          <div>
            <span className="text-xl font-black text-bloom-dark tracking-wider block leading-none">
              EVERGREEN
            </span>
            <span className="text-[10px] text-bloom-primary font-bold tracking-widest uppercase">
              International School
            </span>
          </div>
        </Link>
        
        {/* Desktop Links - Background changes to blend nicely on scroll */}
        <div className={`hidden md:flex items-center gap-1.5 p-1.5 rounded-full transition-all duration-300 ${
          isScrolled ? 'bg-white/90 shadow-lg border border-green-100/50 backdrop-blur-md' : 'bg-bloom-bg/40 border border-green-100/30'
        }`}>
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.path} 
                to={link.path} 
                className={`relative px-5 py-2 rounded-full text-sm font-bold transition-colors duration-300 ${
                  isActive ? 'text-bloom-dark' : 'text-gray-600 hover:text-bloom-primary'
                }`}
              >
                {isActive && (
                  <motion.span 
                    layoutId="activePill"
                    className="absolute inset-0 bg-white rounded-full shadow-[0_4px_12px_rgba(19,155,104,0.12)] border border-green-50"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="hidden md:block">
          <Link 
            to="/admissions" 
            className="bg-bloom-primary text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-bloom-dark hover:shadow-lg hover:shadow-green-900/20 transition duration-300 block"
          >
            Portal Open
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="md:hidden relative z-50">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-bloom-dark hover:bg-bloom-bg rounded-full transition focus:outline-none"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay with Tree Asset */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-4 right-4 mt-3 bg-white/95 backdrop-blur-2xl border border-white p-6 rounded-[2.5rem] shadow-2xl md:hidden z-50 flex flex-col gap-5 overflow-hidden"
          >
            <div className="absolute bottom-[-10px] right-[-20px] w-52 h-52 pointer-events-none z-0 opacity-20 text-bloom-primary">
              <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
                <path d="M47 90 C 46 75, 43 65, 50 50 C 57 65, 54 75, 53 90 Z" fill="#0f4c3a" />
                <path d="M50 55 C 45 48, 40 50, 35 45" stroke="#0f4c3a" strokeWidth="2" strokeLinecap="round" fill="none" />
                <path d="M51 52 C 55 46, 62 48, 66 42" stroke="#0f4c3a" strokeWidth="2" strokeLinecap="round" fill="none" />
                <circle cx="50" cy="38" r="16" className="text-bloom-primary" />
                <circle cx="36" cy="46" r="14" className="text-green-400" />
                <circle cx="64" cy="44" r="14" className="text-bloom-card" />
                <circle cx="50" cy="52" r="15" className="text-bloom-primary" />
                <path d="M25 65 C 23 60, 27 58, 25 65" className="text-bloom-primary" />
                <path d="M72 70 C 70 66, 74 64, 72 70" className="text-green-400" />
              </svg>
            </div>

            <div className="flex flex-col gap-2 relative z-10">
              {navLinks.map((link, index) => {
                const isActive = location.pathname === link.path;
                return (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    key={link.path}
                  >
                    <Link 
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between px-5 py-3 rounded-2xl font-bold text-base transition-all ${
                        isActive 
                          ? 'bg-bloom-primary text-white shadow-lg' 
                          : 'text-gray-700 hover:bg-bloom-bg hover:text-bloom-primary'
                      }`}
                    >
                      <span>{link.name}</span>
                      {isActive && <span className="w-2 h-2 bg-white rounded-full" />}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <hr className="border-green-100 relative z-10" />
            <Link 
              to="/admissions"
              onClick={() => setIsOpen(false)}
              className="w-full bg-bloom-dark text-white text-center py-3.5 rounded-2xl font-bold text-sm block relative z-10"
            >
              Apply Online Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;