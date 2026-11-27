import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WaxSeal } from '../WaxSeal';
import { SealSparkleBurst } from '../FloatingParticles';
import { HangingMughalLantern, RotatingMughalMandala } from './AnimatedMughalCanvas';

interface FullScreenCurtainEntranceProps {
  onInitiateOpen: () => void;
  onCompleteOpen: () => void;
}

/**
 * Full-Viewport Royal Mughal Pavilion Curtain Entrance (100vw x 100dvh — NO boxed card!).
 * Spans the entire browser window with edge-to-edge flowing palace curtains,
 * swaying lanterns, full-canvas pavilion artwork, and the centerpiece "Be Our Guest" gold wax seal.
 * When tapped, the seal fractures and the entire left & right palace curtains sweep open across the screen.
 */
export const FullScreenCurtainEntrance: React.FC<FullScreenCurtainEntranceProps> = ({
  onInitiateOpen,
  onCompleteOpen,
}) => {
  const [phase, setPhase] = useState<'closed' | 'breaking' | 'parting' | 'done'>('closed');
  const shouldReduceMotion = useReducedMotion();

  const handleEnter = () => {
    if (phase !== 'closed') return;

    onInitiateOpen();

    if (shouldReduceMotion) {
      setPhase('breaking');
      window.setTimeout(() => {
        onCompleteOpen();
      }, 550);
      return;
    }

    setPhase('breaking');

    window.setTimeout(() => {
      setPhase('parting');
    }, 360);

    window.setTimeout(() => {
      setPhase('done');
      onCompleteOpen();
    }, 2250);
  };

  const isParting = phase === 'parting' || phase === 'done';

  return (
    <motion.section
      aria-label="Royal Wedding Pavilion Entrance"
      initial={{ opacity: 1 }}
      animate={{ opacity: isParting ? [1, 1, 0] : 1 }}
      transition={{ duration: 1.9, times: [0, 0.72, 1], ease: 'easeInOut' }}
      onClick={phase === 'closed' ? handleEnter : undefined}
      className={`fixed inset-0 z-50 overflow-hidden select-none ${
        phase === 'closed' ? 'cursor-pointer' : 'pointer-events-none'
      }`}
    >
      {/* ====================================================================
          LEFT FULL-VIEWPORT PALACE WING (50vw x 100dvh)
         ==================================================================== */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%' }}
        animate={{
          x: isParting ? '-104%' : '0%',
          rotateY: isParting ? -14 : 0,
        }}
        transition={{ duration: 1.75, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left center' }}
        className="absolute top-0 bottom-0 left-0 w-1/2 bg-[#FAF6F0] paper-texture border-r border-gold-antique/55 shadow-[12px_0_45px_rgba(59,42,34,0.22)] overflow-hidden"
      >
        {/* Warm radial palace spotlight */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 100% 48%, rgba(236, 212, 165, 0.42) 0%, rgba(250, 246, 240, 0.94) 78%)',
          }}
        />

        {/* Subtle rotating mandala on outer wing */}
        <RotatingMughalMandala
          duration={130}
          className="absolute -left-36 top-1/2 -translate-y-1/2 w-[420px] h-[420px] opacity-25"
        />

        {/* Left Half of Seamless Full-Height Mughal Pavilion Artwork */}
        <div className="absolute inset-y-0 right-0 w-[50vw] lg:w-[42dvh] overflow-hidden">
          <img
            src="/images/gatefold-pavilion.jpg"
            alt=""
            className="absolute inset-y-0 left-0 w-[200%] max-w-none h-full object-cover object-center blend-stationery opacity-95"
          />
          <div className="hidden lg:block absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#FAF6F0] via-[#FAF6F0]/70 to-transparent" />
        </div>

        {/* Flowing Silk Drape & Gold Filigree Trim */}
        <div className="absolute inset-y-4 left-4 right-0 border-y border-l border-gold-antique/35 rounded-l-2xl" />
        <div className="absolute top-0 left-6 sm:left-14">
          <HangingMughalLantern chainLength={54} delay={0.2} swayDegrees={3} />
        </div>
      </motion.div>

      {/* ====================================================================
          RIGHT FULL-VIEWPORT PALACE WING (50vw x 100dvh)
         ==================================================================== */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%' }}
        animate={{
          x: isParting ? '104%' : '0%',
          rotateY: isParting ? 14 : 0,
        }}
        transition={{ duration: 1.75, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'right center' }}
        className="absolute top-0 bottom-0 right-0 w-1/2 bg-[#FAF6F0] paper-texture border-l border-gold-antique/55 shadow-[-12px_0_45px_rgba(59,42,34,0.22)] overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 0% 48%, rgba(236, 212, 165, 0.42) 0%, rgba(250, 246, 240, 0.94) 78%)',
          }}
        />

        <RotatingMughalMandala
          duration={130}
          reverse
          className="absolute -right-36 top-1/2 -translate-y-1/2 w-[420px] h-[420px] opacity-25"
        />

        {/* Right Half of Seamless Full-Height Mughal Pavilion Artwork */}
        <div className="absolute inset-y-0 left-0 w-[50vw] lg:w-[42dvh] overflow-hidden">
          <img
            src="/images/gatefold-pavilion.jpg"
            alt=""
            className="absolute inset-y-0 right-0 w-[200%] max-w-none h-full object-cover object-center blend-stationery opacity-95"
          />
          <div className="hidden lg:block absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-[#FAF6F0] via-[#FAF6F0]/70 to-transparent" />
        </div>

        <div className="absolute inset-y-4 right-4 left-0 border-y border-r border-gold-antique/35 rounded-r-2xl" />
        <div className="absolute top-0 right-6 sm:right-14">
          <HangingMughalLantern chainLength={54} delay={1.1} swayDegrees={3} />
        </div>
      </motion.div>

      {/* ====================================================================
          CENTERPIECE TOP CREST, GOLD WAX SEAL & BOTTOM INVITATION CALLOUT
         ==================================================================== */}
      <div className="relative z-30 h-full w-full flex flex-col items-center justify-between py-8 sm:py-12 px-4">
        {/* Upper Monogram Header */}
        <motion.div
          animate={{ opacity: phase === 'closed' ? 1 : 0, y: phase === 'closed' ? 0 : -16 }}
          transition={{ duration: 0.45 }}
          className="text-center bg-ivory/80 backdrop-blur-sm px-6 py-2 rounded-full border border-gold-antique/40 shadow-sm"
        >
          <p className="font-display text-[11px] sm:text-xs uppercase tracking-[0.28em] text-gold-deep">
            Laiba Altaf &nbsp;&amp;&nbsp; Muhammad Ibrahim Khan
          </p>
        </motion.div>

        {/* Center Breaking Gold Wax Seal + Sparkle Burst */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative flex items-center justify-center pointer-events-auto"
        >
          <SealSparkleBurst active={phase !== 'closed'} />
          <WaxSeal
            isBreaking={phase !== 'closed'}
            onClick={handleEnter}
            disabled={phase !== 'closed'}
          />
        </div>

        {/* Bottom Prompt Pill */}
        <motion.div
          animate={{ opacity: phase === 'closed' ? 1 : 0, y: phase === 'closed' ? 0 : 18 }}
          transition={{ duration: 0.45 }}
          className="text-center bg-ivory/88 backdrop-blur-md px-7 py-4 rounded-2xl border border-gold-antique/45 shadow-[0_12px_32px_rgba(59,42,34,0.12)]"
        >
          <p className="font-serif text-xl sm:text-2xl md:text-[1.6rem] font-medium text-espresso">
            A Special Invitation Awaits
          </p>
          <motion.button
            type="button"
            onClick={handleEnter}
            disabled={phase !== 'closed'}
            animate={
              phase === 'closed' && !shouldReduceMotion
                ? { opacity: [0.68, 1, 0.68] }
                : { opacity: 0.9 }
            }
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-1 inline-flex items-center gap-2.5 py-1.5 px-3 font-display text-xs sm:text-sm uppercase tracking-[0.22em] text-gold-deep hover:text-espresso cursor-pointer focus:outline-none"
          >
            <span className="w-5 h-[1px] bg-gold-antique" aria-hidden="true" />
            Tap to Open Your Invitation
            <span className="w-5 h-[1px] bg-gold-antique" aria-hidden="true" />
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
};
