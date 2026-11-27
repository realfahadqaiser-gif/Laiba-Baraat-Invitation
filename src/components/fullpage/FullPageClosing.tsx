import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { AnimatedDivider, BotanicalSprig } from '../Ornaments';
import { WeddingCountdown } from '../WeddingCountdown';
import { RotatingMughalMandala } from './AnimatedMughalCanvas';

/**
 * Full-Bleed Botanical Garden Finale (Zero Boxed Card!).
 */
export const FullPageClosing: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer
      id="closing-section"
      aria-label="Closing Wishes and Contact Information"
      className="relative z-20 w-full pt-12 sm:pt-20 overflow-hidden bg-gradient-to-b from-ivory via-[#FAF4EC] to-[#F6EFE4]"
    >
      <RotatingMughalMandala
        duration={130}
        className="absolute top-12 left-1/2 -translate-x-1/2 w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] opacity-[0.14]"
      />

      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 max-w-4xl mx-auto px-4 sm:px-8 text-center"
      >
        <div className="flex items-center justify-center gap-3 mb-4" aria-hidden="true">
          <BotanicalSprig className="w-20 sm:w-28 opacity-85" />
          <span className="w-2.5 h-2.5 rotate-45 bg-blush-rose/80" />
          <BotanicalSprig flip className="w-20 sm:w-28 opacity-85" />
        </div>

        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[0.16em] text-espresso uppercase">
          AWAITING TO WELCOME
        </h2>

        <p className="mt-4 font-script text-4xl sm:text-5xl text-blush-deep">
          All Family Members
        </p>

        <p className="mt-4 font-serif italic text-xl sm:text-2xl text-espresso-muted max-w-xl mx-auto leading-relaxed">
          Your presence will make our celebrations even more special.
        </p>

        <AnimatedDivider variant="gold" className="my-6 sm:my-7" />

        <p className="font-display text-xs sm:text-sm uppercase tracking-[0.26em] text-gold-deep">
          With Love &amp; Best Wishes
        </p>
        <p className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-espresso">
          Mr. Altaf Siddique &amp; Family
        </p>

        <div className="mt-10 pt-8 border-t border-gold-champagne/50 max-w-lg mx-auto">
          <p className="font-body text-base sm:text-lg text-espresso-soft">
            For any queries, please contact:
          </p>

          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5">
            <a
              href="tel:03002493848"
              aria-label="Call 0300-2493848"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-2.5 rounded-full bg-ivory-paper/90 hover:bg-[#EFE3CE] border border-gold-antique/65 hover:border-gold-deep text-espresso font-display text-sm tracking-[0.12em] transition-all duration-300 shadow-sm hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep"
            >
              <Phone className="w-4 h-4 text-gold-deep" aria-hidden="true" />
              <span>0300-2493848</span>
            </a>

            <a
              href="tel:03123980194"
              aria-label="Call 0312-3980194"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-2.5 rounded-full bg-ivory-paper/90 hover:bg-[#EFE3CE] border border-gold-antique/65 hover:border-gold-deep text-espresso font-display text-sm tracking-[0.12em] transition-all duration-300 shadow-sm hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep"
            >
              <Phone className="w-4 h-4 text-gold-deep" aria-hidden="true" />
              <span>0312-3980194</span>
            </a>
          </div>
        </div>

        {/* Live Countdown Timer at the End */}
        <WeddingCountdown variant="fullpage" />
      </motion.div>

      {/* Full-Width Panoramic Lotus & Peony Garden Horizon */}
      <div className="relative w-full mt-8 sm:mt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#FAF4EC] via-[#FAF4EC]/75 to-transparent z-10"
        />
        <img
          src="/images/closing-florals.jpg"
          alt="Panoramic Mughal lotus and peony floral garden across the bottom horizon"
          loading="lazy"
          className="w-full max-w-7xl mx-auto h-52 sm:h-72 md:h-80 object-cover object-bottom blend-stationery select-none"
        />
        <div className="pb-20 sm:pb-12 pt-4 text-center bg-gradient-to-t from-[#F2E9DA] to-transparent">
          <p className="font-serif text-sm tracking-[0.12em] text-espresso-soft">
            Designed by:{' '}
            <span className="font-display font-semibold tracking-[0.18em] text-espresso">
              FAHDQ
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};
