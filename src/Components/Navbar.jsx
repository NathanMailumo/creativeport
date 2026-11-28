import React from 'react';
import { navLinks } from '../contents';

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-40 px-6 sm:px-12 md:px-16 py-5 flex items-center justify-between mix-blend-difference text-white">
      {/* Brand */}
      <a href="#home" className="font-mono text-xs uppercase tracking-widest font-bold">
        ARCHIVE / 2025
      </a>

      {/* Nav items mapped from contents.js */}
      <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-wider uppercase">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hover:opacity-70 transition-opacity"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Action / Contact */}
      <a
        href="#work"
        className="text-[11px] font-mono uppercase tracking-widest px-4 py-2 border border-white/40 rounded-full hover:bg-white hover:text-black transition-all"
      >
        Explore ↗
      </a>
    </header>
  );
};

export default Navbar;
