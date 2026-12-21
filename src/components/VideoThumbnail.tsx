import { useState } from 'react';
import { Film } from 'lucide-react';

interface VideoThumbnailProps {
  videoId: string;
  episode: number;
  className?: string;
}

export function VideoThumbnail({ videoId, episode, className = '' }: VideoThumbnailProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0d2252] via-[#09183b] to-[#04091a] text-sky-200 p-4 text-center ${className}`}
      >
        <Film className="w-7 h-7 text-sky-400/75 mb-2" aria-hidden="true" />
        <span className="font-mono text-xs font-medium text-sky-200 tabular-nums">
          Episode {String(episode).padStart(2, '0')}
        </span>
      </div>
    );
  }

  return (
    <img
      src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
      alt={`Episode ${String(episode).padStart(2, '0')} thumbnail`}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      onLoad={(e) => {
        // YouTube returns a 120x90 grey placeholder when a video thumbnail is unavailable
        if (e.currentTarget.naturalWidth <= 120 && e.currentTarget.naturalHeight <= 90) {
          setFailed(true);
        }
      }}
      className={className}
    />
  );
}
