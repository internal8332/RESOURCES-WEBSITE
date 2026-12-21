import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Youtube } from 'lucide-react';
import { EditionConfig } from '../data/editions';

interface SubscribeGateProps {
  edition: EditionConfig;
  onComplete: () => void;
  onBack: () => void;
}

export function SubscribeGate({ edition, onComplete, onBack }: SubscribeGateProps) {
  const [clicked, setClicked] = useState(false);
  const [progressStarted, setProgressStarted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!clicked || progressStarted) return;
    const delayTimer = window.setTimeout(() => {
      setProgressStarted(true);
    }, 600);
    return () => window.clearTimeout(delayTimer);
  }, [clicked, progressStarted]);

  useEffect(() => {
    if (!progressStarted) return;
    const tick = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(tick);
          return 100;
        }
        return prev + 2;
      });
    }, 36);
    return () => window.clearInterval(tick);
  }, [progressStarted]);

  useEffect(() => {
    if (progress < 100) return;
    setDone(true);
    const redirectTimer = window.setTimeout(() => {
      onComplete();
    }, 650);
    return () => window.clearTimeout(redirectTimer);
  }, [progress, onComplete]);

  const statusText =
    progress < 30
      ? 'Loading...'
      : progress < 60
      ? 'Preparing Website...'
      : progress < 90
      ? 'Almost Ready...'
      : 'Entering Edition...';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#04091a]/80 backdrop-blur-xl">
      <div className="w-full max-w-md rounded-2xl bg-[#0a1430]/95 border border-sky-200/18 p-8 text-center shadow-2xl animate-frost-in">
        {/* Edition Avatar */}
        <div className="w-24 h-24 mx-auto mb-5 rounded-full overflow-hidden border-2 border-sky-400/50 bg-[#071128]">
          <img
            src={edition.avatarImage}
            alt={`${edition.name} avatar`}
            className="w-full h-full object-cover"
          />
        </div>

        <h2 className="font-display text-3xl font-bold tracking-tight text-white">
          {edition.wordmarkFirst}{' '}
          <span className="text-sky-400">{edition.wordmarkAccent}</span>{' '}
          {edition.wordmarkLast}
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-slate-300 max-w-sm mx-auto">
          {edition.gateGreeting}
        </p>

        {/* YouTube Action Link (same flow as original HTML) */}
        <div className="mt-6">
          <a
            href={edition.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setClicked(true)}
            className={`w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
              clicked
                ? 'bg-emerald-600/90 text-white cursor-default pointer-events-none'
                : 'bg-red-600 hover:bg-red-500 text-white hover:-translate-y-0.5'
            }`}
          >
            {clicked ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                Subscribed · Verified
              </>
            ) : (
              <>
                <Youtube className="w-4 h-4" aria-hidden="true" />
                Subscribe YouTube Channel
              </>
            )}
          </a>
        </div>

        {clicked && (
          <p className="mt-4 text-xs font-medium text-emerald-400">
            Step completed. Opening {edition.name}...
          </p>
        )}

        {progressStarted && (
          <div className="mt-5 text-left">
            <div className="w-full h-3 rounded-full bg-slate-800/90 overflow-hidden">
              <div
                className="h-full rounded-full progress-shimmer transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-xs">
              <span className="text-slate-300">{done ? 'Ready!' : statusText}</span>
              <span className="font-mono font-semibold text-sky-300 tabular-nums">
                {progress}%
              </span>
            </div>
          </div>
        )}

        {!progressStarted && (
          <button
            type="button"
            onClick={onBack}
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-300 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to edition menu
          </button>
        )}
      </div>
    </div>
  );
}
