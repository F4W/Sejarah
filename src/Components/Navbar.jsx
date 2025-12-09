import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Efek untuk mendeteksi scroll agar navbar sedikit berubah saat digulir
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: "Beranda", path: "/" },
    { name: "Linimasa", path: "/timeline" },
    { name: "Tokoh", path: "/tokoh" },
    { name: "Galery", path: "/galery" },
  ];

  return (
    <>
      {/* NAVBAR CONTAINER */}
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out border-b border-white/5 
        ${scrolled 
          ? 'bg-slate-900/80 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.1)] py-2' 
          : 'bg-gradient-to-b from-[#020617] via-[#0f172a]/80 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex justify-between items-center relative">
          
          {/* DECORATIVE LIGHT (Glow Effect di belakang logo) */}
          <div className="absolute top-0 left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-[80px] pointer-events-none"></div>

          {/* LOGO */}
          <Link 
            to="/" 
            className="group relative z-10 flex items-center gap-1"
          >
            {/* Ikon/Logo Grafis Sederhana */}
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-500 shadow-[0_0_15px_rgba(6,182,212,0.5)]">
               <span className="text-white font-bold text-lg">H</span>
            </div>
            
            <div className="flex flex-col">
              <span className="text-2xl font-bold tracking-wider text-white font-serif leading-none">
                INDO
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500 drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]">
                  HISTORY
                </span>
              </span>
            </div>
          </Link>
          
          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-1 bg-white/5 rounded-full p-1 border border-white/5 backdrop-blur-sm"> 
            {navItems.map((item) => (
              <Link 
                key={item.name}
                to={item.path} 
                className="relative px-6 py-2 rounded-full group transition-all duration-300 overflow-hidden"
              >
                {/* Background Hover Effect (Gradient Biru) */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
                
                {/* Text */}
                <span className="relative z-10 text-sm font-medium text-slate-300 group-hover:text-cyan-200 transition-colors duration-300 uppercase tracking-wide">
                  {item.name}
                </span>

                {/* Bottom Glow Line */}
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></span>
              </Link>
            ))}
          </div>

          {/* HAMBURGER BUTTON (Mobile) */}
          <div className="md:hidden z-50">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2 focus:outline-none group"
            >
              <div className="relative w-6 h-6 flex flex-col justify-center items-end gap-1.5 overflow-hidden">
                 <span className={`w-full h-0.5 bg-cyan-400 rounded-full transform transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2 w-full' : ''}`}></span>
                 <span className={`w-3/4 h-0.5 bg-cyan-300 rounded-full transform transition-all duration-300 ${isOpen ? 'opacity-0 translate-x-full' : ''}`}></span>
                 <span className={`w-full h-0.5 bg-cyan-400 rounded-full transform transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2 w-full' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* --- MOBILE SIDEBAR --- */}
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-[#020617]/60 backdrop-blur-sm z-[60] transition-all duration-500 md:hidden ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Sidebar Container */}
      <div 
        className={`fixed top-0 right-0 h-full w-[85%] max-w-sm bg-[#0f172a] z-[70] shadow-[-10px_0_30px_rgba(0,0,0,0.5)] border-l border-white/5 transform transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Background Gradients (Hiasan) */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col h-full p-8 relative z-10">
          
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-white font-serif tracking-widest border-b border-white/10 pb-4">
              MENU<span className="text-cyan-400">NAVIGASI</span>
            </h2>
          </div>

          <div className="flex flex-col space-y-3">
            {navItems.map((item, index) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                style={{ transitionDelay: `${index * 75}ms` }} 
                className={`transform transition-all duration-500 ${
                   isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                } group flex items-center justify-between p-4 rounded-xl hover:bg-gradient-to-r hover:from-cyan-900/30 hover:to-blue-900/30 border border-transparent hover:border-cyan-500/30`}
              >
                <div className="flex items-center gap-4">
                  <span className="w-2 h-2 rounded-full bg-slate-600 group-hover:bg-cyan-400 group-hover:shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-all duration-300"></span>
                  <span className="text-lg font-medium text-slate-300 group-hover:text-white transition-colors">
                    {item.name}
                  </span>
                </div>
                
                {/* Arrow Icon */}
                <svg className="w-5 h-5 text-slate-600 group-hover:text-cyan-400 transform group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
          
          <div className="mt-auto">
            <div className="p-4 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 text-center">
              <p className="text-xs text-slate-400">© 2025 IndoHistory</p>
              <p className="text-[10px] text-cyan-500/60 mt-1">Explore the past, define the future.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;