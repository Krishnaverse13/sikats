import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Filosofi', href: '#filosofi' },
    { label: 'Visi & Misi', href: '#visi-misi' },
    { label: 'Values', href: '#values' },
    { label: 'Layanan', href: '#layanan' },
    { label: 'Estimator', href: '#estimator' },
    { label: 'Hubungi Kami', href: '#kontak' }
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'glass-effect py-3 shadow-md border-b border-slate-200/50' 
        : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo and Brand */}
        <a href="#filosofi" onClick={() => handleNavClick('#filosofi')} className="flex items-center space-x-3 cursor-pointer group">
          <div className="relative">
            <img 
              src="https://sikatsaranasukses.co.id/SSS.png" 
              alt="Logo PT Sikat Sarana Sukses" 
              className="h-11 w-auto object-contain group-hover:scale-105 transition-transform"
              referrerPolicy="no-referrer"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                if (target.parentElement) {
                  const fallback = target.parentElement.querySelector('.fallback-logo');
                  if (fallback) fallback.classList.remove('hidden');
                }
              }}
            />
            <div className="fallback-logo hidden w-10 h-10 bg-brand-orange rounded-lg flex items-center justify-center text-white font-bold text-lg">
              S3
            </div>
          </div>
          <div className="flex flex-col">
            <span className="block text-sm md:text-base font-extrabold leading-none tracking-tight text-slate-900 group-hover:text-brand-orange transition-colors">
              PT SIKAT SARANA SUKSES
            </span>
            <span className="text-[9px] md:text-[10px] text-brand-green font-bold uppercase tracking-widest leading-none mt-1">
              IT & Digital Partner
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8 text-sm font-semibold text-slate-700">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="hover:text-brand-orange transition-colors relative py-2 group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-orange transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Action Button & Hamburger */}
        <div className="flex items-center space-x-4">
          <a
            href="#kontak"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#kontak');
            }}
            className="hidden md:flex items-center space-x-2 px-6 py-2.5 bg-brand-orange text-white rounded-full text-sm font-bold hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-200 transition-all active:scale-95 cursor-pointer"
          >
            <Phone className="w-4 h-4" />
            <span>Hubungi Kami</span>
          </a>

          {/* Toggle Button for Mobile Menu */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors text-slate-800"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Backdrop & Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
            />

            {/* Mobile Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white z-50 p-6 flex flex-col justify-between shadow-2xl lg:hidden"
            >
              <div className="space-y-8">
                <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center text-white font-bold">
                      S3
                    </div>
                    <span className="font-extrabold text-xs text-slate-900 tracking-tight leading-none">
                      PT SIKAT SARANA SUKSES
                    </span>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors text-slate-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-col space-y-4">
                  {menuItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className="text-base font-semibold text-slate-800 hover:text-brand-orange transition-colors py-2 px-3 rounded-lg hover:bg-slate-50 flex items-center justify-between"
                    >
                      <span>{item.label}</span>
                      <span className="text-slate-400">→</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <a
                  href="#kontak"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#kontak');
                  }}
                  className="w-full py-3 bg-brand-orange text-white rounded-xl text-center font-bold block hover:bg-orange-600 transition-colors shadow-lg shadow-orange-100 active:scale-95"
                >
                  Hubungi Kami
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
