import React from 'react';
import { navLinks } from '../contents';

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-40 px-6 sm:px-12 md:px-16 py-4 flex items-center justify-between bg-[#eae8e3]/95 backdrop-blur-sm text-zinc-950 border-b border-zinc-300/70">
      {/* Brand */}
      <a href="#home" className="font-mono text-xs uppercase tracking-widest font-bold text-zinc-950">
        ARCHIVE
      </a>

      {/* Nav items mapped from contents.js */}
      <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-wider uppercase text-zinc-900">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hover:text-[#0038ff] transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Action / Contact */}
      <a
        href="#work"
        className="text-[11px] font-mono uppercase tracking-widest px-4 py-1.5 border border-zinc-950/35 text-zinc-950 rounded-full hover:bg-zinc-950 hover:text-white transition-all"
      >
        Explore ↗
      </a>
    </header>
  );
};

export default Navbar;
