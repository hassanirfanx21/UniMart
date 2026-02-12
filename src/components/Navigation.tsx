import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag } from './icons';
import { motion } from 'motion/react';

export function Navigation() {
  const location = useLocation();
  
  const links = [
    { name: 'Home', path: '/' },
    { name: 'Catalogue', path: '/catalogue' },
    { name: 'Login', path: '/login' },
    { name: 'Admin Dashboard', path: '/admin' },
  ];
  
  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 bg-[#0a0e1a]/95 backdrop-blur-md z-50 shadow-lg border-b border-[#1e293b]"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <ShoppingBag className="w-6 h-6 text-[#3b82f6] group-hover:text-[#06b6d4] transition-colors" />
            </motion.div>
            <span className="text-white text-xl tracking-tight">UNIMART</span>
          </Link>
          
          <div className="flex items-center gap-6">
            {links.map((link) => (
              <motion.div
                key={link.path}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={link.path}
                  className={`text-sm transition-all px-3 py-2 rounded-lg ${
                    location.pathname === link.path
                      ? 'bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] text-white shadow-lg shadow-[#3b82f6]/30'
                      : 'text-[#cbd5e1] hover:text-white hover:bg-[#151b2e]'
                  }`}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
