'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, User, Cpu, Briefcase, MessageSquare, Moon, Sun } from 'lucide-react';
import styles from './Navbar.module.css';

const navLinks = [
  { label: 'About', href: '#about', icon: User },
  { label: 'Skills', href: '#skills', icon: Cpu },
  { label: 'Work', href: '#projects', icon: Briefcase },
  { label: 'Contact', href: '#contact', icon: MessageSquare },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('');
  const [currentTime, setCurrentTime] = useState('');
  const [timeZone, setTimeZone] = useState('Asia/Jakarta');
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    // 1. Timezone resolver
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      setTimeZone(tz || 'Asia/Jakarta');
    } catch (e) {
      setTimeZone('Asia/Jakarta');
    }

    // 2. Live clock updater
    const updateTime = () => {
      const now = new Date();
      const formatTime = now.toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setCurrentTime(formatTime);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    // 3. Scroll spy
    const handleScroll = () => {
      const sections = navLinks.map(l => l.href.slice(1));
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 150) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.navbarInner}>
        {/* Left: Timezone */}
        <div className={styles.timeZoneText}>
          {timeZone}
        </div>

        {/* Center: Pill Floating Island */}
        <div className={styles.navPillContainer}>
          {/* Home Link */}
          <a href="#" className={`${styles.navItem} ${activeSection === '' ? styles.navItemActive : ''}`} aria-label="Home">
            <Home size={15} />
          </a>

          <div className={styles.separator} />

          {/* Nav Links */}
          <nav className={styles.navLinksList}>
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                >
                  <Icon size={14} />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          <div className={styles.separator} />

          {/* Right toggle in pill */}
          {/* <button 
            className={styles.themeToggle} 
            onClick={() => setIsDarkMode(!isDarkMode)}
            aria-label="Toggle theme representation"
          >
            {isDarkMode ? <Moon size={14} /> : <Sun size={14} />}
          </button> */}
        </div>

        {/* Right: Dynamic Clock */}
        <div className={styles.clockText}>
          {currentTime || '00:00:00'}
        </div>
      </div>
    </header>
  );
}
