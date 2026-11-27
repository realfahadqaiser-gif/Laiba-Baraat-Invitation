import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export const AnimatedDivider: React.FC<{
  variant?: 'gold' | 'rose' | 'sage';
  className?: string;
}> = ({ variant = 'gold', className = '' }) => {
  const shouldReduceMotion = useReducedMotion();

  const strokeColor =
    variant === 'rose'
      ? '#B47E82'
      : variant === 'sage'
        ? '#798C72'
        : '#B08D57';

  return (
    <div
      className={`flex items-center justify-center py-3 select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 360 36"
        className="w-60 sm:w-72 md:w-80 h-auto overflow-visible"
        fill="none"
      >
        {/* Left tapering hairline */}
        <motion.path
          d="M14 18 H138"
          stroke={strokeColor}
          strokeWidth="0.95"
          strokeLinecap="round"
          strokeOpacity="0.65"
          style={{ transformOrigin: '138px 18px' }}
          initial={shouldReduceMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Right tapering hairline */}
        <motion.path
          d="M346 18 H222"
          stroke={strokeColor}
          strokeWidth="0.95"
          strokeLinecap="round"
          strokeOpacity="0.65"
          style={{ transformOrigin: '222px 18px' }}
          initial={shouldReduceMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Left lotus petal */}
        <motion.path
          d="M144 18 C151 11, 159 11, 166 18 C159 25, 151 25, 144 18 Z"
          stroke={strokeColor}
          strokeWidth="0.95"
          fill={strokeColor}
          fillOpacity="0.14"
          initial={shouldReduceMotion ? { scale: 1 } : { scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.65, delay: 0.18, ease: 'easeOut' }}
        />
        {/* Right lotus petal */}
        <motion.path
          d="M216 18 C209 11, 201 11, 194 18 C201 25, 209 25, 216 18 Z"
          stroke={strokeColor}
          strokeWidth="0.95"
          fill={strokeColor}
          fillOpacity="0.14"
          initial={shouldReduceMotion ? { scale: 1 } : { scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.65, delay: 0.18, ease: 'easeOut' }}
        />
        {/* Center Mughal diamond */}
        <motion.path
          d="M180 7 L190 18 L180 29 L170 18 Z"
          stroke={strokeColor}
          strokeWidth="1.1"
          fill={strokeColor}
          fillOpacity="0.2"
          initial={shouldReduceMotion ? { scale: 1 } : { scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.7, delay: 0.28, ease: 'easeOut' }}
        />
        <circle cx="180" cy="18" r="2.2" fill={strokeColor} />
        <circle cx="136" cy="18" r="1.5" fill={strokeColor} fillOpacity="0.7" />
        <circle cx="224" cy="18" r="1.5" fill={strokeColor} fillOpacity="0.7" />
      </svg>
    </div>
  );
};

export const CornerFiligree: React.FC<{
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  color?: string;
  className?: string;
}> = ({ position, color = '#B08D57', className = '' }) => {
  const rotation =
    position === 'top-left'
      ? 'rotate-0'
      : position === 'top-right'
        ? 'rotate-90'
        : position === 'bottom-right'
          ? 'rotate-180'
          : '-rotate-90';

  const posClasses =
    position === 'top-left'
      ? 'top-2.5 left-2.5'
      : position === 'top-right'
        ? 'top-2.5 right-2.5'
        : position === 'bottom-right'
          ? 'bottom-2.5 right-2.5'
          : 'bottom-2.5 left-2.5';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute w-11 h-11 sm:w-14 sm:h-14 ${posClasses} ${rotation} ${className}`}
    >
      <path
        d="M4 52 V12 C4 7.5 7.5 4 12 4 H52"
        stroke={color}
        strokeWidth="1.05"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      <path
        d="M9 40 V15 C9 11.5 11.5 9 15 9 H40"
        stroke={color}
        strokeWidth="0.75"
        strokeOpacity="0.42"
        strokeLinecap="round"
      />
      {/* Delicate Mughal botanical leaf flourish */}
      <path
        d="M8 8 C16 8, 22 14, 22 22 C14 22, 8 16, 8 8 Z"
        stroke={color}
        strokeWidth="0.9"
        fill={color}
        fillOpacity="0.14"
      />
      <path
        d="M15 9 C21 4, 28 6, 30 11 C25 13, 19 12, 15 9 Z"
        stroke={color}
        strokeWidth="0.75"
        fill={color}
        fillOpacity="0.1"
      />
      <path
        d="M9 15 C4 21, 6 28, 11 30 C13 25, 12 19, 9 15 Z"
        stroke={color}
        strokeWidth="0.75"
        fill={color}
        fillOpacity="0.1"
      />
      <circle cx="24.5" cy="24.5" r="1.6" fill={color} fillOpacity="0.6" />
    </svg>
  );
};

export const BotanicalSprig: React.FC<{
  flip?: boolean;
  color?: string;
  className?: string;
}> = ({ flip = false, color = '#B08D57', className = '' }) => (
  <svg
    viewBox="0 0 120 48"
    fill="none"
    aria-hidden="true"
    className={`select-none pointer-events-none ${flip ? '-scale-x-100' : ''} ${className}`}
  >
    <path
      d="M8 38 C34 34, 68 22, 110 10"
      stroke={color}
      strokeWidth="0.95"
      strokeOpacity="0.65"
      strokeLinecap="round"
    />
    <path
      d="M32 32 C28 22, 34 15, 44 16 C42 25, 37 30, 32 32 Z"
      stroke={color}
      strokeWidth="0.85"
      fill="#9AAB94"
      fillOpacity="0.2"
    />
    <path
      d="M58 25 C55 15, 62 9, 72 11 C69 19, 64 23, 58 25 Z"
      stroke={color}
      strokeWidth="0.85"
      fill="#C89598"
      fillOpacity="0.2"
    />
    <path
      d="M84 17 C82 9, 88 5, 96 7 C93 13, 89 16, 84 17 Z"
      stroke={color}
      strokeWidth="0.85"
      fill="#9AAB94"
      fillOpacity="0.2"
    />
    <path
      d="M46 29 C54 34, 62 33, 67 27 C59 25, 52 26, 46 29 Z"
      stroke={color}
      strokeWidth="0.8"
      fill={color}
      fillOpacity="0.14"
    />
    <path
      d="M74 20 C81 25, 89 24, 94 18 C86 16, 79 17, 74 20 Z"
      stroke={color}
      strokeWidth="0.8"
      fill="#C89598"
      fillOpacity="0.16"
    />
    <circle cx="112" cy="9.5" r="2.2" fill="#C89598" fillOpacity="0.55" />
  </svg>
);

/**
 * Gentle scroll-linked parallax Mughal lotus & arch watermark for background atmosphere
 */
export const ParallaxWatermark: React.FC<{
  side: 'left' | 'right';
  topOffsetClass: string;
  speed?: number;
}> = ({ side, topOffsetClass, speed = 70 }) => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, side === 'left' ? -speed : speed]
  );

  return (
    <motion.div
      style={{ y }}
      aria-hidden="true"
      className={`pointer-events-none fixed ${topOffsetClass} ${
        side === 'left' ? '-left-20 sm:-left-14' : '-right-20 sm:-right-14 -scale-x-100'
      } z-0 opacity-[0.13] sm:opacity-[0.17]`}
    >
      <svg viewBox="0 0 220 380" className="w-48 sm:w-64 h-auto" fill="none">
        <path
          d="M15 360 C45 290, 50 200, 35 120 C25 65, 55 30, 95 15"
          stroke="#B08D57"
          strokeWidth="1.1"
        />
        <path
          d="M42 260 C78 245, 102 215, 108 182 C75 188, 52 215, 42 260 Z"
          stroke="#B08D57"
          strokeWidth="0.95"
          fill="#9AAB94"
          fillOpacity="0.25"
        />
        <path
          d="M38 190 C74 170, 96 140, 98 106 C66 116, 46 145, 38 190 Z"
          stroke="#C89598"
          strokeWidth="0.95"
          fill="#C89598"
          fillOpacity="0.25"
        />
        <path
          d="M52 118 C82 98, 108 74, 114 44 C84 52, 62 80, 52 118 Z"
          stroke="#B08D57"
          strokeWidth="0.95"
          fill="#D4BC8B"
          fillOpacity="0.25"
        />
        {/* Delicate lotus bloom */}
        <path
          d="M95 15 C110 28, 112 46, 95 58 C78 46, 80 28, 95 15 Z"
          stroke="#C89598"
          strokeWidth="1"
          fill="#E5C6C8"
          fillOpacity="0.35"
        />
        <path
          d="M95 58 C116 48, 128 32, 124 16 C106 20, 98 38, 95 58 Z"
          stroke="#B08D57"
          strokeWidth="0.85"
        />
      </svg>
    </motion.div>
  );
};
