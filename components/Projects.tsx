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
    name: 'EpiAware',
    subtitle: 'Deep Ensemble Uncertainty · Research',
    desc: 'Studying whether deep-ensemble uncertainty can flag incorrect predictions, and how error detection and calibration change under distribution shift. Planned evaluations use ResNet-18 on CIFAR-10 with noise, blur and rotation corruptions.',
    stack: ['Python', 'PyTorch', 'ResNet-18', 'CIFAR-10', 'Uncertainty'],
    github: 'https://github.com/rhea3006/Epiaware',
    featured: true,
    accent: 'var(--accent)',
  },
  {
    num: '02',
    name: 'SynergAI',
    subtitle: 'AI-Driven Team Compatibility',
    desc: 'A team-formation engine that scores complementary skills rather than simple similarity. Trained a custom MLP on 150,000+ synthetic team configurations and built a React interface for compatibility scores.',
    stack: ['Python', 'MLP', 'Machine Learning', 'React'],
    github: 'https://github.com/nullpratham',
    featured: false,
    accent: 'var(--neon-blue)',
  },
  {
    num: '03',
    name: 'CCLNoida.in',
    subtitle: 'Paid Client Website · Summer 2026',
    desc: 'Independently delivered and deployed a website for a paying client. Handled the end-to-end build and launch; the website is live and currently used.',
    stack: ['React', 'Next.js', 'Node.js', 'GSAP', 'Lenis'],
    github: 'https://cclnoida.in',
    featured: false,
    accent: 'var(--neon-violet)',
  },
  {
    num: '04',
    name: 'DFA Studio',
    subtitle: 'Interactive Automata Simulator',
    desc: 'A C++-based tool for constructing and simulating deterministic finite automata, with transition handling and acceptance testing for input strings.',
    stack: ['C++', 'Automata', 'Simulation'],
    github: 'https://github.com/nullpratham/DFA-STUDIO',
    featured: false,
    accent: 'var(--neon-green)',
  },
  {
    num: '05',
    name: 'Federated BERT',
    subtitle: 'Privacy-Oriented NLP Research',
    desc: 'Explored depression-signal detection in text using federated learning: client-side BERT fine-tuning and aggregation of model updates instead of sharing raw text.',
    stack: ['Python', 'BERT', 'Federated Learning', 'NLP'],
    github: 'https://github.com/nullpratham',
    featured: false,
    accent: 'var(--accent)',
  },
  {
    num: '06',
    name: 'Guwahati Kisaan',
    subtitle: 'Wheat Yield Prediction · MLOps',
    desc: 'As Service Lead, built a FastAPI model-serving API with /predict and /health endpoints, Pydantic request validation, 6/6 pytest API checks and Docker packaging.',
    stack: ['Python', 'FastAPI', 'Pydantic', 'pytest', 'Docker'],
    github: 'https://github.com/Gurpreet054/mp223-wheat-yield-g152',
    featured: false,
    accent: 'var(--neon-blue)',
  },
  {
    num: '07',
    name: 'Verified Code Translator',
    subtitle: 'C++ to Python · Prompt Workbench',
    desc: 'Built a browser-based translation workbench with a separate advisory review stage for logic, complexity and edge cases; final correctness is validated through execution and human review.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Prompt Engineering'],
    github: 'https://github.com/nullpratham',
    featured: false,
    accent: 'var(--neon-violet)',
  },
  {
    num: '08',
    name: 'MiddleTap',
    subtitle: 'Native macOS Utility · Apple Silicon',
    desc: 'A Swift and Objective-C utility for mapping a three-finger trackpad tap to middle-click on macOS.',
    stack: ['Swift', 'Objective-C', 'macOS'],
    github: 'https://github.com/nullpratham',
    featured: false,
    accent: 'var(--neon-green)',
  },
];;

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
                View project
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
                View project
                <ArrowUpRight size={14} weight="bold" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
