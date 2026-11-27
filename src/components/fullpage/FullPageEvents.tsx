import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AnimatedDivider } from '../Ornaments';
import { RotatingMughalMandala } from './AnimatedMughalCanvas';

const GoogleMapsPinIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="w-[18px] h-[18px] shrink-0 text-gold-deep transition-transform duration-300 group-hover:scale-110"
  >
    <path
      d="M12 21.25C12 21.25 18.5 15.4 18.5 10.25C18.5 6.66 15.59 3.75 12 3.75C8.41 3.75 5.5 6.66 5.5 10.25C5.5 15.4 12 21.25 12 21.25Z"
      stroke="currentColor"
      strokeWidth="1.65"
      fill="#C5A059"
      fillOpacity="0.16"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle
      cx="12"
      cy="10.1"
      r="2.4"
      stroke="currentColor"
      strokeWidth="1.55"
      fill="#FAF6F0"
    />
  </svg>
);

const BARAAT_SCHEDULE = [
  { time: '08:00 PM', title: 'Arrival of Baraat' },
  { time: '09:00 PM', title: 'Nikkah' },
  { time: '10:00 PM', title: 'Dinner' },
  { time: '11:00 PM', title: 'Rukhsati' },
];

/**
 * Full-Width Editorial Split-Canvas Baraat Ceremony (Zero Boxed Cards!).
 * Spans a full-bleed atmospheric band across the entire page,
 * pairing organically feathered Mughal artwork on one side with open stationery typography on the other.
 */
export const FullPageEvents: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div id="wedding-events" className="relative z-20 w-full">
      {/* ======================================================================
          BARAAT CEREMONY (Full-Width Royal Ivory, Gold & Dusty Rose)
         ====================================================================== */}
      <section
        aria-label="Baraat Ceremony"
        className="relative w-full py-20 sm:py-28 lg:py-32 px-4 sm:px-8 lg:px-16 overflow-hidden bg-gradient-to-b from-ivory via-[#F7ECEA]/80 to-ivory"
      >
        <motion.div
          aria-hidden="true"
          animate={
            shouldReduceMotion
              ? undefined
              : { scale: [1, 1.1, 1], opacity: [0.32, 0.52, 0.32] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-1/2 right-1/4 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-[#DFAFB3]/28 blur-3xl"
        />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:order-2 relative flex items-center justify-center"
          >
            <RotatingMughalMandala
              duration={105}
              reverse
              className="absolute w-[104%] aspect-square opacity-25"
            />
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 6.5, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full max-w-xl"
            >
              <img
                src="/images/baraat-illustration.jpg"
                alt="Royal Mughal palace archway with crystal chandeliers, ivory silk drapes, and dusty rose floral arrangements"
                loading="lazy"
                className="w-full h-auto aspect-[4/3] object-cover blend-stationery mask-organic-vignette select-none"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:order-1 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-blush-soft/85 border border-blush-rose/50">
              <span className="w-2 h-2 rounded-full bg-blush-deep" aria-hidden="true" />
              <span className="font-display text-xs uppercase tracking-[0.26em] text-blush-deep">
                Wedding Ceremony &nbsp;·&nbsp; Baraat
              </span>
            </div>

            <h3 className="mt-5 font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[0.12em] text-espresso uppercase leading-tight">
              BARAAT CEREMONY
            </h3>

            <div className="my-5 w-44 h-[1px] bg-gradient-to-r from-blush-rose via-gold-antique to-transparent" />

            <p className="font-serif text-2xl sm:text-3xl font-semibold text-espresso">
              Thursday, 24th December 2026
            </p>

            <div className="mt-3 max-w-lg">
              <p className="font-body text-lg sm:text-xl text-espresso-muted">
                Venue:{' '}
                <strong className="font-display font-semibold tracking-[0.06em] text-espresso">
                  THE PETALS BANQUET
                </strong>
              </p>
              <p className="mt-1.5 font-body text-base text-espresso-soft leading-relaxed">
                PB-1, Rizwan CHS, Kiran Hospital Road, Near Safoora, Karachi.
              </p>
            </div>

            <div className="mt-8 w-full max-w-md">
              <p className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-gold-deep mb-4">
                Event Schedule
              </p>

              <div className="relative pl-6 border-l border-gold-antique/55 space-y-4 text-left">
                {BARAAT_SCHEDULE.map((item, idx) => (
                  <motion.div
                    key={item.time}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: idx * 0.08 }}
                    className="relative flex items-baseline justify-between gap-4 pb-2 border-b border-gold-champagne/35 last:border-b-0"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-2 w-2.5 h-2.5 rotate-45 bg-ivory border border-gold-deep"
                    />
                    <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.12em] text-gold-deep whitespace-nowrap">
                      {item.time}
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-medium text-espresso text-right">
                      {item.title}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-9 w-full flex justify-center lg:justify-start">
              <a
                href="https://maps.app.goo.gl/NAFQ8Kj9YCSfUGe47"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Google Maps for The Petals Banquet"
                className="group maps-cta-btn"
              >
                <GoogleMapsPinIcon />
                <span>Open Google Maps</span>
              </a>
            </div>
          </motion.div>
        </div>

        <AnimatedDivider variant="rose" className="mt-16 opacity-80" />
      </section>
    </div>
  );
};
