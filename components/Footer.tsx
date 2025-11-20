'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const currentYear = new Date().getFullYear();

const footerColumns = [
  {
    heading: 'Product',
    links: ['Features', 'Pricing', 'Roadmap', 'Security'],
  },
  {
    heading: 'Company',
    links: ['About', 'Careers', 'Press', 'Contact'],
  },
  {
    heading: 'Resources',
    links: ['Docs', 'API', 'Community', 'Partners'],
  },
  {
    heading: 'Legal',
    links: ['Privacy', 'Terms', 'Compliance', 'Cookies'],
  },
];

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
        <path d="M4.98 3.5A2.5 2.5 0 0 0 2.5 6a2.5 2.5 0 1 0 2.48-2.5Zm.02 4.5H2.5V21h2.5V8ZM8 8v13h2.5v-7.16c0-1.83.88-2.85 2.34-2.85 1.41 0 2.16.98 2.16 2.85V21H17.5v-7.78C17.5 9.34 16.22 8 14.34 8c-1.5 0-2.5.75-2.94 1.52h-.04V8H8Z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href: 'https://github.com',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
        <path d="M12 .5C5.65.5.5 5.64.5 12c0 5.1 3.3 9.4 7.8 10.9.57.12.78-.24.78-.54 0-.27-.01-1-.02-1.96-3.18.69-3.85-1.54-3.85-1.54-.52-1.32-1.27-1.68-1.27-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.54-.29-5.22-1.27-5.22-5.64 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .96-.31 3.15 1.17.91-.25 1.9-.38 2.88-.39.98.01 1.97.14 2.89.39 2.18-1.48 3.14-1.17 3.14-1.17.63 1.58.24 2.74.12 3.03.74.8 1.18 1.82 1.18 3.07 0 4.38-2.69 5.34-5.25 5.62.41.35.77 1.05.77 2.13 0 1.54-.01 2.78-.01 3.16 0 .3.2.67.79.55C20.2 21.4 23.5 17.1 23.5 12 23.5 5.64 18.36.5 12 .5Z" />
      </svg>
    ),
  },
  {
    label: 'X',
    href: 'https://twitter.com',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
        <path d="M20.9 3.5h-3.4l-4.2 5.1-3.1-5.1H3.12L9.2 12.7 3 20.5h3.43l4.58-5.52 3.38 5.52h8.13l-6.47-9.45L20.9 3.5Zm-4.94 15.2-9-13.4h1.1l9 13.4h-1.1Z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const [visible, setVisible] = useState(false);
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = footerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      className={`footer-shell relative isolate overflow-hidden bg-black text-slate-400 ${visible ? 'footer-shell--visible' : ''}`}
    >
      <div className="footer-particles" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.4em] text-slate-500">Probe</p>
            <p className="text-lg font-semibold text-white">The AI-native browser for builders.</p>
            <div className="flex gap-3 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="footer-social__link"
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
          {footerColumns.map((column) => (
            <div key={column.heading}>
              <p className="text-sm uppercase tracking-[0.3em] text-white">{column.heading}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                {column.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="transition hover:text-white">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs uppercase tracking-[0.35em] text-slate-600">
          © {currentYear} Probe Labs · All rights reserved.
        </div>
      </div>
    </footer>
  );
}
