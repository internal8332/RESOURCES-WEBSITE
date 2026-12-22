import { ArrowRight, Download } from 'lucide-react';
import { EDITIONS, EditionId } from '../data/editions';

interface EditionLauncherProps {
  onSelectEdition: (id: EditionId) => void;
  onDownloadHtml: () => void;
}

export function EditionLauncher({ onSelectEdition, onDownloadHtml }: EditionLauncherProps) {
  const orderedEditions = [EDITIONS.ananya, EDITIONS.internal];

  return (
    <div className="relative min-h-screen flex flex-col z-10">
      {/* Subtle neutral sapphire atmospheric backdrop */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(920px 520px at 22% 18%, rgba(56,189,248,0.16), transparent 62%), radial-gradient(920px 520px at 78% 22%, rgba(37,99,235,0.22), transparent 62%)',
        }}
      />

      {/* Simple clean top bar */}
      <header className="w-full border-b border-sky-200/10 bg-[#04091a]/65 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <span className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
            X Cheats <span className="text-sky-400">Hub</span>
          </span>
          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-300">
            <button
              type="button"
              onClick={() => onSelectEdition('ananya')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ananya X Cheats
            </button>
            <button
              type="button"
              onClick={() => onSelectEdition('internal')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Internal X Cheats
            </button>
          </nav>
          <button
            type="button"
            onClick={onDownloadHtml}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-sky-100 bg-sky-500/15 hover:bg-sky-500/25 border border-sky-300/25 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Download HTML
          </button>
        </div>
      </header>

      {/* Main dual-menu launcher */}
      <main className="flex-1 flex flex-col justify-center max-w-5xl w-full mx-auto px-6 py-12 lg:py-16">
        <div className="text-center max-w-2xl mx-auto mb-10 animate-frost-in">
          <p className="text-xs font-medium tracking-wide text-sky-300 mb-3">
            Blue Winter Series Hub
          </p>
          <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold tracking-tight text-white leading-[1.1] text-balance">
            Choose Your Edition to Continue
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-300 max-w-xl mx-auto">
            Select Ananya X Cheats or Internal X Cheats to enter the video library and downloadable panel resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch animate-frost-in">
          {orderedEditions.map((edition) => {
            const isInternal = edition.id === 'internal';
            return (
              <div
                key={edition.id}
                onClick={() => onSelectEdition(edition.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectEdition(edition.id);
                  }
                }}
                className="group relative flex flex-col h-full rounded-2xl overflow-hidden bg-[#0a1430]/90 border border-sky-200/15 hover:border-sky-400/55 transition-all duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {/* Artwork */}
                <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden bg-[#071128]">
                  <img
                    src={edition.cardImage}
                    alt={`${edition.name} character artwork`}
                    className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(4,9,26,0.06) 0%, rgba(4,9,26,0.28) 55%, rgba(10,20,48,0.98) 100%)',
                    }}
                  />
                </div>

                {/* Card Copy & Action */}
                <div className="flex flex-col flex-1 justify-between p-6 pt-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-sky-300/90 mb-2">
                      <span>{edition.tagline}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-mono">
                        {edition.videos.length > 0
                          ? `${edition.videos.length} Videos`
                          : 'Coming Soon'}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                      {edition.wordmarkFirst}{' '}
                      <span className="text-sky-400">{edition.wordmarkAccent}</span>{' '}
                      {edition.wordmarkLast}
                    </h2>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {isInternal
                        ? 'Full existing archive with all 32 panel making videos and direct resource download links.'
                        : 'Dedicated edition for upcoming Ananya X Cheats videos and matching resource downloads.'}
                    </p>
                  </div>

                  <div className="mt-6">
                    <span
                      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                        isInternal
                          ? 'bg-blue-600 text-white group-hover:bg-blue-500'
                          : 'bg-sky-500/20 text-sky-100 border border-sky-300/30 group-hover:bg-sky-500 group-hover:text-white group-hover:border-sky-400'
                      }`}
                    >
                      Continue with {edition.name}
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <footer className="border-t border-sky-200/10 py-5 px-6 text-center text-xs text-slate-400">
        <span>Internal X Cheats &amp; Ananya X Cheats</span>
        <span className="mx-2" aria-hidden="true">·</span>
        <span>Alya Blue Edition</span>
      </footer>
    </div>
  );
}
