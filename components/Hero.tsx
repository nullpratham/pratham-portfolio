'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ArrowUpRight, GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import styles from './Hero.module.css';

const STATS = [
  { num: '4+', label: 'Projects Built' },
  { num: '8.0', label: 'CGPA' },
  { num: '1yr', label: 'PR & Outreach' },
];

export default function Hero() {
  const badgeRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const tagRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const meshRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(badgeRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, delay: 0.1 }
    )
    .fromTo(nameRef.current,
      { opacity: 0, y: 40, clipPath: 'inset(100% 0 0 0)' },
      { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)', duration: 0.9 },
      '-=0.3'
    )
    .fromTo(tagRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.7 },
      '-=0.4'
    )
    .fromTo(actionsRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 },
      '-=0.35'
    )
    .fromTo(statsRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.6 },
      '-=0.3'
    )
    .fromTo(photoRef.current,
      { opacity: 0, x: 40, scale: 0.95 },
      { opacity: 1, x: 0, scale: 1, duration: 1 },
      0.2
    );

    // Floating orb animation
    if (orbRef.current) {
      gsap.to(orbRef.current, {
        x: -30,
        y: 30,
        duration: 12,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    }

    // Mesh gradient shift
    if (meshRef.current) {
      gsap.to(meshRef.current, {
        backgroundPosition: '100% 100%',
        duration: 18,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    }
  }, []);

  return (
    <section id="hero" className={styles.hero}>
      {/* Background mesh */}
      <div ref={meshRef} className={styles.mesh} aria-hidden="true" />
      <div ref={orbRef} className={styles.orb} aria-hidden="true" />
      <div className={styles.orbBlue} aria-hidden="true" />

      <div className={`${styles.grid} section-wrapper`}>
        {/* Left – text content */}
        <div className={styles.content}>
          <div ref={badgeRef} className={styles.badge}>
            <span className={styles.badgeDot} aria-hidden="true" />
            <span className="mono">B.Tech CSE · Bennett University · 2026</span>
          </div>

          <h1 ref={nameRef} className={styles.name}>
            Pratham<br />
            <span className={styles.nameAccent}>Raj.</span>
          </h1>

          <p ref={tagRef} className={styles.tagline}>
            Builder. <strong>Vibe Coder.</strong> I make things that feel{' '}
            <em>seamless</em> — clean UIs, real projects, and software that
            actually helps people.
          </p>

          <div ref={actionsRef} className={styles.actions}>
            <a
              href="https://github.com/nullpratham"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimary}
              data-cursor-hover
              aria-label="View GitHub profile"
            >
              <GithubLogo size={18} weight="fill" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/pratham-raj-900a49321/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnGhost}
              data-cursor-hover
              aria-label="View LinkedIn profile"
            >
              <LinkedinLogo size={18} weight="fill" />
              LinkedIn
            </a>
          </div>

          <div ref={statsRef} className={styles.stats}>
            {STATS.map((s) => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right – photo */}
        <div ref={photoRef} className={styles.photoWrap}>
          <div className={styles.photoFrame}>
            <div className={styles.photoGlowRing} aria-hidden="true" />
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/pratham.jpg`}
              alt="Pratham Raj — Builder & Vibe Coder"
              width={420}
              height={560}
              priority
              className={styles.photo}
            />
            <div className={styles.photoOverlay} aria-hidden="true" />
            <div className={styles.photoTag}>
              <span className={styles.photoTagDot} aria-hidden="true" />
              <div>
                <strong>Pratham Raj</strong>
                <span className="mono" style={{ fontSize: 10 }}>Available for work</span>
              </div>
            </div>
          </div>

          {/* Floating accent cards */}
          <div className={styles.floatCard1} aria-hidden="true">
            <span className={styles.floatCardLabel}>Stack</span>
            <span className={styles.floatCardValue}>React · Next.js · Python</span>
          </div>
          <div className={styles.floatCard2} aria-hidden="true">
            <span className={styles.floatCardIcon}>✦</span>
            <span className={styles.floatCardValue}>Open to Opportunities</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollHint} aria-hidden="true">
        <div className={styles.scrollLine} />
        <span className="mono" style={{ fontSize: 10 }}>Scroll</span>
      </div>
    </section>
  );
}
