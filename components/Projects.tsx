'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, GithubLogo } from '@phosphor-icons/react';
import styles from './Projects.module.css';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    num: '01',
    name: 'SynergAI',
    subtitle: 'AI-Driven Team Orchestration Platform',
    desc: 'A next-gen team formation ecosystem that replaces similarity bias with intelligent complementarity matching. Engineered a custom MLP neural network trained on 150,000+ synthetic configurations to calculate real-time compatibility scores across skill dimensions — built for hackathons and professional workflows.',
    stack: ['Python', 'React.js', 'MLP Neural Net', 'Machine Learning'],
    github: 'https://github.com/nullpratham',
    featured: true,
    accent: 'var(--accent)',
  },
  {
    num: '02',
    name: 'MiddleTap',
    subtitle: 'macOS Utility · Apple Silicon',
    desc: 'Built because I needed it. A native macOS utility that registers a three-finger tap as a middle-click — seamless gesture control for MacBook users. Also extended the M1/M2 notch area as a dynamic info surface (NOTCHm1).',
    stack: ['Swift', 'Objective-C', 'macOS', 'Xcode'],
    github: 'https://github.com/nullpratham',
    featured: false,
    accent: 'var(--neon-blue)',
  },
  {
    num: '03',
    name: 'Depression Detection',
    subtitle: 'Federated BERT · Research Paper',
    desc: 'A privacy-first NLP system for mental health — BERT fine-tuning runs locally on distributed clients, only aggregated weights sync centrally. Raw user text never leaves the device. Viable for real-world healthcare and research contexts.',
    stack: ['Python', 'BERT', 'Federated Learning', 'NLP'],
    github: 'https://github.com/nullpratham',
    featured: false,
    accent: 'var(--neon-violet)',
  },
  {
    num: '04',
    name: 'Notch M1',
    subtitle: 'macOS · Personal Project · In Progress',
    desc: 'A custom notch utility for my M1 MacBook Air — built simply because I wanted one. If something bugs me, I just build it instead of waiting around. Currently a work in progress.',
    stack: ['Swift', 'macOS', 'Xcode'],
    github: 'https://github.com/nullpratham',
    featured: false,
    accent: 'var(--neon-green)',
  },
];

export default function Projects() {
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
        '.' + styles.card,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: '.' + styles.grid, start: 'top 80%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 3D tilt on mouse move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateZ(8px)`;
    el.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = '';
  };

  const featured = PROJECTS.find((p) => p.featured)!;
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" ref={sectionRef} className={styles.projects}>
      <div className="section-wrapper">
        <div className={styles.head}>
          <h2 className={styles.title}>
            Selected<br />
            <em>Work</em>
          </h2>
          <p className={styles.subtitle}>Things I've shipped</p>
        </div>

        <div className={styles.grid}>
          {/* Featured */}
          <div
            className={`${styles.card} ${styles.featured}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ '--card-accent': featured.accent } as React.CSSProperties}
            data-cursor-hover
          >
            <div className={styles.cardGlow} aria-hidden="true" />
            <div className={styles.featuredContent}>
              <div>
                <span className={styles.num}>{featured.num}</span>
                <h3 className={styles.name}>{featured.name}</h3>
                <span className={styles.sub}>{featured.subtitle}</span>
                <p className={styles.desc}>{featured.desc}</p>
                <div className={styles.stack}>
                  {featured.stack.map((t) => (
                    <span key={t} className={styles.stackTag}>{t}</span>
                  ))}
                </div>
              </div>
              <a
                href={featured.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
                aria-label={`View ${featured.name} on GitHub`}
              >
                <GithubLogo size={16} weight="fill" />
                View on GitHub
                <ArrowUpRight size={16} weight="bold" />
              </a>
            </div>
            <div className={styles.featuredVisual} aria-hidden="true">
              <div className={styles.mockBrowser}>
                <div className={styles.mockBar}>
                  <span /><span /><span />
                </div>
                <div className={styles.mockScreen}>
                  <div className={styles.mockGlow} />
                  <div className={styles.mockLine} style={{ width: '70%' }} />
                  <div className={styles.mockLine} style={{ width: '50%' }} />
                  <div className={styles.mockLine} style={{ width: '85%' }} />
                  <div className={`${styles.mockLine} ${styles.mockLineAccent}`} style={{ width: '40%' }} />
                  <div className={styles.mockLine} style={{ width: '65%' }} />
                  <div className={styles.mockLine} style={{ width: '55%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Rest */}
          {rest.map((p) => (
            <div
              key={p.num}
              className={styles.card}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ '--card-accent': p.accent } as React.CSSProperties}
              data-cursor-hover
            >
              <div className={styles.cardGlow} aria-hidden="true" />
              <span className={styles.num}>{p.num}</span>
              <h3 className={styles.name}>{p.name}</h3>
              <span className={styles.sub}>{p.subtitle}</span>
              <p className={styles.desc}>{p.desc}</p>
              <div className={styles.stack}>
                {p.stack.map((t) => (
                  <span key={t} className={styles.stackTag}>{t}</span>
                ))}
              </div>
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
                aria-label={`View ${p.name} on GitHub`}
              >
                <GithubLogo size={14} weight="fill" />
                GitHub
                <ArrowUpRight size={14} weight="bold" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
