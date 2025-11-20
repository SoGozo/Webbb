'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type NavbarProps = {
  reducedMotion: boolean;
  onToggleMotion: () => void;
};

const links = [
  { href: '#hero', label: 'Launch' },
  { href: '#about', label: 'What' },
  { href: '#process', label: 'Process' },
  { href: '#impact', label: 'Results' },
  { href: '#cta', label: 'Call' },
];

export default function Navbar({ reducedMotion, onToggleMotion }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleResize = () => setMenuOpen(false);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-colors ${
        scrolled ? 'bg-black/80 backdrop-blur-2xl border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link href="#hero" className="interactive-link text-lg font-semibold tracking-[0.2em] uppercase text-white">
          Probe
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="interactive-link text-sm uppercase tracking-[0.2em] text-slate-300"
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={onToggleMotion}
            className="interactive-button interactive-button--ghost rounded-full border border-white/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white"
            aria-pressed={reducedMotion}
          >
            {reducedMotion ? 'Reduced Motion' : 'Full Motion'}
          </button>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="h-6 w-6 space-y-1.5">
            <span className="block h-0.5 w-full bg-white"></span>
            <span className="block h-0.5 w-full bg-white"></span>
            <span className="block h-0.5 w-full bg-white"></span>
          </div>
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden border-t border-white/10 bg-black/90 backdrop-blur-xl">
          <div className="flex flex-col gap-4 px-6 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="interactive-link text-sm uppercase tracking-[0.2em] text-slate-200"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => {
                onToggleMotion();
                setMenuOpen(false);
              }}
              className="interactive-button interactive-button--ghost rounded-full border border-white/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white"
              aria-pressed={reducedMotion}
            >
              {reducedMotion ? 'Reduced Motion' : 'Full Motion'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
