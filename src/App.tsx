import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FullScreenCurtainEntrance } from './components/fullpage/FullScreenCurtainEntrance';
import { AnimatedMughalCanvas } from './components/fullpage/AnimatedMughalCanvas';
import { FullPageHero } from './components/fullpage/FullPageHero';
import { FullPageEvents } from './components/fullpage/FullPageEvents';
import { FullPageClosing } from './components/fullpage/FullPageClosing';
import { MusicPlayer } from './components/MusicPlayer';
import CardViewApp from './v1-card-view/CardViewApp';

export const App: React.FC = () => {
  // Allow instant preview of the saved V1 Card View via ?version=card
  const isSavedCardVersion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('version') === 'card' || params.get('v') === '1';
  }, []);

  if (isSavedCardVersion) {
    return <CardViewApp />;
  }

  return <FullWebsiteExperience />;
};

const FullWebsiteExperience: React.FC = () => {
  const [hasInitiatedOpen, setHasInitiatedOpen] = useState(false);
  const [isEntranceMounted, setIsEntranceMounted] = useState(true);

  // Persistent Single-Play Background Wedding Song
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);

  useEffect(() => {
    if (isEntranceMounted) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isEntranceMounted]);

  const handleInitiateOpen = useCallback(() => {
    setHasInitiatedOpen(true);

    const audio = audioRef.current;
    if (audio && !audioUnavailable) {
      audio.loop = false;
      audio.volume = 0.85;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setHasEnded(false);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    }
  }, [audioUnavailable]);

  const handleCompleteOpen = useCallback(() => {
    setIsEntranceMounted(false);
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
          setIsPlaying(false);
          setHasEnded(true);
        }}
        onError={() => {
          setAudioUnavailable(true);
          setIsPlaying(false);
        }}
      />

      {/* Subtle Paper Grain + Multi-Layer Living Animated Mughal Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 stationery-noise"
      />
      <AnimatedMughalCanvas />

      {/* 1. Full-Viewport Royal Pavilion Curtain Entrance */}
      {isEntranceMounted && (
        <FullScreenCurtainEntrance
          onInitiateOpen={handleInitiateOpen}
          onCompleteOpen={handleCompleteOpen}
        />
      )}

      {/* Full-Width Single-Page Luxury Wedding Website */}
      <main
        aria-hidden={isEntranceMounted}
        className={`relative z-20 transition-opacity duration-700 ${
          hasInitiatedOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <FullPageHero isRevealed={!isEntranceMounted || hasInitiatedOpen} />
        <FullPageEvents />
        <FullPageClosing />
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
