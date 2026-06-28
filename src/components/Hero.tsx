'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Award, BriefcaseBusiness, Code2, Download, Link2, Smile, Trophy } from 'lucide-react';

const ROLES = ['Full Stack Developer', 'Python Developer', 'QA Engineer', 'Automation Test Engineer'];

const heroStats = [
  { value: '40+', label: 'Successful Project', icon: BriefcaseBusiness },
  { value: '15+', label: 'Automation Suite', icon: Trophy },
  { value: '3+', label: 'Year of Experience', icon: Award },
  { value: '99%', label: 'Client Satisfaction', icon: Smile },
];

const reviewFaces = ['RA', 'QA', 'AI', 'FE'];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const current = ROLES[roleIndex];
    const speed = isDeleting ? 40 : 80;

    timeoutRef.current = setTimeout(() => {
      if (!isDeleting && displayed === current) {
        timeoutRef.current = setTimeout(() => setIsDeleting(true), 1800);
        return;
      }
      if (isDeleting && displayed === '') {
        setIsDeleting(false);
        setRoleIndex((i) => (i + 1) % ROLES.length);
        return;
      }
      setDisplayed(isDeleting ? current.slice(0, displayed.length - 1) : current.slice(0, displayed.length + 1));
    }, speed);

    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [displayed, isDeleting, roleIndex]);

  return (
    <section id="hero" className="hero">
      <div className="backdropCircle" />
      <div className="backdropDotOne" />
      <div className="backdropDotTwo" />
      <div className="container hero-content">
        <motion.div
          className="introPanel"
          initial={{ opacity: 0, x: -34 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="kicker">Welcome to my portfolio</p>
          <h1 className="name">
            Hi, I AM Rafli Ahmad Fachrezi
            <span>A Best Developer</span>
          </h1>
          <p className="description">
            I build reliable web apps, automation workflows, and test systems with clean interfaces and production-minded engineering.
          </p>

          <div className="roleWrapper">
            <span className="roleText">{displayed}</span>
            <span className="cursor">|</span>
          </div>

          <div className="actions">
            <a href="#contact" className="primaryAction">
              <span><ArrowRight size={14} /></span>
              Contact Us
            </a>
            <a href="#projects" className="secondaryAction">
              View Projects
            </a>
          </div>

          <div className="socials">
            {[
              { icon: Code2, href: 'https://github.com/maseylan', label: 'GitHub' },
              { icon: Link2, href: 'https://www.linkedin.com/in/rafli-ahmad-078155200/', label: 'LinkedIn' },
            ].map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} className="socialLink" aria-label={label} title={label}>
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="portraitStage"
          initial={{ opacity: 0, y: 44, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="portraitHalo" />
          <div className="portraitCrop">
            <Image
              src="/images/pp_ico.webp"
              alt="Rafli Ahmad Fachrezi"
              width={520}
              height={620}
              priority
              className="portraitImage"
            />
          </div>
          <div className="reviewBadge">
            <strong>4.8</strong>
            <span>89k+ Total Review</span>
            <div className="reviewFaces">
              {reviewFaces.map((face) => (
                <i key={face}>{face}</i>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="metricPanel"
          initial={{ opacity: 0, x: 34 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          <a href="#contact" className="downloadButton">
            <span><Download size={14} /></span>
            Download CV
          </a>
          {heroStats.map(({ value, label, icon: Icon }) => (
            <div key={label} className="metric">
              <div className="metricIcon">
                <Icon size={20} />
              </div>
              <div>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="scrollIndicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <div className="scrollMouse">
          <div className="scrollWheel" />
        </div>
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
}
