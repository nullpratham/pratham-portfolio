'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { List, X } from '@phosphor-icons/react';
import styles from './Nav.module.css';

const NAV_LINKS = [
  { href: '#about',      label: 'About' },
  { href: '#projects',   label: 'Work' },
  { href: '#skills',     label: 'Skills' },
  { href: '#experience', label: 'Experience' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
        aria-label="Main navigation"
      >
        <a href="#hero" className={styles.logo} aria-label="Pratham Raj – home">
          PR<span className={styles.dot}>.</span>
        </a>

        <ul className={styles.links} role="list">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <button
                className={styles.navLink}
                onClick={() => scrollTo(l.href)}
                data-cursor-hover
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <a
          href="mailto:prathamraj5000@gmail.com"
          className={styles.cta}
          data-cursor-hover
        >
          Let's talk
          <span className={styles.ctaArrow} aria-hidden="true">↗</span>
        </a>

        <button
          className={styles.hamburger}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          data-cursor-hover
        >
          {open ? <X size={22} weight="light" /> : <List size={22} weight="light" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div className={`${styles.drawer} ${open ? styles.drawerOpen : ''}`} aria-hidden={!open}>
        <ul role="list">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <button className={styles.drawerLink} onClick={() => scrollTo(l.href)}>
                {l.label}
              </button>
            </li>
          ))}
          <li>
            <a
              href="mailto:prathamraj5000@gmail.com"
              className={styles.drawerCta}
              onClick={() => setOpen(false)}
            >
              Let's talk ↗
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
