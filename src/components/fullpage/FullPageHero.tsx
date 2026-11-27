import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { AnimatedDivider, BotanicalSprig } from '../Ornaments';
import { RotatingMughalMandala } from './AnimatedMughalCanvas';

interface FullPageHeroProps {
  isRevealed: boolean;
}

export const FullPageHero: React.FC<FullPageHeroProps> = ({ isRevealed }) => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 },
    animate: isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 },
    transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <>
      {/* ====================================================================
          FULL-VIEWPORT OPEN EDITORIAL HERO (100vw x min-100dvh, NO boxed card)
         ==================================================================== */}
      <header
        id="main-invitation"
        aria-label="Main Wedding Invitation"
        className="relative z-20 min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-8 lg:px-14 pt-16 pb-14 overflow-hidden"
      >
        {/* Slowly Rotating Sacred Mughal Mandala Behind Centerpiece Names */}
        <RotatingMughalMandala
          duration={120}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[540px] sm:h-[540px] md:w-[660px] md:h-[660px] opacity-[0.18]"
        />

        {/* Overhead Sweeping Full-Width Mughal Scalloped Palace Arch */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
          animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="pointer-events-none w-full max-w-4xl mx-auto mb-2 sm:mb-4"
        >
          <svg viewBox="0 0 900 130" fill="none" className="w-full h-auto">
            <path
              d="M20 122 C90 122, 150 92, 220 72 C295 50, 385 44, 450 12 C515 44, 605 50, 680 72 C750 92, 810 122, 880 122"
              stroke="#B08D57"
              strokeWidth="1.35"
              strokeOpacity="0.72"
            />
            <path
              d="M65 122 C130 118, 185 95, 250 78 C318 60, 392 54, 450 26 C508 54, 582 60, 650 78 C715 95, 770 118, 835 122"
              stroke="#C89598"
              strokeWidth="0.9"
              strokeOpacity="0.5"
              strokeDasharray="4 4"
            />
            <circle cx="450" cy="11" r="4" fill="#B08D57" />
            <path d="M450 22 L456 32 L450 42 L444 32 Z" fill="#B08D57" fillOpacity="0.45" />
          </svg>
        </motion.div>

        {/* Open Full-Width Editorial Typography */}
        <div className="relative z-10 w-full max-w-5xl mx-auto text-center">
          <motion.p
            {...fadeUp(0.12)}
            className="font-serif italic text-lg sm:text-xl md:text-2xl text-espresso-muted tracking-wide max-w-2xl mx-auto"
          >
            “In The Name Of God, The Most Beneficent And The Most Merciful”
          </motion.p>

          <AnimatedDivider variant="gold" className="my-4 sm:my-5" />

          <motion.div {...fadeUp(0.24)} className="mt-2">
            <p className="font-display text-xl sm:text-2xl md:text-3xl font-semibold tracking-[0.18em] text-espresso uppercase">
              Mr. Altaf Siddique
            </p>
            <p className="mt-3 font-serif text-xl sm:text-2xl md:text-[1.6rem] text-espresso-muted max-w-2xl mx-auto leading-relaxed">
              Requests the honour of your presence at the wedding celebrations of his beloved daughter.
            </p>
          </motion.div>

          {/* Grand Monumental Couple Names Across the Open Page */}
          <motion.div {...fadeUp(0.38)} className="my-8 sm:my-12 relative">
            <div className="flex items-center justify-center gap-4 mb-3" aria-hidden="true">
              <BotanicalSprig className="w-20 sm:w-28 opacity-85" />
              <span className="w-2.5 h-2.5 rotate-45 bg-gold-antique/80" />
              <BotanicalSprig flip className="w-20 sm:w-28 opacity-85" />
            </div>

            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[4.75rem] font-semibold tracking-[0.14em] leading-tight text-gold-foil drop-shadow-[0_2px_10px_rgba(197,160,89,0.16)]">
              LAIBA ALTAF
            </h1>

            <div className="my-3 sm:my-5 flex items-center justify-center gap-5">
              <span className="w-16 sm:w-28 md:w-40 h-[1px] bg-gradient-to-r from-transparent via-gold-antique/65 to-blush-rose" />
              <span className="font-script text-4xl sm:text-5xl text-blush-deep px-2">
                with
              </span>
              <span className="w-16 sm:w-28 md:w-40 h-[1px] bg-gradient-to-l from-transparent via-gold-antique/65 to-blush-rose" />
            </div>

            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-[3.75rem] font-semibold tracking-[0.11em] leading-snug text-gold-foil drop-shadow-[0_2px_10px_rgba(197,160,89,0.16)]">
              MUHAMMAD IBRAHIM KHAN
            </h2>

            <p className="mt-4 sm:mt-5 font-serif italic text-xl sm:text-2xl md:text-[1.7rem] text-espresso-muted">
              Son of Ghazanfar Khan
            </p>
          </motion.div>

          {/* Scroll-Down Anchor to Celebrations */}
          <motion.div {...fadeUp(0.52)} className="mt-6 sm:mt-8">
            <a
              href="#wedding-celebrations"
              className="group inline-flex flex-col items-center gap-2 py-2 px-5 font-display text-xs sm:text-sm uppercase tracking-[0.26em] text-gold-deep hover:text-espresso transition-colors focus:outline-none"
            >
              <span>December 2026 &nbsp;·&nbsp; Explore the Celebrations</span>
              <motion.span
                animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-9 h-9 rounded-full border border-gold-antique/55 flex items-center justify-center bg-ivory/70 group-hover:border-gold-deep transition-colors"
              >
                <ChevronDown className="w-4 h-4 text-gold-deep" />
              </motion.span>
            </a>
          </motion.div>
        </div>
      </header>

      {/* ====================================================================
          FULL-BLEED WEDDING CELEBRATIONS INTRODUCTION BANNER
         ==================================================================== */}
      <section
        id="wedding-celebrations"
        aria-label="Wedding Celebrations Introduction"
        className="relative z-20 w-full py-14 sm:py-20 border-y border-gold-antique/30 bg-gradient-to-r from-ivory via-[#F5ECE0]/85 to-ivory overflow-hidden"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-display text-xs sm:text-sm uppercase tracking-[0.3em] text-gold-deep">
              The Wedding Celebrations
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl md:text-[3.1rem] font-medium text-espresso">
              An Auspicious Gathering of Love &amp; Tradition
            </h2>
            <p className="mt-3 font-serif italic text-lg sm:text-xl md:text-2xl text-espresso-soft max-w-2xl mx-auto">
              Join our families beneath warm lights, floral garlands, and heartfelt prayers as we celebrate Laiba &amp; Ibrahim.
            </p>
            <AnimatedDivider variant="rose" className="mt-4" />
          </motion.div>
        </div>
      </section>
    </>
  );
};
