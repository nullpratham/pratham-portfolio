'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Skills.module.css';

gsap.registerPlugin(ScrollTrigger);

// Radar chart data
const RADAR_SKILLS = [
  { label: 'Frontend', value: 86 },
  { label: 'Backend', value: 72 },
  { label: 'CS Core', value: 78 },
  { label: 'Data', value: 68 },
  { label: 'AI/ML', value: 76 },
];

// Detailed skill rows
const SKILL_ROWS = [
  {
    category: 'Languages',
    color: 'var(--accent)',
    skills: ['Python', 'C++', 'SQL', 'JavaScript', 'TypeScript', 'Swift'],
  },
  {
    category: 'Frontend',
    color: 'var(--neon-blue)',
    skills: ['React', 'Next.js', 'HTML/CSS', 'TypeScript', 'GSAP', 'Lenis'],
  },
  {
    category: 'Backend & DB',
    color: 'var(--neon-violet)',
    skills: ['Node.js', 'Express', 'FastAPI', 'REST APIs', 'PostgreSQL', 'MongoDB', 'Firebase'],
  },
  {
    category: 'Tools',
    color: 'var(--neon-green)',
    skills: ['Git', 'GitHub', 'Docker', 'Linux', 'Vercel', 'PyTorch', 'pytest'],
  },
];

// Progress bar skills
const BAR_SKILLS = [
  { name: 'React / Next.js', pct: 86 },
  { name: 'Python', pct: 82 },
  { name: 'ML / Data Science', pct: 74 },
  { name: 'SQL', pct: 76 },
  { name: 'Backend / APIs', pct: 72 },
];

// Radar polygon math
function polarToCart(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function buildPolygon(
  cx: number,
  cy: number,
  maxR: number,
  values: number[]
) {
  return values
    .map((v, i) => {
      const angle = (360 / values.length) * i;
      const r = (v / 100) * maxR;
      const { x, y } = polarToCart(cx, cy, r, angle);
      return `${x},${y}`;
    })
    .join(' ');
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const radarRef = useRef<SVGPolygonElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  const CX = 130, CY = 130, MAX_R = 110;
  const gridLevels = [20, 40, 60, 80, 100];
  const n = RADAR_SKILLS.length;
  const dataPoints = RADAR_SKILLS.map((s) => s.value);
  const fullPoly = buildPolygon(CX, CY, MAX_R, dataPoints);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate radar polygon
      if (radarRef.current) {
        const totalLen = radarRef.current.getTotalLength?.() ?? 500;
        gsap.set(radarRef.current, {
          strokeDasharray: totalLen,
          strokeDashoffset: totalLen,
          fillOpacity: 0,
        });
        gsap.to(radarRef.current, {
          strokeDashoffset: 0,
          fillOpacity: 0.2,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        });
      }

      // Animate progress bars
      if (barsRef.current) {
        gsap.fromTo(
          barsRef.current.querySelectorAll('.' + styles.barFill),
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.2,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: barsRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      // Section title
      gsap.fromTo(
        '.' + styles.head,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className={styles.skills}>
      <div className="section-wrapper">
        <div className={styles.head}>
          <h2 className={styles.title}>
            Skills &<br />
            <em>Stack</em>
          </h2>
          <p className={styles.subtitle}>Technical toolkit</p>
        </div>

        <div className={styles.body}>
          {/* Left — radar + bars */}
          <div className={styles.left}>
            {/* SVG Radar */}
            <div className={styles.radarWrap}>
              <svg viewBox="0 0 260 260" className={styles.radarSvg} aria-label="Skill radar chart">
                {/* Grid rings */}
                {gridLevels.map((lvl) =>
                  RADAR_SKILLS.map((_, i) => {
                    const next = (i + 1) % n;
                    const pa = polarToCart(CX, CY, (lvl / 100) * MAX_R, (360 / n) * i);
                    const pb = polarToCart(CX, CY, (lvl / 100) * MAX_R, (360 / n) * next);
                    return (
                      <line
                        key={`${lvl}-${i}`}
                        x1={pa.x}
                        y1={pa.y}
                        x2={pb.x}
                        y2={pb.y}
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth="1"
                      />
                    );
                  })
                )}

                {/* Axis lines */}
                {RADAR_SKILLS.map((s, i) => {
                  const pt = polarToCart(CX, CY, MAX_R, (360 / n) * i);
                  const label = polarToCart(CX, CY, MAX_R + 22, (360 / n) * i);
                  return (
                    <g key={s.label}>
                      <line
                        x1={CX}
                        y1={CY}
                        x2={pt.x}
                        y2={pt.y}
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="1"
                      />
                      <text
                        x={label.x}
                        y={label.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill="var(--muted)"
                        fontSize="9"
                        fontFamily="var(--font-mono)"
                        letterSpacing="0.05em"
                      >
                        {s.label.toUpperCase()}
                      </text>
                    </g>
                  );
                })}

                {/* Data polygon */}
                <polygon
                  ref={radarRef}
                  points={fullPoly}
                  fill="var(--accent)"
                  fillOpacity="0.15"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />

                {/* Data points */}
                {RADAR_SKILLS.map((s, i) => {
                  const angle = (360 / n) * i;
                  const r = (s.value / 100) * MAX_R;
                  const { x, y } = polarToCart(CX, CY, r, angle);
                  return (
                    <circle
                      key={s.label}
                      cx={x}
                      cy={y}
                      r="4"
                      fill="var(--accent)"
                      stroke="var(--bg)"
                      strokeWidth="2"
                    />
                  );
                })}
              </svg>
            </div>

            {/* Progress bars */}
            <div ref={barsRef} className={styles.bars}>
              {BAR_SKILLS.map((s) => (
                <div key={s.name} className={styles.barRow}>
                  <div className={styles.barMeta}>
                    <span className={styles.barName}>{s.name}</span>
                    <span className={styles.barPct}>{s.pct}%</span>
                  </div>
                  <div className={styles.barTrack}>
                    <div
                      className={styles.barFill}
                      style={{
                        width: `${s.pct}%`,
                        transformOrigin: 'left center',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — skill tags grid */}
          <div className={styles.right}>
            {SKILL_ROWS.map((row) => (
              <div key={row.category} className={styles.skillRow}>
                <div className={styles.rowLabel} style={{ '--cat-color': row.color } as React.CSSProperties}>
                  <span className={styles.rowDot} style={{ background: row.color }} />
                  {row.category}
                </div>
                <div className={styles.tagRow}>
                  {row.skills.map((sk) => (
                    <span key={sk} className={styles.skillTag} data-cursor-hover>
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
