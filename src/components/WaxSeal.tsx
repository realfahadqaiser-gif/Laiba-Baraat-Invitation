import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface WaxSealProps {
  isBreaking: boolean;
  onClick: () => void;
  disabled?: boolean;
}

/**
 * Embossed antique brushed-gold wax medallion matching the physical reference card:
 * - Organic hand-pressed golden wax outer rim with realistic 3D bevel highlights
 * - Debossed inner medallion circle
 * - Botanical olive/leaf sprigs curving along the upper-right and lower-left inner rim
 * - Calligraphic "Be Our Guest" script in the center
 * When clicked, fractures cleanly along a center wax seam into two separating halves.
 */
const SealMedallionFace: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center select-none">
    <svg
      viewBox="0 0 180 180"
      className="w-full h-full drop-shadow-[0_10px_22px_rgba(59,42,34,0.38)]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="waxOuterGold" cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#E6D2A2" />
          <stop offset="32%" stopColor="#C5A367" />
          <stop offset="68%" stopColor="#9A7840" />
          <stop offset="100%" stopColor="#6D5125" />
        </radialGradient>

        <linearGradient id="waxRimBevel" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#F5E6C2" />
          <stop offset="45%" stopColor="#B89558" />
          <stop offset="100%" stopColor="#63481F" />
        </linearGradient>

        <radialGradient id="waxInnerWell" cx="42%" cy="36%" r="65%">
          <stop offset="0%" stopColor="#D3B47A" />
          <stop offset="52%" stopColor="#AD8B50" />
          <stop offset="100%" stopColor="#816231" />
        </radialGradient>
      </defs>

      {/* Organic hand-poured circular wax rim */}
      <path
        d="M90 6 C116 5, 141 16, 157 35 C173 54, 176 78, 174 101 C172 126, 159 149, 138 162 C117 175, 92 176, 68 171 C43 166, 21 151, 11 127 C1 103, 4 74, 16 50 C28 26, 56 7, 90 6 Z"
        fill="url(#waxOuterGold)"
        stroke="url(#waxRimBevel)"
        strokeWidth="2.2"
      />

      {/* Raised outer wax cushion ring */}
      <circle
        cx="90"
        cy="90"
        r="73"
        fill="none"
        stroke="#F3E2BA"
        strokeOpacity="0.38"
        strokeWidth="3.2"
      />

      {/* Deep debossed inner stamp circle */}
      <circle
        cx="90"
        cy="90"
        r="65"
        fill="url(#waxInnerWell)"
        stroke="#5C421C"
        strokeOpacity="0.72"
        strokeWidth="1.8"
      />
      <circle
        cx="90"
        cy="90"
        r="62.5"
        fill="none"
        stroke="#ECD8AE"
        strokeOpacity="0.45"
        strokeWidth="1"
      />

      {/* Upper-right botanical olive/laurel sprig (matching reference wax seal) */}
      <g stroke="#4E3716" strokeWidth="1.5" strokeLinecap="round" fill="#5A401B" fillOpacity="0.55">
        <path d="M74 36 C98 33, 121 43, 134 63" fill="none" strokeWidth="1.6" />
        <path d="M84 35 C87 28, 94 28, 96 34 C91 36, 87 36, 84 35 Z" />
        <path d="M98 37 C103 31, 110 32, 110 38 C105 39, 101 39, 98 37 Z" />
        <path d="M112 43 C118 39, 124 41, 123 47 C118 47, 114 45, 112 43 Z" />
        <path d="M124 52 C131 50, 136 53, 133 59 C129 58, 126 55, 124 52 Z" />
        <path d="M90 36 C88 42, 82 44, 79 40 C83 37, 87 36, 90 36 Z" />
        <path d="M105 40 C102 46, 96 47, 94 43 C98 40, 102 40, 105 40 Z" />
        <path d="M118 48 C114 53, 108 53, 107 49 C111 47, 115 47, 118 48 Z" />
      </g>

      {/* Lower-left botanical olive/laurel sprig (matching reference wax seal) */}
      <g stroke="#4E3716" strokeWidth="1.5" strokeLinecap="round" fill="#5A401B" fillOpacity="0.55">
        <path d="M106 144 C82 147, 59 137, 46 117" fill="none" strokeWidth="1.6" />
        <path d="M96 145 C93 152, 86 152, 84 146 C89 144, 93 144, 96 145 Z" />
        <path d="M82 143 C77 149, 70 148, 70 142 C75 141, 79 141, 82 143 Z" />
        <path d="M68 137 C62 141, 56 139, 57 133 C62 133, 66 135, 68 137 Z" />
        <path d="M56 128 C49 130, 44 127, 47 121 C51 122, 54 125, 56 128 Z" />
        <path d="M90 144 C92 138, 98 136, 101 140 C97 143, 93 144, 90 144 Z" />
        <path d="M75 140 C78 134, 84 133, 86 137 C82 140, 78 140, 75 140 Z" />
        <path d="M62 132 C66 127, 72 127, 73 131 C69 133, 65 133, 62 132 Z" />
      </g>

      {/* Tilted calligraphic "Be Our Guest" embossed script */}
      <g transform="rotate(-14 90 90)">
        {/* Subtle champagne highlight under-stamp for 3D embossed realism */}
        <text
          x="90"
          y="75"
          textAnchor="middle"
          fill="#F4E2B9"
          fillOpacity="0.5"
          style={{ fontFamily: "'Great Vibes', cursive", fontSize: '33px' }}
        >
          Be
        </text>
        <text
          x="89"
          y="74"
          textAnchor="middle"
          fill="#4A3314"
          style={{ fontFamily: "'Great Vibes', cursive", fontSize: '33px' }}
        >
          Be
        </text>

        <text
          x="90"
          y="96"
          textAnchor="middle"
          fill="#F4E2B9"
          fillOpacity="0.45"
          style={{ fontFamily: "'Great Vibes', cursive", fontSize: '23px' }}
        >
          Our
        </text>
        <text
          x="89"
          y="95"
          textAnchor="middle"
          fill="#4A3314"
          style={{ fontFamily: "'Great Vibes', cursive", fontSize: '23px' }}
        >
          Our
        </text>

        <text
          x="90"
          y="121"
          textAnchor="middle"
          fill="#F4E2B9"
          fillOpacity="0.5"
          style={{ fontFamily: "'Great Vibes', cursive", fontSize: '32px' }}
        >
          Guest
        </text>
        <text
          x="89"
          y="120"
          textAnchor="middle"
          fill="#4A3314"
          style={{ fontFamily: "'Great Vibes', cursive", fontSize: '32px' }}
        >
          Guest
        </text>
      </g>
    </svg>
  </div>
);

export const WaxSeal: React.FC<WaxSealProps> = ({ isBreaking, onClick, disabled }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative z-30 flex items-center justify-center">
      {/* Subtle warm golden pulse halo behind intact seal */}
      {!isBreaking && !shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-full bg-gold-foil/25 blur-md"
          animate={{ scale: [0.96, 1.12, 0.96], opacity: [0.35, 0.68, 0.35] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      <motion.button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-label="Be Our Guest — Break wax seal to open wedding invitation"
        whileHover={!isBreaking && !shouldReduceMotion ? { scale: 1.05 } : undefined}
        whileTap={!isBreaking && !shouldReduceMotion ? { scale: 0.96 } : undefined}
        className="group relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-4 focus-visible:ring-offset-ivory disabled:cursor-default"
      >
        {!isBreaking ? (
          <div className="relative w-full h-full">
            <SealMedallionFace />
            {/* Subtle diagonal metallic shimmer on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1 rounded-full overflow-hidden"
            >
              <div className="w-full h-full -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            </div>
          </div>
        ) : (
          /* Breaking / Separating Wax Seal Animation (Left & Right jagged halves) */
          <div className="relative w-full h-full">
            {/* Golden fracture flash along the crack line */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.95, scaleY: 0.4 }}
              animate={{ opacity: 0, scaleY: 1.35, scaleX: 1.8 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="pointer-events-none absolute left-1/2 top-2 bottom-2 -translate-x-1/2 w-1.5 bg-gradient-to-b from-[#FFF7D6] via-[#E5C17B] to-[#FFF7D6] blur-[1px] z-20"
            />

            {/* Left fractured wax half */}
            <motion.div
              initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
              animate={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { x: -44, y: 12, rotate: -18, scale: 0.92, opacity: 0 }
              }
              transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
              style={{
                clipPath:
                  'polygon(0% 0%, 53% 0%, 48% 22%, 54% 44%, 47% 66%, 53% 84%, 49% 100%, 0% 100%)',
              }}
              className="absolute inset-0"
            >
              <SealMedallionFace />
            </motion.div>

            {/* Right fractured wax half */}
            <motion.div
              initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
              animate={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { x: 44, y: 14, rotate: 18, scale: 0.92, opacity: 0 }
              }
              transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
              style={{
                clipPath:
                  'polygon(53% 0%, 100% 0%, 100% 100%, 49% 100%, 53% 84%, 47% 66%, 54% 44%, 48% 22%)',
              }}
              className="absolute inset-0"
            >
              <SealMedallionFace />
            </motion.div>
          </div>
        )}
      </motion.button>
    </div>
  );
};
