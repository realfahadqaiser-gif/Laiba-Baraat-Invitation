import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

// Baraat Evening: Thursday, 24th December 2026 at 08:00 PM Pakistan Standard Time (UTC+05:00)
const TARGET_TIMESTAMP = new Date('2026-12-24T20:00:00+05:00').getTime();

function calculateTimeLeft(): TimeLeft {
  const diff = TARGET_TIMESTAMP - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isComplete: false,
  };
}

const pad2 = (n: number): string => String(n).padStart(2, '0');

export const WeddingCountdown: React.FC<{
  variant?: 'fullpage' | 'card';
}> = ({ variant = 'fullpage' }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const update = () => setTimeLeft(calculateTimeLeft());
    update();
    const intervalId = window.setInterval(update, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const units = [
    { label: 'Days', value: pad2(timeLeft.days) },
    { label: 'Hours', value: pad2(timeLeft.hours) },
    { label: 'Minutes', value: pad2(timeLeft.minutes) },
    { label: 'Seconds', value: pad2(timeLeft.seconds) },
  ];

  if (variant === 'card') {
    return (
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Countdown to Wedding Celebration"
        className="mt-9 pt-7 border-t border-gold-champagne/45 max-w-lg mx-auto"
      >
        <p className="font-display text-[11px] sm:text-xs uppercase tracking-[0.26em] text-gold-deep">
          Counting Down To Forever
        </p>
        <p className="mt-1 font-serif italic text-base sm:text-lg text-espresso-muted">
          24th December 2026 &nbsp;·&nbsp; Karachi
        </p>

        {timeLeft.isComplete ? (
          <p className="mt-4 font-serif text-xl sm:text-2xl font-semibold text-gold-deep">
            Today We Celebrate Laiba &amp; Ibrahim!
          </p>
        ) : (
          <div
            role="timer"
            aria-live="off"
            className="mt-5 grid grid-cols-4 gap-2 sm:gap-3.5 rounded-xl bg-ivory-warm/75 border border-gold-antique/45 px-3 py-4 sm:px-5 sm:py-5 shadow-[inset_0_0_0_2px_rgba(251,248,243,0.85)]"
          >
            {units.map((unit, idx) => (
              <div
                key={unit.label}
                className={`relative flex flex-col items-center justify-center ${
                  idx < units.length - 1 ? 'border-r border-gold-champagne/45 pr-2 sm:pr-3.5' : ''
                }`}
              >
                <span className="font-display tabular-nums text-2xl sm:text-3xl md:text-[2.1rem] font-semibold tracking-[0.06em] text-gold-foil leading-none">
                  {unit.value}
                </span>
                <span className="mt-2 font-display text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-espresso-soft">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    );
  }

  // Open Full-Page Editorial Variant (Zero heavy boxed container)
  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Countdown to Wedding Celebration"
      className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-gold-champagne/50 max-w-3xl mx-auto text-center"
    >
      <p className="font-display text-xs sm:text-sm uppercase tracking-[0.28em] text-gold-deep">
        Counting Down To The Celebration
      </p>
      <p className="mt-1.5 font-serif italic text-lg sm:text-xl text-espresso-muted">
        Until We Celebrate Under The Wedding Lights &nbsp;·&nbsp; 24th December 2026
      </p>

      {timeLeft.isComplete ? (
        <p className="mt-6 font-serif text-2xl sm:text-3xl font-semibold text-gold-deep">
          Today We Celebrate Laiba &amp; Ibrahim!
        </p>
      ) : (
        <div
          role="timer"
          aria-live="off"
          className="mt-7 sm:mt-9 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 items-center justify-center max-w-2xl mx-auto"
        >
          {units.map((unit) => (
            <div
              key={unit.label}
              className="relative group flex flex-col items-center justify-center py-5 px-4 rounded-full bg-gradient-to-b from-ivory-paper/85 to-[#F3E9D8]/75 border border-gold-antique/50 shadow-[0_10px_28px_rgba(176,141,87,0.1),inset_0_0_0_2px_rgba(255,253,249,0.85)]"
            >
              <span
                aria-hidden="true"
                className="absolute -top-1.5 w-2.5 h-2.5 rotate-45 bg-ivory border border-gold-antique/80"
              />
              <span className="font-display tabular-nums text-3xl sm:text-4xl md:text-[2.65rem] font-semibold tracking-[0.08em] text-gold-foil leading-none">
                {unit.value}
              </span>
              <span className="mt-2.5 font-display text-[11px] sm:text-xs uppercase tracking-[0.22em] text-espresso-soft">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};
