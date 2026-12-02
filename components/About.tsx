'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code, Rocket, Users, Lightning } from '@phosphor-icons/react';
import styles from './About.module.css';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  {
    Icon: Code,
    title: 'Clean Code',
    desc: 'Obsessed with readability, performance, and maintainability.',
  },
  {
    Icon: Rocket,
    title: 'Ship Fast',
    desc: 'From idea to production in days, not months.',
  },
  {
    Icon: Users,
    title: 'People-First',
    desc: 'Built products for users, not stakeholders.',
  },
  {
    Icon: Lightning,
    title: 'Full-Stack',
    desc: 'React, Next.js, Python and ML — from implementation to deployment.',
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        textRef.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        cardsRef.current!.querySelectorAll('.' + styles.card),
        { opacity: 0, y: 30, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className={styles.about}>
      <div className="section-wrapper">
        <div ref={headRef} className={styles.head}>
          <h2 className={styles.title}>
            About <em>me</em>
          </h2>
          <p className={styles.subtitle}>
            Who's behind the keyboard
          </p>
        </div>

        <div className={styles.body}>
          <div ref={textRef} className={styles.textCol}>
            <p>
              I'm <strong>Pratham Raj</strong>, a B.Tech Computer Science student at Bennett University (2024–2028), with an 8.44 CGPA. I enjoy building software that solves practical problems and exploring machine learning through research and projects.
            </p>
            <p>
              I've delivered a paid client website end-to-end, led SynergAI through May 2026, and served as PR & Outreach Lead at the Fullstack Club. My work spans full-stack development, ML experimentation, federated NLP, and model-serving APIs.
            </p>
            <p>
              I care about both the product experience and the engineering underneath it: readable code, sound evaluation, reliable APIs, and thoughtful interfaces.
            </p>

            <div className={styles.chips}>
              {['Python', 'C++', 'SQL', 'Machine Learning', 'PyTorch', 'React', 'Next.js', 'FastAPI', 'Docker'].map((t) => (
                <span key={t} className={styles.chip}>{t}</span>
              ))}
            </div>
          </div>

          <div ref={cardsRef} className={styles.cardsCol}>
            {HIGHLIGHTS.map(({ Icon, title, desc }) => (
              <div key={title} className={styles.card} data-cursor-hover>
                <div className={styles.cardIcon}>
                  <Icon size={22} weight="duotone" />
                </div>
                <div>
                  <h3 className={styles.cardTitle}>{title}</h3>
                  <p className={styles.cardDesc}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
