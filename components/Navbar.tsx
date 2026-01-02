
import React from 'react';

interface NavbarProps {
  scrolled: boolean;
  visible: boolean;
}

export const Navbar: React.FC<NavbarProps> = React.memo(({ scrolled, visible }) => {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.16, 1, 0.3, 1)] 
      ${visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}
      ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-10'}`}>
      <div className="max-w-[1400px] mx-auto px-10 flex items-center justify-between">
        {/* Left Side: Minimal Logo */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-600/20 group-hover:scale-110 transition-transform duration-500">
            <span className="text-white font-black text-sm">É</span>
          </div>
          <span className="font-black text-xl tracking-[-0.05em] text-white">ÉCLAT AI</span>
        </div>
        
        {/* Center: Minimal Links with Wide Spacing */}
        <div className="hidden md:flex items-center gap-12 text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400">
          <a href="#features" className="nav-link hover:text-white transition-colors opacity-80">Solutions</a>
          <a href="#results" className="nav-link hover:text-white transition-colors opacity-80">Résultats</a>
          <a href="#demo" className="nav-link hover:text-white transition-colors opacity-80">Méthodologie</a>
        </div>

        {/* Right Side: High-Contrast CTA */}
        <div className="flex items-center gap-10">
          <a href="#audit" className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-colors">
            Contact
          </a>
          <button className="bg-white text-black px-8 py-3.5 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] hover:bg-gray-100 hover:scale-105 active:scale-95 transition-all duration-500 shadow-xl shadow-white/5">
            Réserver mon Audit
          </button>
        </div>
      </div>
    </nav>
  );
});
