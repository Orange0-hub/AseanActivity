/**
 * ==========================================
 * HEADER COMPONENT
 * ==========================================
 * Sleek Dark Mode — Glassmorphism, dynamic lighting, neon accents.
 */
import { useState, useEffect } from 'react';
import myanmarImg from '../../assets/myanmar.jpeg';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home',    href: '#home' },
    { label: 'About',   href: '#about' },
    { label: 'Culture', href: '#culture' },
    { label: 'Food',    href: '#food' },
    { label: 'History', href: '#history' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-[#030712]/60 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
        : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full blur-sm opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
            <img
              src={myanmarImg}
              alt="Myanmar"
              className="relative w-10 h-10 object-cover rounded-full ring-2 ring-white/20 group-hover:ring-white/50 transition-all duration-300"
            />
          </div>
          <div>
            <p className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500 font-bold text-lg leading-tight tracking-wide"
              style={{ fontFamily: "'Outfit', sans-serif" }}>
              Myanmar
            </p>
            <p className="text-slate-400 text-[10px] tracking-widest uppercase font-semibold">The Golden Land</p>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-2 p-1">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="px-5 py-2 text-slate-300 hover:text-white text-sm font-medium rounded-full hover:bg-white/10 transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#about"
            className="ml-2 px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-sm font-bold rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] hover:-translate-y-0.5"
          >
            Explore
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-slate-300 hover:text-cyan-400 transition-colors p-2 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#030712]/95 backdrop-blur-2xl border-t border-white/10 px-6 py-4 flex flex-col gap-2 shadow-2xl absolute w-full">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 px-4 text-slate-300 hover:text-cyan-400 hover:bg-white/5 rounded-lg font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
