import React, { useCallback, useEffect, useRef, useState } from 'react';
import { GatefoldOpening } from './components/GatefoldOpening';
import { MainInvitation } from './components/MainInvitation';
import { EventsSection } from './components/EventsSection';
import { ClosingSection } from './components/ClosingSection';
import { MusicPlayer } from './components/MusicPlayer';
import { AmbientGoldParticles } from './components/FloatingParticles';
import { ParallaxWatermark } from './components/Ornaments';

export const App: React.FC = () => {
  const [hasInitiatedOpen, setHasInitiatedOpen] = useState(false);
  const [isCardOverlayMounted, setIsCardOverlayMounted] = useState(true);

  // Audio state (mounted once at root so scrolling never interrupts or restarts playback)
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);

  // Lock page scroll while the closed gatefold card covers the screen
  useEffect(() => {
    if (isCardOverlayMounted) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCardOverlayMounted]);

  // Called synchronously inside the visitor's wax-seal click/tap handler
  const handleInitiateOpen = useCallback(() => {
    setHasInitiatedOpen(true);

    const audio = audioRef.current;
    if (audio && !audioUnavailable) {
      audio.loop = false; // Strictly play once from beginning to end
      audio.volume = 0.85;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setHasEnded(false);
          })
          .catch(() => {
            // Browser blocked autoplay or asset missing — keep controls ready gracefully
            setIsPlaying(false);
          });
      }
    }
  }, [audioUnavailable]);

  const handleCompleteOpen = useCallback(() => {
    setIsCardOverlayMounted(false);
  }, []);

  const handleTogglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || audioUnavailable) return;

    if (audio.paused) {
      if (audio.ended) {
        audio.currentTime = 0;
      }
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasEnded(false);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [audioUnavailable]);

  const handleToggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || audioUnavailable) return;

    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  }, [audioUnavailable]);

  return (
    <div className="relative min-h-screen bg-ivory paper-texture text-espresso overflow-x-clip">
      {/* Persistent Single-Play Background Wedding Song */}
      <audio
        ref={audioRef}
        src="/wedding-song.mp3"
        preload="auto"
        loop={false}
        onPlay={() => {
          setIsPlaying(true);
          setHasEnded(false);
        }}
        onPause={() => {
          setIsPlaying(false);
        }}
        onEnded={() => {
          // Song finished playing once from beginning to end — do not restart or loop
          setIsPlaying(false);
          setHasEnded(true);
        }}
        onError={() => {
          setAudioUnavailable(true);
          setIsPlaying(false);
        }}
      />

      {/* Subtle Ambient Paper Noise & Parallax Botanical Watermarks */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 stationery-noise"
      />
      <ParallaxWatermark side="left" topOffsetClass="top-[18vh]" speed={65} />
      <ParallaxWatermark side="right" topOffsetClass="top-[52vh]" speed={80} />
      <AmbientGoldParticles count={15} />

      {/* 1. Interactive Closed Gatefold Wedding Card Overlay */}
      {isCardOverlayMounted && (
        <GatefoldOpening
          onInitiateOpen={handleInitiateOpen}
          onCompleteOpen={handleCompleteOpen}
        />
      )}

      {/* Main Single-Page Wedding Invitation Experience */}
      <main
        aria-hidden={isCardOverlayMounted}
        className={`relative z-20 transition-opacity duration-700 ${
          hasInitiatedOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* 2 & 3. Main Wedding Invitation & Celebrations Introduction */}
        <MainInvitation isRevealed={!isCardOverlayMounted || hasInitiatedOpen} />

        {/* 4. Baraat Ceremony + Schedule */}
        <EventsSection />

        {/* 6. Closing Message & Family Contact Information */}
        <ClosingSection />
      </main>

      {/* Persistent Floating Music Control */}
      <MusicPlayer
        visible={hasInitiatedOpen}
        isPlaying={isPlaying}
        isMuted={isMuted}
        hasEnded={hasEnded}
        isUnavailable={audioUnavailable}
        onTogglePlay={handleTogglePlay}
        onToggleMute={handleToggleMute}
      />
    </div>
  );
};

export default App;
