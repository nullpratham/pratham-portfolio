'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Experience.module.css';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE = [
  {
    date: 'Summer 2026',
    role: 'Paid Freelance Web Developer',
    org: 'CCLNoida.in',
    desc: 'Delivered and deployed a client website that is currently in use. Owned implementation and delivery using React, Next.js, Node.js, GSAP and Lenis.',
    tags: ['Freelance', 'React', 'Next.js', 'Deployment'],
  },
  {
    date: 'Aug 2025 – May 2026',
    role: 'Project Lead',
    org: 'SynergAI',
    desc: 'Led a two-person team across system architecture, ML pipeline, product interface and implementation.',
    tags: ['Project Leadership', 'ML', 'React'],
  },
  {
    date: '2024 – 2028',
    role: 'B.Tech Computer Science & Engineering',
    org: 'Bennett University',
    desc: 'CGPA: 8.44/10 · Last SGPA: 8.6/10. Coursework includes DSA, DBMS, OS, Computer Networks, Computer Architecture and Machine Learning.',
    tags: ['Education', 'CGPA 8.44'],
  },
  {
    date: '2026',
    role: 'PR & Outreach Lead',
    org: 'Fullstack Club · Bennett University',
    desc: 'Led public relations and outreach initiatives for the university Fullstack Club.',
    tags: ['Outreach', 'Communication', 'Leadership'],
  },
];;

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
