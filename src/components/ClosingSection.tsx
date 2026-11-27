import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { AnimatedDivider, BotanicalSprig, CornerFiligree } from './Ornaments';
import { WeddingCountdown } from './WeddingCountdown';

export const ClosingSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer
      id="closing-section"
      aria-label="Closing Wishes and Contact Information"
      className="relative z-20 pt-8 sm:pt-12 pb-24 sm:pb-28 px-4 sm:px-6"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl bg-ivory-paper/95 shadow-card border border-gold-antique/55 overflow-hidden text-center"
        >
          {/* Double Stationery Hairline Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 sm:inset-3.5 border border-gold-antique/35 rounded-xl z-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 stationery-noise z-10"
          />

          <CornerFiligree position="top-left" className="z-20" />
          <CornerFiligree position="top-right" className="z-20" />
          <CornerFiligree position="bottom-left" className="z-20" />
          <CornerFiligree position="bottom-right" className="z-20" />

          {/* Text & Contact Content */}
          <div className="relative z-20 px-6 pt-12 pb-6 sm:px-12 sm:pt-16 sm:pb-8">
            <div className="flex items-center justify-center gap-3 mb-4" aria-hidden="true">
              <BotanicalSprig className="w-16 sm:w-20 opacity-80" />
              <span className="w-2 h-2 rotate-45 bg-blush-rose/75" />
              <BotanicalSprig flip className="w-16 sm:w-20 opacity-80" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[0.15em] text-espresso uppercase">
              AWAITING TO WELCOME
            </h2>

            <p className="mt-3 font-script text-3xl sm:text-4xl text-blush-deep">
              All Family Members
            </p>

            <p className="mt-4 font-serif italic text-lg sm:text-xl md:text-[1.35rem] text-espresso-muted max-w-md mx-auto leading-relaxed">
              Your presence will make our celebrations even more special.
            </p>

            <AnimatedDivider variant="gold" className="my-5 sm:my-6" />

            <p className="font-display text-xs sm:text-sm uppercase tracking-[0.24em] text-gold-deep">
              With Love &amp; Best Wishes
            </p>
            <p className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-espresso">
              Mr. Altaf Siddique &amp; Family
            </p>

            {/* Contact Information */}
            <div className="mt-8 pt-6 border-t border-gold-champagne/45 max-w-md mx-auto">
              <p className="font-body text-sm sm:text-base text-espresso-soft">
                For any queries, please contact:
              </p>

              <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <a
                  href="tel:03002493848"
                  aria-label="Call 0300-2493848"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-5 py-2.5 rounded-full bg-ivory-warm/90 hover:bg-[#EFE3CE] border border-gold-antique/55 hover:border-gold-deep text-espresso font-display text-sm tracking-[0.1em] transition-all duration-300 shadow-sm hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-deep" aria-hidden="true" />
                  <span>0300-2493848</span>
                </a>

                <a
                  href="tel:03123980194"
                  aria-label="Call 0312-3980194"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-5 py-2.5 rounded-full bg-ivory-warm/90 hover:bg-[#EFE3CE] border border-gold-antique/55 hover:border-gold-deep text-espresso font-display text-sm tracking-[0.1em] transition-all duration-300 shadow-sm hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-deep" aria-hidden="true" />
                  <span>0312-3980194</span>
                </a>
              </div>
            </div>

            {/* Live Countdown Timer at the End */}
            <WeddingCountdown variant="card" />
          </div>

          {/* Panoramic Lotus & Peony Botanical Illustration Footer */}
          <div className="relative w-full mt-2 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ivory-paper via-ivory-paper/70 to-transparent z-10"
            />
            <img
              src="/images/closing-florals.jpg"
              alt="Delicate lotus and peony floral garden arrangement"
              loading="lazy"
              className="w-full h-44 sm:h-56 md:h-64 object-cover object-bottom blend-stationery select-none"
            />
          </div>
        </motion.div>

        {/* Minimal Designer Credit Colophon */}
        <div className="mt-8 text-center">
          <p className="font-serif text-sm tracking-[0.1em] text-espresso-soft/90">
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
