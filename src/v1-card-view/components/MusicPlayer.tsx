import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  visible: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  hasEnded: boolean;
  isUnavailable: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
}

/**
 * Elegant floating antique-gold & warm-ivory music control pill.
 * Displays an animated 4-bar golden visualizer while the song is actively playing,
 * along with accessible Play/Pause and Mute/Unmute controls.
 */
export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  visible,
  isPlaying,
  isMuted,
  hasEnded,
  isUnavailable,
  onTogglePlay,
  onToggleMute,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (!visible || isUnavailable) return null;

  const visualizerActive = isPlaying && !isMuted;

  return (
    <motion.aside
      aria-label="Wedding Song Music Controls"
      initial={{ opacity: 0, y: 18, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-1.5 pl-3.5 pr-1.5 py-1 rounded-full bg-ivory-paper/95 backdrop-blur-md border border-gold-antique/70 shadow-[0_12px_32px_rgba(59,42,34,0.16),inset_0_0_0_2px_rgba(255,252,246,0.85)]"
    >
      {/* Subtle 4-bar Animated Golden Music Visualizer */}
      <div
        className="flex items-end gap-[3px] h-4 pr-1.5"
        aria-hidden="true"
        title={
          hasEnded
            ? 'Wedding song finished'
            : visualizerActive
              ? 'Wedding song playing'
              : 'Wedding song paused'
        }
      >
        {[
          { height: [4, 14, 6, 12, 4], duration: 1.05 },
          { height: [6, 16, 8, 15, 6], duration: 0.88 },
          { height: [5, 11, 15, 6, 5], duration: 1.18 },
          { height: [4, 13, 7, 10, 4], duration: 0.96 },
        ].map((bar, idx) => (
          <motion.span
            key={idx}
            animate={
              visualizerActive && !shouldReduceMotion
                ? { height: bar.height }
                : { height: visualizerActive ? 11 : 4 }
            }
            transition={
              visualizerActive && !shouldReduceMotion
                ? {
                    duration: bar.duration,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
                : { duration: 0.25 }
            }
            className="w-[2.5px] rounded-full bg-gradient-to-t from-gold-deep to-gold-foil"
          />
        ))}
      </div>

      <span className="hidden sm:inline font-serif italic text-sm text-espresso-muted pr-1 select-none">
        {hasEnded ? 'Song Ended' : isPlaying ? 'Wedding Song' : 'Paused'}
      </span>

      <span className="h-5 w-[1px] bg-gold-champagne/60" aria-hidden="true" />

      {/* Play / Pause Button (>= 44x44px accessible target) */}
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause wedding song' : 'Play wedding song'}
        title={isPlaying ? 'Pause' : 'Play'}
        className="w-11 h-11 rounded-full inline-flex items-center justify-center text-espresso hover:text-gold-deep hover:bg-gold-light/25 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep"
      >
        {isPlaying ? (
          <Pause className="w-4 h-4 fill-current" />
        ) : (
          <Play className="w-4 h-4 fill-current ml-0.5" />
        )}
      </button>

      {/* Mute / Unmute Button (>= 44x44px accessible target) */}
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute wedding song' : 'Mute wedding song'}
        title={isMuted ? 'Unmute' : 'Mute'}
        className="w-11 h-11 rounded-full inline-flex items-center justify-center text-espresso hover:text-gold-deep hover:bg-gold-light/25 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep"
      >
        {isMuted ? (
          <VolumeX className="w-4 h-4 text-blush-deep" />
        ) : (
          <Volume2 className="w-4 h-4" />
        )}
      </button>
    </motion.aside>
  );
};
