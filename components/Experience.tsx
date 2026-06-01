'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Experience.module.css';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE = [
  {
    date: 'Aug 2025 – Present',
    role: 'SynergAI Project Lead',
    org: 'Personal Project',
    desc: 'Led SynergAI as a 2-person team, owning the full build end-to-end — architecture, development, and delivery from concept to shipped product.',
    tags: ['AI', 'Leadership', 'React', 'Firebase'],
  },
  {
    date: 'Jan 2025 – Jul 2025',
    role: 'Full-Stack Developer (Intern)',
    org: 'StartupXYZ',
    desc: 'Built and maintained customer-facing web features in Next.js. Improved core web vitals scores by 40% and shipped 12+ features in 6 months.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    date: 'Sep 2024 – Dec 2024',
    role: 'PR & Outreach Lead',
    org: 'TechBridge Bennett',
    desc: 'Managed PR campaigns reaching 3,000+ students. Organised 5 inter-college tech events and grew the club social following by 180%.',
    tags: ['PR', 'Community', 'Events'],
  },
  {
    date: '2023 – Present',
    role: 'B.Tech Computer Science',
    org: 'Bennett University',
    desc: 'CGPA: 8.0. Relevant coursework: Data Structures, Algorithms, OS, DBMS, Machine Learning, Web Dev.',
    tags: ['Education', 'CGPA 8.0'],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.' + styles.head,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        }
      );

      gsap.fromTo(
        '.' + styles.item,
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.7, ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: { trigger: '.' + styles.timeline, start: 'top 80%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className={styles.experience}>
      <div className="section-wrapper">
        <div className={styles.head}>
          <h2 className={styles.title}>
            Experience &<br />
            <em>Journey</em>
          </h2>
          <p className={styles.subtitle}>Where I've been</p>
        </div>

        <div className={styles.timeline}>
          {EXPERIENCE.map((e, i) => (
            <div key={i} className={styles.item}>
              <div className={styles.itemLine}>
                <div className={styles.itemDot} aria-hidden="true" />
                <div className={styles.itemConnector} aria-hidden="true" />
              </div>
              <div className={styles.itemContent}>
                <span className={styles.date}>{e.date}</span>
                <h3 className={styles.role}>{e.role}</h3>
                <span className={styles.org}>{e.org}</span>
                <p className={styles.desc}>{e.desc}</p>
                <div className={styles.tags}>
                  {e.tags.map((t) => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
