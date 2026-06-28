'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderOpen, GitBranch, Star, X } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import styles from './Projects.module.css';

const projects = [
  {
    id: 'p1',
    title: 'Document Analyzer',
    description: 'A web-based document analysis platform that streamlines file processing with intelligent data extraction, visualization, and reporting. Designed to help users transform complex documents into meaningful insights through an intuitive and responsive interface.',
    tags: ['Next.js', 'TypeScript', 'ExpressJS', 'MongoDB'],
    color: '#00f5ff',
    gradient: 'linear-gradient(135deg, #00f5ff20, #01010110)',
    featured: true,
    stars: 284,
    emoji: '📊',
    preview: 'analytics',
    year: '2026',
    role: 'Full-stack Developer',
    status: 'Production Ready',
    github: 'https://github.com/maseylan',
    live: '#',
    features: ['Document upload workflow', 'Automated data extraction', 'Interactive report dashboard'],
  },
  {
    id: 'p2',
    title: 'Chatbot AI',
    description: 'An AI-powered conversational platform featuring real-time streaming responses, multi-model integration, and conversation history management. Built with a scalable architecture to deliver fast, interactive, and seamless user experiences.',
    tags: ['React', 'OpenAI API', 'Gemini API', 'Node.js', 'ExpressJS', 'Redis', 'Docker', 'MongoDB'],
    color: '#bf5af2',
    gradient: 'linear-gradient(135deg, #bf5af220, #ff375f10)',
    featured: true,
    stars: 512,
    emoji: '🤖',
    preview: 'chat',
    year: '2026',
    role: 'Frontend & API Integration',
    status: 'Prototype',
    github: 'https://github.com/maseylan',
    live: '#',
    features: ['Streaming AI response', 'Multi-model provider support', 'Conversation history with Redis'],
  },
  {
    id: 'p3',
    title: 'Dashboard Test Case',
    description: 'A centralized test management dashboard for organizing test cases, tracking execution results, and monitoring software quality. Built to improve collaboration between QA and development teams through efficient test planning and reporting.',
    tags: ['FastAPI', 'Next.js', 'Selenium', 'Playwright', 'Appium', 'PostgreSQL'],
    color: '#ff375f',
    gradient: 'linear-gradient(135deg, #ff375f20, #ff9f0a10)',
    featured: false,
    stars: 143,
    emoji: '📊',
    preview: 'qa',
    year: '2025',
    role: 'QA Automation Developer',
    status: 'Internal Tool',
    github: 'https://github.com/maseylan',
    live: '#',
    features: ['Test case management', 'Execution result tracking', 'Quality metrics reporting'],
  },
  // {
  //   id: 'p4',
  //   title: 'DevSync Collaboration',
  //   description: 'Real-time collaborative code editor with syntax highlighting, multi-cursor support, and video calls.',
  //   tags: ['React', 'Monaco', 'Socket.io', 'WebRTC', 'Node.js'],
  //   color: '#32d74b',
  //   gradient: 'linear-gradient(135deg, #32d74b20, #00f5ff10)',
  //   featured: false,
  //   stars: 378,
  //   emoji: '💻',
  // },
  // {
  //   id: 'p5',
  //   title: 'PortalVR Landing',
  //   description: 'An immersive 3D landing page using Three.js with scroll-based animations and interactive 3D models.',
  //   tags: ['Three.js', 'GSAP', 'WebGL', 'React', 'TypeScript'],
  //   color: '#ff9f0a',
  //   gradient: 'linear-gradient(135deg, #ff9f0a20, #bf5af210)',
  //   featured: false,
  //   stars: 201,
  //   emoji: '🌐',
  // },
  // {
  //   id: 'p6',
  //   title: 'StockFlow Tracker',
  //   description: 'Portfolio management app with real-time stock prices, custom alerts, and AI-powered market insights.',
  //   tags: ['React', 'WebSocket', 'Chart.js', 'FastAPI', 'Redis'],
  //   color: '#bf5af2',
  //   gradient: 'linear-gradient(135deg, #bf5af220, #00f5ff10)',
  //   featured: false,
  //   stars: 167,
  //   emoji: '📈',
  // },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);

  return (
    <section id="projects" className={`section ${styles.projectsSection}`}>
      <div className="container">
        <AnimatedSection>
          <div className="section-tag">
            <FolderOpen size={12} />
            Portfolio
          </div>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            A selection of projects I&#39;ve built.
          </p>
        </AnimatedSection>

        <div className={styles.projectsGrid}>
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              className={`${styles.projectCard} ${project.featured ? styles.featured : ''}`}
              style={{ '--project-color': project.color } as React.CSSProperties}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelectedProject(project);
                }
              }}
              aria-label={`View ${project.title} details`}
            >
              {/* Card glow overlay */}
              <div className={styles.cardGlow} style={{ background: project.gradient }} />

              {/* Preview */}
              <div className={`${styles.projectPreview} ${styles[project.preview]}`}>
                <div className={styles.emojiWrap}>
                  <span className={styles.emoji}>{project.emoji}</span>
                </div>
                <div className={styles.previewWindow}>
                  <div className={styles.previewBar}>
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className={styles.previewBody}>
                    <span className={styles.previewLine} />
                    <span className={styles.previewLine} />
                    <span className={styles.previewLine} />
                    <span className={styles.previewPulse} />
                  </div>
                </div>
                <div className={styles.cardLinks}>
                  <a
                    href={project.github}
                    className={styles.cardLink}
                    title="GitHub"
                    aria-label={`${project.title} GitHub`}
                    onClick={(event) => event.stopPropagation()}
                  >
                    <GitBranch size={16} />
                  </a>
                  <a
                    href={project.live}
                    className={styles.cardLink}
                    title="Live Demo"
                    aria-label={`${project.title} live demo`}
                    onClick={(event) => event.stopPropagation()}
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className={styles.cardContent}>
                <div className={styles.cardMeta}>
                  {project.featured && (
                    <span className={styles.featuredBadge}>Featured</span>
                  )}
                  <div className={styles.stars}>
                    <Star size={12} />
                    {project.stars}
                  </div>
                </div>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardDesc}>{project.description}</p>
              </div>

              {/* Tags */}
              <div className={styles.cardTags}>
                {project.tags.map((tag) => (
                  <span key={tag} className={styles.tag} style={{ '--tag-color': project.color } as React.CSSProperties}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Bottom line glow */}
              <div className={styles.cardBottomGlow} style={{ background: project.color }} />
            </motion.div>
          ))}
        </div>

        <AnimatedSection delay={0.3}>
          <div className={styles.moreProjects}>
            <a href="https://github.com/maseylan" className="btn-outline">
              <GitBranch size={16} />
              View All on GitHub
            </a>
          </div>
        </AnimatedSection>
      </div>

      {selectedProject && (
        <div
          className={styles.modalOverlay}
          role="presentation"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            className={styles.projectModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.modalClose}
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            <div className={`${styles.modalImage} ${styles[selectedProject.preview]}`}>
              <div className={styles.modalImageChrome}>
                <span />
                <span />
                <span />
              </div>
              <div className={styles.modalImageContent}>
                <div className={styles.modalImageTitle}>{selectedProject.title}</div>
                <div className={styles.modalImageGrid}>
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>

            <div className={styles.modalContent}>
              <div className={styles.modalHeader}>
                <div>
                  <p className={styles.modalEyebrow}>{selectedProject.status}</p>
                  <h3 id="project-modal-title">{selectedProject.title}</h3>
                </div>
                <div className={styles.modalStars}>
                  <Star size={14} />
                  {selectedProject.stars}
                </div>
              </div>

              <p className={styles.modalDescription}>{selectedProject.description}</p>

              <div className={styles.modalFacts}>
                <div>
                  <span>Year</span>
                  <strong>{selectedProject.year}</strong>
                </div>
                <div>
                  <span>Role</span>
                  <strong>{selectedProject.role}</strong>
                </div>
                <div>
                  <span>Stack</span>
                  <strong>{selectedProject.tags.length} tools</strong>
                </div>
              </div>

              <div className={styles.modalSection}>
                <h4>Key features</h4>
                <ul>
                  {selectedProject.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.modalTags}>
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className={styles.tag} style={{ '--tag-color': selectedProject.color } as React.CSSProperties}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className={styles.modalActions}>
                <a href={selectedProject.github} className="btn-outline">
                  <GitBranch size={16} />
                  GitHub
                </a>
                <a href={selectedProject.live} className="btn-primary">
                  <ExternalLink size={16} />
                  Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
