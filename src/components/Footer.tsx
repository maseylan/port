'use client';

import { Zap, Heart } from 'lucide-react';
import styles from './Footer.module.css';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <hr className="neon-divider" />
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        {/* <a href="#" className={styles.logo}>
            <div className={styles.logoIcon}>
              <Zap size={14} fill="currentColor" />
            </div>
            <span>dev<span className={styles.logoDot}>.</span>folio</span>
          </a> */}

        {/* Links */}
        <nav className={styles.links} aria-label="Footer navigation">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={styles.link}>
              {l.label}
            </a>
          ))}
        </nav>

        {/* Credits */}
        <div className={styles.credits}>
          <span>Built using Next.js 16 & React 19</span>
        </div>
      </div>

      {/* Bottom */}
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Rafli Ahmad Fachrezi. All rights reserved.</span>
      </div>
    </footer>
  );
}
