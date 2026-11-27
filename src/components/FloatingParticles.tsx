import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Lightweight ambient golden dust & soft blush motes that drift gently in the background.
 * Automatically disabled when reduced-motion is preferred.
 */
export const AmbientGoldParticles: React.FC<{ count?: number }> = ({ count = 16 }) => {
  const shouldReduceMotion = useReducedMotion();

  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 7) % 94 + 3}%`,
        top: `${(i * 29 + 11) % 90 + 5}%`,
        size: i % 3 === 0 ? 4.5 : i % 2 === 0 ? 3.2 : 2.4,
        duration: 7 + (i % 5) * 1.8,
        delay: (i % 6) * 0.85,
        isRose: i % 4 === 0,
      })),
    [count]
  );

  if (shouldReduceMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
          }}
          className={`absolute rounded-full ${
            p.isRose
              ? 'bg-blush-rose/35 shadow-[0_0_8px_rgba(200,149,152,0.35)]'
              : 'bg-gold-foil/45 shadow-[0_0_10px_rgba(197,160,89,0.5)]'
          }`}
          animate={{
            y: [0, -24, 0],
            x: [0, p.id % 2 === 0 ? 9 : -9, 0],
            opacity: [0.16, 0.62, 0.16],
            scale: [0.85, 1.18, 0.85],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

/**
 * Delicate golden sparkle burst radiating from the wax seal when broken.
 */
export const SealSparkleBurst: React.FC<{ active: boolean }> = ({ active }) => {
  const shouldReduceMotion = useReducedMotion();

  const sparkles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => {
        const angle = (i / 24) * Math.PI * 2 + (i % 2 === 0 ? 0.12 : -0.08);
        const distance = 68 + (i % 5) * 34;
        return {
          id: i,
          tx: Math.cos(angle) * distance,
          ty: Math.sin(angle) * distance - 14,
          size: i % 3 === 0 ? 7 : 4.5,
          delay: (i % 4) * 0.06,
          duration: 1.15 + (i % 3) * 0.25,
          isStar: i % 3 === 0,
        };
      }),
    []
  );

  if (!active || shouldReduceMotion) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center overflow-visible"
      aria-hidden="true"
    >
      {sparkles.map((s) => (
        <motion.div
          key={s.id}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0.2 }}
          animate={{
            x: s.tx,
            y: s.ty,
            opacity: [0, 1, 0.85, 0],
            scale: [0.3, 1.25, 0.85, 0.1],
            rotate: s.isStar ? [0, 90] : 0,
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ width: s.size, height: s.size }}
          className={
            s.isStar
              ? 'bg-gradient-to-br from-[#FFF6D6] via-[#DFBE78] to-[#9E783A] rotate-45 shadow-[0_0_12px_rgba(230,194,120,0.9)]'
              : 'rounded-full bg-[#F5DEAA] shadow-[0_0_10px_rgba(212,188,139,0.95)]'
          }
        />
      ))}
    </div>
  );
};
