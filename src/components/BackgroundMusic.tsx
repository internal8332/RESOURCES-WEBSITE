import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const TRACK_URL = '/assets/aistudio/Golden_Brown_-_Stranglers__mp3.pm__930a9497.mp3';

export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const manuallyPausedRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.45;
    audio.loop = true;

    const tryPlay = async () => {
      if (manuallyPausedRef.current) return;
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    // Attempt autoplay immediately
    tryPlay();

    // If browser blocks autoplay, unlock seamlessly on first user gesture
    const handleFirstInteraction = () => {
      if (audio.paused && !manuallyPausedRef.current) {
        tryPlay();
      }
      if (!audio.paused) {
        window.removeEventListener('pointerdown', handleFirstInteraction);
        window.removeEventListener('keydown', handleFirstInteraction);
        window.removeEventListener('touchstart', handleFirstInteraction);
      }
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction);
    window.addEventListener('touchstart', handleFirstInteraction, { passive: true });

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
  }, []);

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!isPlaying) {
      manuallyPausedRef.current = false;
      audio.muted = false;
      setIsMuted(false);
      try {
        await audio.play();
      } catch {
        // Ignore if blocked
      }
      return;
    }

    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const activeSound = isPlaying && !isMuted;

  return (
    <>
      <audio ref={audioRef} src={TRACK_URL} loop preload="auto" playsInline />
      <button
        type="button"
        onClick={handleToggle}
        aria-label={activeSound ? 'Mute background music' : 'Play background music'}
        title={activeSound ? 'Mute Golden Brown' : 'Play Golden Brown'}
        className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0a1430]/90 hover:bg-[#0f1d42] border border-sky-300/25 hover:border-sky-400/55 text-xs font-medium text-sky-100 backdrop-blur-md shadow-lg transition-all duration-200 cursor-pointer whitespace-nowrap"
      >
        {activeSound ? (
          <Volume2 className="w-3.5 h-3.5 text-sky-400 shrink-0" aria-hidden="true" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
        )}
        <span>{activeSound ? 'Golden Brown' : isPlaying ? 'Muted' : 'Play Music'}</span>
      </button>
    </>
  );
}
