import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Menu, X, Sparkles, Send } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor screen positions to toggle glass styling on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Soluções", href: "#solucoes" },
    { label: "Diferenciais", href: "#diferenciais" },
    { label: "Portifólio", href: "#portfolio" },
    { label: "Depoimentos", href: "#depoimentos" },
  ];

  const handleScrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled 
            ? "bg-brand-darker/80 backdrop-blur-md py-3.5 border-b border-brand-cyan/10 shadow-[0_4px_30px_rgba(4,17,28,0.4)]" 
            : "bg-transparent py-5"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Brand Brand */}
          <a href="#" className="flex items-center space-x-2.5 group">
            <div className="w-9 h-9 flex items-center justify-center relative">
              <svg 
                className="w-full h-full text-brand-cyan drop-shadow-[0_0_8px_rgba(0,217,255,0.3)] group-hover:scale-105 transition-transform duration-300" 
                viewBox="0 0 32 32" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00D9FF" strokeLinejoin="round" />
                    <stop offset="100%" stopColor="#0B3C5D" strokeLinejoin="round" />
                  </linearGradient>
                </defs>
                {/* Background glowing frame */}
                <rect x="2" y="5" width="28" height="22" rx="6" fill="url(#logo-gradient)" fillOpacity="0.1" stroke="url(#logo-gradient)" strokeWidth="1.5" />
                {/* Dynamic letter folded flaps */}
                <path d="M4 8L16 17L28 8" stroke="#00D9FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 24L12 16.5" stroke="#00D9FF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />
                <path d="M28 24L20 16.5" stroke="#00D9FF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />
                {/* Glowing digital pulse center core (paper coming out slightly) */}
                <path d="M12 11H20" stroke="#00D9FF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.5" />
                <path d="M14 14H18" stroke="#00D9FF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.5" />
              </svg>
            </div>
            <div>
              <div className="flex items-center">
                <span className="font-display font-medium text-sm md:text-base tracking-tight text-white">
                  Carta <span className="font-bold text-brand-cyan">Digital</span>
                </span>
                <span className="ml-[6px] text-[7px] bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/20 px-1 py-0.2 rounded font-mono">PRO</span>
              </div>
              <span className="text-[8px] text-slate-400 block -mt-1 font-mono tracking-wider uppercase">Alta Performance Web</span>
            </div>
          </a>

          {/* Desktop Links Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleScrollTo(link.href)}
                className="text-xs text-slate-300 hover:text-brand-cyan transition font-medium cursor-pointer relative py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-brand-cyan rounded-full group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </nav>

          {/* CTA Right Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <a
              href="https://wa.me/5541999990000"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 border border-brand-cyan/15 hover:border-brand-cyan/40 rounded-full text-xs text-slate-300 hover:text-white transition flex items-center space-x-1.5 font-mono cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-brand-cyan" />
              <span>WhatsApp</span>
            </a>
            <button
              onClick={() => handleScrollTo("#orcamento")}
              className="bg-brand-cyan text-brand-darker font-display font-semibold text-xs px-4 py-2 rounded-full cursor-pointer hover:shadow-[0_0_15px_rgba(0,217,255,0.4)] transition-all flex items-center"
            >
              Solicitar Orçamento
              <Send className="w-3 h-3 ml-1.5" />
            </button>
          </div>

          {/* Mobile hamburger toggle */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => handleScrollTo("#orcamento")}
              className="bg-brand-cyan text-brand-darker font-semibold text-[10px] px-3 py-1.5 rounded-full cursor-pointer"
            >
              Orçar
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 bg-brand-premium-blue/40 border border-brand-cyan/15 rounded-lg text-slate-300 hover:text-white transition cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[60px] z-30 bg-brand-darker/95 border-b border-brand-cyan/15 p-6 backdrop-blur-lg flex flex-col md:hidden space-y-4"
          >
            <div className="text-[10px] uppercase font-mono tracking-widest text-brand-cyan">Explore a Solução</div>
            <div className="grid grid-cols-2 gap-3 pb-2">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleScrollTo(link.href)}
                  className="p-3 text-left bg-brand-premium-blue/20 rounded-xl border border-brand-cyan/5 text-xs text-slate-300 hover:text-brand-cyan hover:border-brand-cyan/20 transition cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="border-t border-brand-cyan/10 pt-4 flex flex-col space-y-3">
              <a
                href="https://wa.me/5541999990000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-slate-900 border border-brand-cyan/15 hover:border-brand-cyan py-3.5 rounded-xl text-xs text-slate-300 text-center flex items-center justify-center space-x-2 font-mono"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Consultoria</span>
              </a>
              <button
                onClick={() => handleScrollTo("#orcamento")}
                className="w-full bg-brand-cyan text-brand-darker font-semibold text-xs py-3.5 rounded-xl text-center shadow-[0_0_10px_rgba(0,217,255,0.2)]"
              >
                Solicitar Orçamento Agora
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
