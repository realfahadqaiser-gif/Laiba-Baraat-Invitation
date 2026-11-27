import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AnimatedDivider, BotanicalSprig, CornerFiligree } from './Ornaments';

interface MainInvitationProps {
  isRevealed: boolean;
}

export const MainInvitation: React.FC<MainInvitationProps> = ({ isRevealed }) => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    animate: isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section
      id="main-invitation"
      aria-label="Main Wedding Invitation"
      className="relative z-20 pt-10 sm:pt-16 md:pt-20 pb-8 sm:pb-12 px-4 sm:px-6"
    >
      <div className="max-w-3xl mx-auto">
        {/* Main Heirloom Stationery Leaf */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 26, scale: 0.985 }}
          animate={
            isRevealed
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 26, scale: 0.985 }
          }
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl bg-ivory-paper/95 shadow-card border border-gold-antique/55 px-6 py-12 sm:px-12 sm:py-16 md:px-16 md:py-20 text-center overflow-hidden"
        >
          {/* Double engraved inner gold border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 sm:inset-3.5 border border-gold-antique/35 rounded-xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 sm:inset-5 border border-blush-rose/20 rounded-lg"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 stationery-noise"
          />

          {/* Four Mughal Filigree Corners */}
          <CornerFiligree position="top-left" />
          <CornerFiligree position="top-right" />
          <CornerFiligree position="bottom-left" />
          <CornerFiligree position="bottom-right" />

          {/* Subtle Pavilion Dome Crest in Fine Gold Linework */}
          <motion.div
            {...fadeUp(0.1)}
            className="relative z-10 flex justify-center mb-5"
            aria-hidden="true"
          >
            <svg viewBox="0 0 180 64" className="w-36 sm:w-44 h-auto" fill="none">
              <path
                d="M90 5 L93 14 C115 20, 128 34, 132 48 H48 C52 34, 65 20, 87 14 Z"
                stroke="#B08D57"
                strokeWidth="1.05"
                fill="#D4BC8B"
                fillOpacity="0.12"
              />
              <path
                d="M90 14 V48 M74 20 C70 30, 68 39, 67 48 M106 20 C110 30, 112 39, 113 48"
                stroke="#B08D57"
                strokeWidth="0.75"
                strokeOpacity="0.6"
              />
              <path
                d="M32 48 H148 M24 53 H156"
                stroke="#B08D57"
                strokeWidth="0.95"
                strokeLinecap="round"
                strokeOpacity="0.7"
              />
              <circle cx="90" cy="4" r="2" fill="#B08D57" />
            </svg>
          </motion.div>

          {/* Opening Sacred Invocation */}
          <motion.p
            {...fadeUp(0.18)}
            className="relative z-10 font-serif italic text-base sm:text-lg md:text-xl text-espresso-muted tracking-wide max-w-xl mx-auto leading-relaxed"
          >
            “In The Name Of God, The Most Beneficent And The Most Merciful”
          </motion.p>

          <AnimatedDivider variant="gold" className="my-4 sm:my-5" />

          {/* Host Line */}
          <motion.div {...fadeUp(0.28)} className="relative z-10 mt-2">
            <h2 className="font-display text-xl sm:text-2xl md:text-[1.7rem] font-semibold tracking-[0.14em] text-espresso uppercase">
              Mr. Altaf Siddique
            </h2>
            <p className="mt-3 font-serif text-lg sm:text-xl md:text-[1.35rem] text-espresso-muted max-w-lg mx-auto leading-relaxed">
              Requests the honour of your presence at the wedding celebrations of his beloved daughter.
            </p>
          </motion.div>

          {/* Centerpiece Couple Names */}
          <motion.div
            {...fadeUp(0.4)}
            className="relative z-10 my-8 sm:my-11 py-6 sm:py-8 px-3 rounded-xl bg-gradient-to-b from-ivory/40 via-ivory-warm/65 to-ivory/40 border-y border-gold-champagne/45"
          >
            <div className="flex items-center justify-center gap-3 mb-2" aria-hidden="true">
              <BotanicalSprig className="w-16 sm:w-24 opacity-80" />
              <span className="w-2 h-2 rotate-45 bg-gold-antique/70" />
              <BotanicalSprig flip className="w-16 sm:w-24 opacity-80" />
            </div>

            <h1 className="font-display text-3xl sm:text-5xl md:text-[3.35rem] font-semibold tracking-[0.12em] leading-tight text-gold-foil drop-shadow-[0_1px_1px_rgba(59,42,34,0.08)]">
              LAIBA ALTAF
            </h1>

            <div className="my-3 sm:my-4 flex items-center justify-center gap-4">
              <span className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-blush-rose/70" />
              <span className="font-script text-3xl sm:text-4xl text-blush-deep px-1">
                with
              </span>
              <span className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-blush-rose/70" />
            </div>

            <h2 className="font-display text-2xl sm:text-4xl md:text-[2.65rem] font-semibold tracking-[0.1em] leading-snug text-gold-foil drop-shadow-[0_1px_1px_rgba(59,42,34,0.08)]">
              MUHAMMAD IBRAHIM KHAN
            </h2>

            <p className="mt-4 font-serif italic text-lg sm:text-xl md:text-2xl text-espresso-muted">
              Son of Ghazanfar Khan
            </p>

            <div className="flex items-center justify-center gap-3 mt-4" aria-hidden="true">
              <BotanicalSprig className="w-14 sm:w-20 opacity-70" />
              <span className="w-1.5 h-1.5 rounded-full bg-blush-rose/80" />
              <BotanicalSprig flip className="w-14 sm:w-20 opacity-70" />
            </div>
          </motion.div>

          {/* Subtle Decorative Motif Footer inside Main Card */}
          <motion.p
            {...fadeUp(0.52)}
            className="relative z-10 font-display text-xs sm:text-sm uppercase tracking-[0.26em] text-gold-deep"
          >
            December 2026 &nbsp;·&nbsp; Karachi
          </motion.p>
        </motion.div>

        {/* ====================================================================
            3. WEDDING CELEBRATIONS INTRODUCTION (Bridging Section)
           ==================================================================== */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 sm:mt-20 text-center px-4"
        >
          <p className="font-display text-xs sm:text-sm uppercase tracking-[0.28em] text-gold-deep">
            The Wedding Celebrations
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-[2.6rem] font-medium text-espresso">
            Moments of Joy &amp; Togetherness
          </h2>
          <p className="mt-2.5 font-serif italic text-base sm:text-lg md:text-xl text-espresso-soft max-w-xl mx-auto">
            We joyfully invite you to grace our traditional wedding festivities with your prayers and presence.
          </p>
          <AnimatedDivider variant="rose" className="mt-3" />
        </motion.div>
      </div>
    </section>
  );
};
