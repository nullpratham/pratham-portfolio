'use client';
import { useCallback } from 'react';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';
import type { Engine } from 'tsparticles-engine';

export default function StarParticles() {
  const init = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={init}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
      options={{
        background: { color: { value: 'transparent' } },
        fpsLimit: 60,
        particles: {
          number: { value: 80, density: { enable: true, area: 1200 } },
          color: {
            value: ['#ffffff', '#FF5C35', '#4A90FF', '#A855F7'],
          },
          shape: { type: 'circle' },
          opacity: {
            value: { min: 0.03, max: 0.25 },
            animation: {
              enable: true,
              speed: 0.5,
              minimumValue: 0.03,
              sync: false,
            },
          },
          size: {
            value: { min: 0.5, max: 2 },
          },
          move: {
            enable: true,
            speed: 0.2,
            direction: 'none',
            random: true,
            straight: false,
            outModes: { default: 'out' },
          },
          links: {
            enable: true,
            distance: 150,
            color: 'rgba(255,255,255,0.04)',
            opacity: 0.04,
            width: 1,
          },
        },
        detectRetina: true,
      }}
    />
  );
}
