'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const ParticleBackground = dynamic(() => import('@/components/ParticleBackground'), {
  ssr: false,
});

function DeckSection({ children, tone = 'cyan' }: { children: React.ReactNode; tone?: 'cyan' | 'purple' | 'pink' }) {
  return (
    <motion.div
      className="deck-slide"
      data-tone={tone}
      initial={{ opacity: 0, y: 90, scale: 0.94, rotateX: 7 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      viewport={{ once: false, amount: 0.22, margin: '-12% 0px -18% 0px' }}
      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function DeckTransition({ index }: { index: string }) {
  return (
    <div className="deck-transition" aria-hidden="true">
      <span>{index}</span>
    </div>
  );
}

export default function HomeClient() {
  return (
    <>
      <ParticleBackground />
      <Navbar />
      <main className="deck-stage">
        <DeckSection tone="cyan">
          <Hero />
        </DeckSection>
        <DeckTransition index="01" />
        <DeckSection tone="purple">
          <About />
        </DeckSection>
        <DeckTransition index="02" />
        <DeckSection tone="pink">
          <Skills />
        </DeckSection>
        <DeckTransition index="03" />
        <DeckSection tone="cyan">
          <Projects />
        </DeckSection>
        <DeckTransition index="04" />
        <DeckSection tone="purple">
          <Experience />
        </DeckSection>
        <DeckTransition index="05" />
        <DeckSection tone="pink">
          <Contact />
        </DeckSection>
      </main>
      <Footer />
    </>
  );
}
