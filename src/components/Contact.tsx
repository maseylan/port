'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Code2, Link2, Globe, MessageSquare, CheckCircle } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import styles from './Contact.module.css';

const socials = [
  { icon: Code2, label: 'GitHub', handle: 'Mas Eylan', href: 'https://github.com/maseylan', color: '#f8fafc' },
  { icon: Link2, label: 'LinkedIn', handle: 'Rafli Ahmad Fachrezi', href: 'https://www.linkedin.com/in/rafli-ahmad-078155200/', color: '#0a66c2' },
  { icon: Mail, label: 'Email', handle: 'rafliahmad758@gmail.com', href: 'mailto:rafliahmad758@gmail.com', color: '#00f5ff' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className={`section ${styles.contactSection}`}>
      <div className={styles.bgOrb} />
      <div className="container">
        <AnimatedSection>
          <div style={{ textAlign: 'center' }}>
            <div className="section-tag" style={{ margin: '0 auto 20px', display: 'inline-flex' }}>
              <MessageSquare size={12} />
              Get in Touch
            </div>
            <h2 className="section-title">
              Let&#39;s <span className="gradient-text">Work Together</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto 60px', textAlign: 'center' }}>
              Have a project in mind? I&#39;d love to hear about it. Drop me a message and I&#39;ll get back to you within 24 hours.
            </p>
          </div>
        </AnimatedSection>

        <div className={styles.contactGrid}>
          {/* Form */}
          <AnimatedSection>
            <div className={styles.formCard}>
              {sent ? (
                <motion.div
                  className={styles.successState}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <CheckCircle size={48} className={styles.successIcon} />
                  <h3>Message Sent! </h3>
                  <p>Thanks for reaching out. I&#39;ll get back to you soon.</p>
                  <button className="btn-outline" onClick={() => setSent(false)}>
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="contact-name" className={styles.label}>Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className={styles.input}
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="contact-email" className={styles.label}>Email</label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className={styles.input}
                        required
                      />
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-subject" className={styles.label}>Subject</label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Project inquiry"
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-message" className={styles.label}>Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project..."
                      className={`${styles.input} ${styles.textarea}`}
                      rows={5}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className={`btn-primary ${styles.submitBtn}`}
                    disabled={loading}
                  >
                    <span>{loading ? 'Sending...' : 'Send Message'}</span>
                    <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </AnimatedSection>

          {/* Socials panel */}
          <AnimatedSection delay={0.2}>
            <div className={styles.socialsPanel}>
              <h3 className={styles.socialsTitle}>Or reach me directly</h3>
              <p className={styles.socialsDesc}>
                Find me on these platforms. I usually respond within a day.
              </p>

              <div className={styles.socialCards}>
                {socials.map(({ icon: Icon, label, handle, href, color }, i) => (
                  <motion.a
                    key={label}
                    href={href}
                    className={styles.socialCard}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ x: 4 }}
                  >
                    <div className={styles.socialIcon} style={{ color }}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <div className={styles.socialLabel}>{label}</div>
                      <div className={styles.socialHandle}>{handle}</div>
                    </div>
                    <div className={styles.socialArrow}>→</div>
                  </motion.a>
                ))}
              </div>

              {/* Availability badge */}
              <div className={styles.availBadge}>
                <div className={styles.availDot} />
                <span>Currently available for freelance & full-time roles</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
