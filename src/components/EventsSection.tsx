import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AnimatedDivider, CornerFiligree } from './Ornaments';

/**
 * Refined Google Maps Location Pin SVG Icon for the Baraat CTA button.
 */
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

export const EventsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="wedding-events"
      aria-label="Wedding Events"
      className="relative z-20 py-6 sm:py-10 px-4 sm:px-6"
    >
      <div className="max-w-3xl mx-auto space-y-12 sm:space-y-16">
        {/* ====================================================================
            BARAAT CEREMONY (Royal Antique Gold, Ivory & Muted Rose)
           ==================================================================== */}
        <motion.article
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          whileHover={shouldReduceMotion ? undefined : { y: -4 }}
          className="relative rounded-2xl bg-gradient-to-b from-[#FDFBF8] via-[#FAF4F2] to-[#F5ECE8] shadow-royal border border-gold-antique/65 overflow-hidden transition-shadow duration-500 hover:shadow-goldGlow"
        >
          {/* Royal Double Stationery Borders (Antique Gold + Muted Dusty Rose) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 sm:inset-3.5 border border-gold-antique/45 rounded-xl z-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 sm:inset-5 border border-blush-rose/30 rounded-lg z-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 stationery-noise z-10"
          />

          <CornerFiligree position="top-left" color="#A67C46" className="z-20" />
          <CornerFiligree position="top-right" color="#A67C46" className="z-20" />
          <CornerFiligree position="bottom-left" color="#A67C46" className="z-20" />
          <CornerFiligree position="bottom-right" color="#A67C46" className="z-20" />

          {/* Royal Baraat Illustration Vignette (Mughal Palace Archway, Chandeliers & Dusty Rose Florals) */}
          <div className="relative pt-6 sm:pt-8 px-6 sm:px-10 overflow-hidden">
            <div className="relative mx-auto max-w-xl aspect-[4/3] rounded-t-xl overflow-hidden">
              <img
                src="/images/baraat-illustration.jpg"
                alt="Royal Mughal palace archway with crystal chandeliers, ivory silk drapes, and dusty rose floral arrangements"
                loading="lazy"
                className="w-full h-full object-cover blend-stationery select-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FAF4F2] via-[#FAF4F2]/65 to-transparent"
              />
            </div>
          </div>

          {/* Baraat Event Details & Royal Timeline Schedule */}
          <div className="relative z-20 px-6 pb-10 sm:px-12 sm:pb-14 pt-2 text-center">
            <span className="inline-block px-4 py-1 rounded-full bg-blush-soft/80 border border-blush-rose/45 font-display text-[11px] sm:text-xs uppercase tracking-[0.24em] text-blush-deep">
              Wedding Ceremony &nbsp;·&nbsp; Baraat
            </span>

            <h3 className="mt-4 font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[0.14em] text-espresso uppercase">
              BARAAT CEREMONY
            </h3>

            <AnimatedDivider variant="rose" className="my-2.5" />

            <p className="mt-2 font-serif text-xl sm:text-2xl md:text-[1.6rem] font-semibold text-espresso">
              Thursday, 24th December 2026
            </p>

            <div className="mt-3.5 max-w-lg mx-auto">
              <p className="font-body text-base sm:text-lg text-espresso-muted">
                Venue:{' '}
                <strong className="font-display font-semibold tracking-[0.06em] text-espresso">
                  THE PETALS BANQUET
                </strong>
              </p>
              <p className="mt-1.5 font-body text-sm sm:text-base text-espresso-soft leading-relaxed">
                PB-1, Rizwan CHS, Kiran Hospital Road, Near Safoora, Karachi.
              </p>
            </div>

            {/* Royal Event Schedule */}
            <div className="mt-8 max-w-md mx-auto rounded-xl bg-ivory-paper/85 border border-gold-champagne/60 px-5 py-6 sm:px-8 sm:py-7 shadow-[inset_0_0_0_3px_rgba(250,246,240,0.85)]">
              <h4 className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.24em] text-gold-deep">
                Event Schedule
              </h4>
              <div className="mt-2 mb-5 mx-auto w-24 h-[1px] bg-gradient-to-r from-transparent via-gold-antique/65 to-transparent" />

              <div className="relative space-y-3.5 text-left">
                {BARAAT_SCHEDULE.map((item, idx) => (
                  <div
                    key={item.time}
                    className={`flex items-center justify-between gap-3 pb-3 ${
                      idx < BARAAT_SCHEDULE.length - 1
                        ? 'border-b border-gold-champagne/35'
                        : 'pb-0'
                    }`}
                  >
                    <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.1em] text-gold-deep whitespace-nowrap">
                      {item.time}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex-1 border-b border-dotted border-gold-antique/40 mx-1"
                    />
                    <span className="font-serif text-lg sm:text-xl font-medium text-espresso text-right">
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Maps CTA Button directly underneath Baraat event schedule */}
            <div className="mt-8 flex justify-center">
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
          </div>
        </motion.article>
      </div>
    </section>
  );
};
