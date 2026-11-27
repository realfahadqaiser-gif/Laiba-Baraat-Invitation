import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WaxSeal } from './WaxSeal';
import { SealSparkleBurst } from './FloatingParticles';

interface GatefoldOpeningProps {
  onInitiateOpen: () => void;
  onCompleteOpen: () => void;
}

export const GatefoldOpening: React.FC<GatefoldOpeningProps> = ({
  onInitiateOpen,
  onCompleteOpen,
}) => {
  const [phase, setPhase] = useState<'closed' | 'breaking' | 'opening' | 'fading'>('closed');
  const shouldReduceMotion = useReducedMotion();

  const handleOpenCard = () => {
    if (phase !== 'closed') return;

    onInitiateOpen();

    if (shouldReduceMotion) {
      setPhase('breaking');
      window.setTimeout(() => {
        onCompleteOpen();
      }, 650);
      return;
    }

    setPhase('breaking');

    window.setTimeout(() => {
      setPhase('opening');
    }, 380);

    window.setTimeout(() => {
      setPhase('fading');
    }, 2350);

    window.setTimeout(() => {
      onCompleteOpen();
    }, 3050);
  };

  const panelsOpen = phase === 'opening' || phase === 'fading';

  return (
    <motion.section
      aria-label="Closed Wedding Invitation Card"
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 'fading' ? 0 : 1 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-ivory paper-texture px-4 py-5 select-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(232, 208, 160, 0.42) 0%, rgba(229, 198, 200, 0.18) 36%, rgba(250, 246, 240, 0.96) 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 stationery-noise"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 border border-gold-antique/20 rounded-xl"
      />

      <motion.div
        animate={
          phase === 'closed' && !shouldReduceMotion
            ? { y: [0, -7, 0] }
            : phase === 'fading' && !shouldReduceMotion
              ? { scale: 1.05, y: -6 }
              : { y: 0, scale: 1 }
        }
        transition={
          phase === 'closed'
            ? { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
        }
        className="perspective-stage relative flex items-center justify-center"
      >
        <motion.div
          aria-hidden="true"
          animate={
            panelsOpen
              ? { scale: 1.18, opacity: 0.75 }
              : { scale: 1, opacity: 0.48 }
          }
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="pointer-events-none absolute -inset-6 sm:-inset-10 rounded-3xl bg-gradient-to-b from-gold-light/55 via-blush-muted/35 to-gold-champagne/45 blur-2xl"
        />

        <div
          onClick={phase === 'closed' ? handleOpenCard : undefined}
          className={`preserve-3d relative w-[min(82vw,calc(65dvh*0.75),430px)] aspect-[3/4] rounded-[6px] shadow-[0_28px_70px_-12px_rgba(59,42,34,0.34),0_8px_24px_-6px_rgba(176,141,87,0.22)] ${
            phase === 'closed' ? 'cursor-pointer' : ''
          }`}
        >
          <div className="absolute inset-0 rounded-[6px] bg-ivory-paper overflow-hidden border border-gold-antique/55 flex flex-col items-center justify-center text-center px-5 py-6 sm:px-8">
            <div className="pointer-events-none absolute inset-2 border border-gold-antique/35 rounded-[4px]" />
            <div className="pointer-events-none absolute inset-3.5 border border-gold-champagne/30 rounded-[2px]" />

            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: panelsOpen ? 1 : 0.25 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, rgba(255, 249, 235, 0.92) 0%, rgba(250, 246, 240, 0.4) 72%)',
              }}
            />

            <motion.div
              initial={{ opacity: 0.25, scale: 0.95, y: 8 }}
              animate={
                panelsOpen
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0.3, scale: 0.96, y: 6 }
              }
              transition={{ duration: 1.15, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex flex-col items-center"
            >
              <p className="font-serif italic text-xs sm:text-sm text-espresso-muted max-w-[230px] leading-relaxed">
                “In The Name Of God, The Most Beneficent And The Most Merciful”
              </p>

              <div className="my-2.5 sm:my-3.5 w-20 h-[1px] bg-gradient-to-r from-transparent via-gold-antique to-transparent" />

              <p className="font-display text-[11px] sm:text-xs tracking-[0.22em] uppercase text-gold-deep mb-1.5">
                Wedding Celebrations
              </p>

              <p className="font-display text-lg sm:text-2xl font-semibold tracking-[0.14em] text-espresso">
                LAIBA ALTAF
              </p>
              <span className="font-script text-xl sm:text-2xl text-gold-deep my-0.5">
                with
              </span>
              <p className="font-display text-base sm:text-xl font-semibold tracking-[0.12em] text-espresso">
                MUHAMMAD IBRAHIM KHAN
              </p>

              <div className="my-2.5 sm:my-3.5 w-20 h-[1px] bg-gradient-to-r from-transparent via-gold-antique to-transparent" />

              <p className="font-serif text-xs sm:text-sm tracking-[0.16em] uppercase text-espresso-soft">
                December 2026
              </p>
            </motion.div>

            <motion.div
              aria-hidden="true"
              animate={{ opacity: panelsOpen ? 0 : 0.55 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 bg-[#3B2A22]/35"
            />
          </div>

          <motion.div
            aria-hidden="true"
            initial={{ rotateY: 0 }}
            animate={{ rotateY: panelsOpen ? -136 : 0 }}
            transition={{
              duration: 1.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: 'left center' }}
            className="preserve-3d absolute top-0 bottom-0 left-0 w-1/2 z-20"
          >
            <div
              className="backface-hidden absolute inset-0 rounded-l-[6px] overflow-hidden bg-[#FAF6F0] border-y border-l border-gold-antique/60"
              style={{
                backgroundImage: "url('/images/gatefold-pavilion.jpg')",
                backgroundSize: '200% 100%',
                backgroundPosition: '0% 50%',
                backgroundRepeat: 'no-repeat',
              }}
            >
              <div className="pointer-events-none absolute inset-y-2.5 left-2.5 right-0 border-y border-l border-gold-antique/45 rounded-l-[3px]" />
              <div className="pointer-events-none absolute top-0 bottom-0 right-0 w-[2px] bg-gradient-to-l from-[#5C463B]/35 to-white/45" />
              <div className="pointer-events-none absolute inset-0 stationery-noise" />
            </div>

            <div
              style={{ transform: 'rotateY(180deg)' }}
              className="backface-hidden absolute inset-0 rounded-r-[6px] bg-gradient-to-br from-[#FBF8F2] via-[#F5EDE0] to-[#EBE0CE] border border-gold-antique/50 shadow-inner flex items-center justify-center p-3"
            >
              <div className="w-full h-full border border-gold-antique/30 rounded-[3px] flex items-center justify-center">
                <div className="w-8 h-24 border-y border-gold-antique/25 opacity-60" />
              </div>
            </div>
          </motion.div>

          <motion.div
            aria-hidden="true"
            initial={{ rotateY: 0 }}
            animate={{ rotateY: panelsOpen ? 136 : 0 }}
            transition={{
              duration: 1.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: 'right center' }}
            className="preserve-3d absolute top-0 bottom-0 right-0 w-1/2 z-20"
          >
            <div
              className="backface-hidden absolute inset-0 rounded-r-[6px] overflow-hidden bg-[#FAF6F0] border-y border-r border-gold-antique/60"
              style={{
                backgroundImage: "url('/images/gatefold-pavilion.jpg')",
                backgroundSize: '200% 100%',
                backgroundPosition: '100% 50%',
                backgroundRepeat: 'no-repeat',
              }}
            >
              <div className="pointer-events-none absolute inset-y-2.5 right-2.5 left-0 border-y border-r border-gold-antique/45 rounded-r-[3px]" />
              <div className="pointer-events-none absolute top-0 bottom-0 left-0 w-[3px] bg-gradient-to-r from-[#3B2A22]/30 via-[#B08D57]/20 to-transparent" />
              <div className="pointer-events-none absolute inset-0 stationery-noise" />
            </div>

            <div
              style={{ transform: 'rotateY(180deg)' }}
              className="backface-hidden absolute inset-0 rounded-l-[6px] bg-gradient-to-bl from-[#FBF8F2] via-[#F5EDE0] to-[#EBE0CE] border border-gold-antique/50 shadow-inner flex items-center justify-center p-3"
            >
              <div className="w-full h-full border border-gold-antique/30 rounded-[3px] flex items-center justify-center">
                <div className="w-8 h-24 border-y border-gold-antique/25 opacity-60" />
              </div>
            </div>
          </motion.div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
          >
            <SealSparkleBurst active={phase !== 'closed'} />
            <div className="pointer-events-auto -mt-3 sm:-mt-4">
              <WaxSeal
                isBreaking={phase !== 'closed'}
                onClick={handleOpenCard}
                disabled={phase !== 'closed'}
              />
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{
          opacity: phase === 'closed' ? 1 : 0,
          y: phase === 'closed' ? 0 : 12,
        }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative z-20 mt-6 sm:mt-8 text-center px-4"
      >
        <p className="font-serif text-xl sm:text-2xl md:text-[1.65rem] font-medium tracking-wide text-espresso">
          A Special Invitation Awaits
        </p>

        <motion.button
          type="button"
          onClick={handleOpenCard}
          disabled={phase !== 'closed'}
          animate={
            phase === 'closed' && !shouldReduceMotion
              ? { opacity: [0.68, 1, 0.68] }
              : { opacity: 0.85 }
          }
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-1.5 inline-flex items-center gap-2 py-2 px-4 font-display text-xs sm:text-sm uppercase tracking-[0.22em] text-gold-deep hover:text-espresso transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-antique rounded"
        >
          <span className="w-4 h-[1px] bg-gold-antique/70" aria-hidden="true" />
          Tap to Open Your Invitation
          <span className="w-4 h-[1px] bg-gold-antique/70" aria-hidden="true" />
        </motion.button>
      </motion.div>
    </motion.section>
  );
};
