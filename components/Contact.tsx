'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GithubLogo, LinkedinLogo, TwitterLogo, EnvelopeSimple } from '@phosphor-icons/react';
import styles from './Contact.module.css';

gsap.registerPlugin(ScrollTrigger);

const SOCIALS = [
  { href: 'https://github.com/nullpratham', Icon: GithubLogo, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/pratham-raj-900a49321/', Icon: LinkedinLogo, label: 'LinkedIn' },
  { href: 'mailto:prathamraj5000@gmail.com', Icon: EnvelopeSimple, label: 'Email' },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const emailRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.' + styles.inner,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
        }
      );
    }, sectionRef);

    // Magnetic email button
    const el = emailRef.current;
    if (!el) return () => ctx.revert();

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.35;
      const dy = (e.clientY - cy) * 0.35;
      gsap.to(el, { x: dx, y: dy, duration: 0.4, ease: 'power2.out' });
    };

    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      ctx.revert();
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <section id="contact" ref={sectionRef} className={styles.contact}>
      <div className={styles.bg} aria-hidden="true" />

      <div className="section-wrapper">
        <div className={styles.inner}>
          <span className={styles.eyebrow}>Let's work together</span>

          <h2 className={styles.title}>
            Let's build<br />
            something <em>great.</em>
          </h2>

          <p className={styles.body}>
            Open to internships, full-time roles, and interesting side projects.
            If you've got something cooking — I'd love to hear about it.
          </p>

          <a
            ref={emailRef}
            href="mailto:prathamraj5000@gmail.com"
            className={styles.email}
            data-cursor-hover
            aria-label="Send email to prathamraj5000@gmail.com"
          >
            <EnvelopeSimple size={22} weight="regular" />
            prathamraj5000@gmail.com
            <span className={styles.emailArrow} aria-hidden="true">↗</span>
          </a>

          <div className={styles.socials} role="list">
            {SOCIALS.map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                data-cursor-hover
                role="listitem"
                aria-label={label}
              >
                <Icon size={18} weight="regular" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <footer className={styles.footer}>
        <span className="mono">© {new Date().getFullYear()} Pratham Raj</span>
        <span className="mono">Built with Next.js · GSAP · TypeScript</span>
      </footer>
    </section>
  );
}
