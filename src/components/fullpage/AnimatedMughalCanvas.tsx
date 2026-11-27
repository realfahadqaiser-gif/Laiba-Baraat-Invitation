import React, { useMemo } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Custom SVG Hanging Mughal Palace Lantern (Fanoos) with swaying motion & warm flickering glow
 */
export const HangingMughalLantern: React.FC<{
  className?: string;
  chainLength?: number;
  delay?: number;
  swayDegrees?: number;
}> = ({ className = '', chainLength = 68, delay = 0, swayDegrees = 2.6 }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      style={{ transformOrigin: 'top center' }}
      animate={
        shouldReduceMotion
          ? undefined
          : { rotate: [-swayDegrees, swayDegrees, -swayDegrees] }
      }
      transition={{
        duration: 6.4,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={`pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox={`0 0 72 ${chainLength + 108}`}
        className="w-12 sm:w-16 md:w-[4.5rem] h-auto overflow-visible"
        fill="none"
      >
        {/* Hanging chain */}
        <line
          x1="36"
          y1="0"
          x2="36"
          y2={chainLength}
          stroke="#B08D57"
          strokeWidth="1.15"
          strokeDasharray="3 2"
        />
        <circle cx="36" cy={chainLength} r="2.8" fill="#B08D57" />

        {/* Warm flickering candle aura */}
        <motion.circle
          cx="36"
          cy={chainLength + 46}
          r="28"
          fill="url(#lanternGlow)"
          animate={
            shouldReduceMotion
              ? { opacity: 0.55 }
              : { opacity: [0.38, 0.78, 0.45, 0.82, 0.38], scale: [0.92, 1.08, 0.96, 1.1, 0.92] }
          }
          transition={{ duration: 4.2, delay, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Mughal Lantern Dome & Filigree Body */}
        <g transform={`translate(0, ${chainLength})`}>
          {/* Fluted top dome */}
          <path
            d="M36 4 C42 12, 50 16, 52 24 H20 C22 16, 30 12, 36 4 Z"
            stroke="#9E7B42"
            strokeWidth="1.15"
            fill="#E6D2A8"
            fillOpacity="0.45"
          />
          {/* Scalloped lantern chamber */}
          <path
            d="M20 24 H52 L56 44 L50 68 H22 L16 44 Z"
            stroke="#9E7B42"
            strokeWidth="1.2"
            fill="#FFF7E2"
            fillOpacity="0.52"
          />
          {/* Inner Mughal arch lattice */}
          <path
            d="M26 66 V42 C26 34, 32 30, 36 27 C40 30, 46 34, 46 42 V66"
            stroke="#B08D57"
            strokeWidth="0.9"
            strokeOpacity="0.75"
          />
          {/* Soft warm flame inside */}
          <path
            d="M36 39 C39 44, 39 49, 36 52 C33 49, 33 44, 36 39 Z"
            fill="#E2A84B"
            fillOpacity="0.85"
          />
          {/* Base finial & tassel */}
          <path
            d="M22 68 C26 75, 46 75, 50 68 Z"
            stroke="#9E7B42"
            strokeWidth="1.1"
            fill="#D4BC8B"
            fillOpacity="0.55"
          />
          <line x1="36" y1="74" x2="36" y2="94" stroke="#B08D57" strokeWidth="1.05" />
          <circle cx="36" cy="82" r="2.2" fill="#C89598" />
          <path d="M36 85 L33 96 M36 85 L39 96" stroke="#B08D57" strokeWidth="0.85" />
        </g>

        <defs>
          <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F5D58E" stopOpacity="0.75" />
            <stop offset="55%" stopColor="#E6C27A" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FAF6F0" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
  );
};

/**
 * Slowly Rotating Sacred Mughal Geometric Jali Mandala Rosette
 */
export const RotatingMughalMandala: React.FC<{
  className?: string;
  duration?: number;
  reverse?: boolean;
}> = ({ className = '', duration = 110, reverse = false }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      animate={shouldReduceMotion ? undefined : { rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
      className={`pointer-events-none select-none ${className}`}
    >
      <svg viewBox="0 0 400 400" className="w-full h-full" fill="none">
        <circle cx="200" cy="200" r="188" stroke="#B08D57" strokeWidth="0.7" strokeDasharray="4 4" />
        <circle cx="200" cy="200" r="162" stroke="#B08D57" strokeWidth="0.85" />
        <circle cx="200" cy="200" r="118" stroke="#C89598" strokeWidth="0.75" />
        <circle cx="200" cy="200" r="72" stroke="#B08D57" strokeWidth="0.85" />
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 30} 200 200)`}>
            <path
              d="M200 18 C218 54, 218 92, 200 128 C182 92, 182 54, 200 18 Z"
              stroke="#B08D57"
              strokeWidth="0.8"
              fill="#D4BC8B"
              fillOpacity="0.06"
            />
            <path
              d="M200 82 C212 110, 212 138, 200 164 C188 138, 188 110, 200 82 Z"
              stroke="#C89598"
              strokeWidth="0.7"
            />
            <circle cx="200" cy="34" r="2.2" fill="#B08D57" />
          </g>
        ))}
      </svg>
    </motion.div>
  );
};

/**
 * Full-Website Living Animated Mughal Background Canvas:
 * - Breathing warm champagne, rose, and ivory ambient light pools
 * - Drifting blush rose petals, golden marigold petals, and sparkling champagne motes
 * - Scroll-parallax Mughal botanical boughs & lotus stems along left and right edges
 * - Swaying palace lanterns & subtle floral garlands at top corners
 */
export const AnimatedMughalCanvas: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const leftVineY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, -160]);
  const rightVineY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 140]);
  const midGlowY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-40, 120]);

  const floatingElements = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const kind: 'rosePetal' | 'marigoldPetal' | 'goldStar' =
          i % 3 === 0 ? 'rosePetal' : i % 3 === 1 ? 'goldStar' : 'marigoldPetal';
        return {
          id: i,
          kind,
          left: `${(i * 17 + 4) % 94 + 2}%`,
          size: kind === 'goldStar' ? 6 + (i % 3) * 2 : 13 + (i % 4) * 3,
          duration: 15 + (i % 6) * 3.2,
          delay: (i % 9) * 1.4,
          driftX: (i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 12),
        };
      }),
    []
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Layer 1: Breathing Warm Palace Light Orbs */}
      <motion.div
        style={{ y: midGlowY }}
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.12, 1], opacity: [0.42, 0.65, 0.42] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[90vw] max-w-5xl h-[520px] rounded-full bg-gradient-to-b from-[#E8D2A4]/45 via-[#E5C6C8]/22 to-transparent blur-3xl"
      />
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [-25, 25, -25], y: [0, -30, 0], opacity: [0.22, 0.42, 0.22] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[38vh] -left-24 w-[420px] h-[420px] rounded-full bg-[#E5C6C8]/30 blur-3xl"
      />
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [25, -25, 25], y: [0, 30, 0], opacity: [0.24, 0.45, 0.24] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[10vh] -right-24 w-[460px] h-[460px] rounded-full bg-[#DFC592]/30 blur-3xl"
      />

      {/* Layer 2: Swaying Corner Mughal Lanterns & Beaded Jasmine Strings */}
      <div className="absolute top-0 left-3 sm:left-8 md:left-14 flex items-start gap-3 sm:gap-6 opacity-80">
        <HangingMughalLantern chainLength={44} delay={0} swayDegrees={2.5} />
        <HangingMughalLantern
          chainLength={86}
          delay={1.2}
          swayDegrees={2}
          className="hidden sm:block scale-90 opacity-85"
        />
      </div>

      <div className="absolute top-0 right-3 sm:right-8 md:right-14 flex items-start gap-3 sm:gap-6 opacity-80">
        <HangingMughalLantern
          chainLength={82}
          delay={0.8}
          swayDegrees={2.1}
          className="hidden sm:block scale-90 opacity-85"
        />
        <HangingMughalLantern chainLength={48} delay={1.8} swayDegrees={2.6} />
      </div>

      {/* Layer 3: Multi-Depth Scroll Parallax Botanical Boughs along Outer Margins */}
      <motion.div
        style={{ y: leftVineY }}
        className="absolute top-[22vh] -left-14 sm:-left-8 w-44 sm:w-60 opacity-[0.22] sm:opacity-[0.28]"
      >
        <svg viewBox="0 0 220 520" fill="none" className="w-full h-auto">
          <path
            d="M12 500 C54 410, 48 290, 32 180 C20 95, 58 45, 108 14"
            stroke="#B08D57"
            strokeWidth="1.2"
          />
          <path
            d="M42 370 C82 352, 110 318, 116 280 C78 288, 52 318, 42 370 Z"
            stroke="#B08D57"
            strokeWidth="1"
            fill="#9AAB94"
            fillOpacity="0.32"
          />
          <path
            d="M34 255 C76 232, 104 198, 106 160 C68 170, 44 205, 34 255 Z"
            stroke="#C89598"
            strokeWidth="1"
            fill="#C89598"
            fillOpacity="0.28"
          />
          <path
            d="M55 142 C92 118, 118 90, 124 54 C90 64, 66 96, 55 142 Z"
            stroke="#B08D57"
            strokeWidth="1"
            fill="#E6D2A8"
            fillOpacity="0.35"
          />
          <path
            d="M108 14 C126 30, 128 52, 108 66 C88 52, 90 30, 108 14 Z"
            stroke="#C89598"
            strokeWidth="1.05"
            fill="#E5C6C8"
            fillOpacity="0.45"
          />
        </svg>
      </motion.div>

      <motion.div
        style={{ y: rightVineY }}
        className="absolute top-[46vh] -right-14 sm:-right-8 w-44 sm:w-60 -scale-x-100 opacity-[0.22] sm:opacity-[0.28]"
      >
        <svg viewBox="0 0 220 520" fill="none" className="w-full h-auto">
          <path
            d="M12 500 C54 410, 48 290, 32 180 C20 95, 58 45, 108 14"
            stroke="#B08D57"
            strokeWidth="1.2"
          />
          <path
            d="M42 370 C82 352, 110 318, 116 280 C78 288, 52 318, 42 370 Z"
            stroke="#B08D57"
            strokeWidth="1"
            fill="#9AAB94"
            fillOpacity="0.32"
          />
          <path
            d="M34 255 C76 232, 104 198, 106 160 C68 170, 44 205, 34 255 Z"
            stroke="#C89598"
            strokeWidth="1"
            fill="#C89598"
            fillOpacity="0.28"
          />
          <path
            d="M108 14 C126 30, 128 52, 108 66 C88 52, 90 30, 108 14 Z"
            stroke="#C89598"
            strokeWidth="1.05"
            fill="#E5C6C8"
            fillOpacity="0.45"
          />
        </svg>
      </motion.div>

      {/* Layer 4: Cascading Blush Rose Petals, Marigold Blossoms & Golden Shimmer Motes */}
      {!shouldReduceMotion &&
        floatingElements.map((item) => (
          <motion.div
            key={item.id}
            style={{
              left: item.left,
              top: '-5%',
              width: item.size,
              height: item.size,
            }}
            animate={{
              y: ['0vh', '110vh'],
              x: [0, item.driftX, -item.driftX * 0.6, item.driftX * 0.4],
              rotate: item.kind === 'goldStar' ? [0, 180, 360] : [0, 140, 290, 420],
              opacity: [0, 0.72, 0.68, 0],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute"
          >
            {item.kind === 'rosePetal' ? (
              <svg viewBox="0 0 24 24" className="w-full h-full">
                <path
                  d="M12 2 C18 6, 21 13, 15 20 C11 22, 6 19, 5 13 C4 7, 8 4, 12 2 Z"
                  fill="#D69FA3"
                  fillOpacity="0.52"
                  stroke="#B87E82"
                  strokeWidth="0.6"
                />
              </svg>
            ) : item.kind === 'marigoldPetal' ? (
              <svg viewBox="0 0 24 24" className="w-full h-full">
                <path
                  d="M12 3 C16 5, 19 11, 14 19 C10 21, 6 17, 6 11 C6 6, 9 4, 12 3 Z"
                  fill="#DFB668"
                  fillOpacity="0.48"
                  stroke="#B88E44"
                  strokeWidth="0.6"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" className="w-full h-full">
                <path
                  d="M10 1 L12.2 7.8 L19 10 L12.2 12.2 L10 19 L7.8 12.2 L1 10 L7.8 7.8 Z"
                  fill="#D8B36A"
                  fillOpacity="0.72"
                />
              </svg>
            )}
          </motion.div>
        ))}
    </div>
  );
};
