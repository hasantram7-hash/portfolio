'use client';

import { useEffect, useState } from 'react';
import { Github, Instagram, Linkedin, Menu, X } from 'lucide-react';

const links = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Project', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

const socials = [
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-6xl rounded-full px-6 py-3 backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? 'bg-neutral-900/80 border border-white/10 shadow-2xl'
          : 'bg-neutral-900/60 border border-white/10 shadow-lg'
      }`}
    >
      <div className="flex items-center justify-between">
        <a href="#hero" className="text-xl font-bold text-white tracking-tight" style={{ fontFamily: 'var(--serif)' }}>
          a mine
        </a>

        <div className="hidden md:flex items-center gap-7 text-[0.82rem] font-medium text-white/70">
          {links.map((l) => (
            <a key={l.name} href={l.href} className="hover:text-white transition-colors">
              {l.name}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="text-white/70 hover:text-white transition-colors"
            >
              <s.icon className="w-4 h-4" />
            </a>
          ))}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-3 text-sm text-white/80">
          {links.map((l) => (
            <a key={l.name} href={l.href} onClick={() => setOpen(false)} className="hover:text-white">
              {l.name}
            </a>
          ))}
          <div className="flex gap-4 pt-2">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white">
                <s.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}