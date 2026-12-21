import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Download,
  ExternalLink,
  FolderOpen,
  MessageSquare,
  Play,
  Search,
  Sparkles,
  X,
  Youtube,
} from 'lucide-react';
import { EditionConfig, VideoResource } from '../data/editions';
import { VideoThumbnail } from './VideoThumbnail';

interface EditionWorkspaceProps {
  edition: EditionConfig;
  onSwitchEdition: () => void;
  onDownloadHtml: () => void;
}

export function EditionWorkspace({
  edition,
  onSwitchEdition,
  onDownloadHtml,
}: EditionWorkspaceProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [resourceSearch, setResourceSearch] = useState('');
  const [activeVideo, setActiveVideo] = useState<VideoResource | null>(null);

  // Close overlays with ESC key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeVideo) setActiveVideo(null);
        else if (resourcesOpen) setResourcesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo, resourcesOpen]);

  // Lock body scroll when modal/drawer is open
  useEffect(() => {
    if (resourcesOpen || activeVideo) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [resourcesOpen, activeVideo]);

  // Subtle click sound matching original HTML UX (safe no-op if blocked)
  const playSoftClick = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(640, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(420, ctx.currentTime + 0.055);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.065);
    } catch {
      // Ignore audio restrictions silently
    }
  };

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return edition.videos;
    return edition.videos.filter((video) => {
      const epPadded = String(video.episode).padStart(2, '0');
      return (
        `episode ${epPadded}`.includes(q) ||
        `episode ${video.episode}`.includes(q) ||
        `video ${video.episode}`.includes(q) ||
        epPadded.includes(q) ||
        String(video.episode).includes(q)
      );
    });
  }, [edition.videos, searchQuery]);

  const filteredResources = useMemo(() => {
    const q = resourceSearch.trim().toLowerCase();
    if (!q) return edition.videos;
    return edition.videos.filter((video) => {
      const epPadded = String(video.episode).padStart(2, '0');
      return (
        `episode ${epPadded}`.includes(q) ||
        `episode ${video.episode}`.includes(q) ||
        `video ${video.episode}`.includes(q) ||
        epPadded.includes(q) ||
        String(video.episode).includes(q)
      );
    });
  }, [edition.videos, resourceSearch]);

  const openResources = () => {
    playSoftClick();
    setResourcesOpen(true);
  };

  const handleVideoClick = (video: VideoResource) => {
    playSoftClick();
    setActiveVideo(video);
  };

  return (
    <div className="relative min-h-screen flex flex-col z-10">
      {/* 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-sky-200/12 bg-[#04091a]/82 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            {edition.wordmarkFirst}{' '}
            <span className="text-sky-400">{edition.wordmarkAccent}</span>{' '}
            {edition.wordmarkLast}
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a
              href="#videos"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Videos
            </a>
            <button
              type="button"
              onClick={openResources}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Resources
            </button>
            <a
              href={edition.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Discord
            </a>
            <button
              type="button"
              onClick={() => {
                playSoftClick();
                onSwitchEdition();
              }}
              className="hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Switch Edition
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href={edition.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playSoftClick}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Youtube className="w-3.5 h-3.5" aria-hidden="true" />
              Subscribe
            </a>
          </div>
        </div>
      </header>

      {/* Atmospheric Alya Hero Banner */}
      <section className="relative overflow-hidden border-b border-sky-200/10">
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
          <div className="relative rounded-2xl overflow-hidden border border-sky-200/15 bg-[#071128] min-h-[340px] lg:min-h-[380px] flex items-center">
            <img
              src={edition.heroImage}
              alt={`${edition.name} winter banner`}
              className="absolute inset-0 w-full h-full object-cover object-right"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(4,9,26,0.96) 0%, rgba(4,9,26,0.88) 44%, rgba(4,9,26,0.38) 76%, rgba(4,9,26,0.22) 100%)',
              }}
            />
            <div className="relative z-10 max-w-xl p-8 sm:p-10 lg:p-12 animate-frost-in">
              <p className="text-xs font-medium tracking-wide text-sky-300 mb-3">
                {edition.id === 'ananya' ? `${edition.tagline} · Blue Edition` : `${edition.tagline} · Blue Winter Edition`}
              </p>
              <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-tight text-white leading-[1.08] text-balance">
                {edition.heroTitle}
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-200/90 max-w-lg">
                {edition.heroDescription}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={edition.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playSoftClick}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#5865F2] hover:bg-[#4752c4] transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  Join Discord
                </a>
                <a
                  href={edition.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playSoftClick}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-red-600 hover:bg-red-500 transition-colors whitespace-nowrap"
                >
                  <Youtube className="w-4 h-4" aria-hidden="true" />
                  Subscribe YouTube
                </a>
                <button
                  type="button"
                  onClick={openResources}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <FolderOpen className="w-4 h-4" aria-hidden="true" />
                  Video Resources
                </button>
              </div>
            </div>
          </div>

          {/* Unboxed Metadata Row */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-300">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-mono tabular-nums text-white">
                {edition.videos.length}{' '}
                {edition.videos.length === 1 ? 'Episode' : 'Episodes'}
              </span>
              <span className="text-slate-500" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {edition.videos.length} Resource{' '}
                {edition.videos.length === 1 ? 'Link' : 'Links'}
              </span>
              <span className="text-slate-500" aria-hidden="true">·</span>
              <span>{edition.name}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                playSoftClick();
                onSwitchEdition();
              }}
              className="inline-flex items-center gap-2 text-xs font-medium text-sky-300 hover:text-white transition-colors cursor-pointer md:hidden"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
              Switch Edition
            </button>
          </div>
        </div>
      </section>

      {/* Main Video Library */}
      <main id="videos" className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 lg:py-12">
        {edition.videos.length > 0 ? (
          <>
            {/* Controls Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                Episodes
              </h2>

              {/* Search Input */}
              <div className="relative w-full sm:w-72">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search episode number..."
                  aria-label="Search episode number"
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#0a1430] border border-sky-200/14 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Responsive Video Grid */}
            {filteredVideos.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredVideos.map((video) => (
                  <article
                    key={video.id}
                    className="group flex flex-col rounded-2xl overflow-hidden bg-[#0a1430]/90 border border-sky-200/12 hover:border-sky-400/45 transition-all duration-200 hover:-translate-y-1"
                  >
                    <button
                      type="button"
                      onClick={() => handleVideoClick(video)}
                      className="relative aspect-video w-full overflow-hidden bg-[#071128] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <VideoThumbnail
                        videoId={video.id}
                        episode={video.episode}
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#04091a]/75 via-[#04091a]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full bg-blue-600/90 text-white flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-200">
                          <Play className="w-5 h-5 fill-white ml-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </button>

                    <div className="flex flex-col flex-1 justify-between p-4">
                      <div>
                        <h3 className="font-mono text-sm font-semibold text-sky-300 tabular-nums">
                          Episode {String(video.episode).padStart(2, '0')}
                        </h3>
                      </div>

                      <div className="mt-4 pt-3 border-t border-sky-200/10 flex items-center justify-between gap-2 text-xs">
                        <button
                          type="button"
                          onClick={() => handleVideoClick(video)}
                          className="font-medium text-sky-300 hover:text-white transition-colors cursor-pointer"
                        >
                          Watch video
                        </button>
                        <a
                          href={video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={playSoftClick}
                          className="inline-flex items-center gap-1 font-medium text-slate-300 hover:text-sky-300 transition-colors"
                        >
                          Resources
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-sky-200/14 bg-[#0a1430]/75 p-12 text-center">
                <p className="text-base font-semibold text-white">No matching episodes found</p>
                <p className="mt-1.5 text-sm text-slate-300">
                  Try clearing your search to view all episodes.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  Clear Search
                </button>
              </div>
            )}
          </>
        ) : (
          /* Clean Empty State for ANANYA X CHEATS awaiting new videos */
          <div className="rounded-2xl border border-sky-200/15 bg-[#0a1430]/80 p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-sky-200/15 bg-[#071128]">
                <img
                  src={edition.cardImage}
                  alt="Ananya X Cheats artwork"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-xs font-medium text-sky-300 mb-3">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Ready for Upcoming Videos
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white">
                Ananya X Cheats Videos Coming Soon
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300 max-w-xl">
                This edition uses the exact same blue Alya theme, YouTube verification flow, video player, and resources panel. Send over your Ananya X Cheats YouTube links and resource URLs to fill this library immediately.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playSoftClick();
                    onSwitchEdition();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors cursor-pointer"
                >
                  <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
                  Explore Internal X Cheats (32 Videos)
                </button>
                <a
                  href={edition.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-sky-100 bg-sky-500/15 hover:bg-sky-500/25 border border-sky-300/25 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  Join Discord
                </a>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-sky-200/10 bg-[#04091a]/75">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            <span className="text-slate-200 font-medium">{edition.name}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{edition.tagline}</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onSwitchEdition}
              className="hover:text-sky-300 transition-colors cursor-pointer"
            >
              Switch Edition
            </button>
            <button
              type="button"
              onClick={onDownloadHtml}
              className="inline-flex items-center gap-1.5 text-sky-300 hover:text-white transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download HTML
            </button>
          </div>
        </div>
      </footer>

      {/* Video Lightbox Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04091a]/88 backdrop-blur-lg"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-4xl rounded-2xl overflow-hidden bg-[#0a1430] border border-sky-200/20 shadow-2xl animate-frost-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-sky-200/12">
              <div className="min-w-0">
                <h3 className="font-mono text-sm font-semibold text-sky-300 tabular-nums">
                  {edition.shortName} · Episode {String(activeVideo.episode).padStart(2, '0')}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-sky-400/15 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                title={`Episode ${String(activeVideo.episode).padStart(2, '0')}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 bg-[#08122b] border-t border-sky-200/10">
              <a
                href={`https://youtu.be/${activeVideo.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-200 hover:text-sky-300 transition-colors"
              >
                <Youtube className="w-4 h-4 text-red-500" aria-hidden="true" />
                Open on YouTube
              </a>
              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                Get Video Resource
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Video Resources Overlay */}
      {resourcesOpen && (
        <div className="fixed inset-0 z-40 flex flex-col bg-[#04091a]/96 backdrop-blur-xl animate-frost-in">
          <div className="sticky top-0 z-10 border-b border-sky-200/12 bg-[#071128]/95">
            <div className="max-w-5xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Video Resources
                </h2>
                <p className="text-xs text-slate-400">
                  {edition.name} ·{' '}
                  <span className="font-mono tabular-nums">{edition.videos.length}</span>{' '}
                  listed items
                </p>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                {edition.videos.length > 0 && (
                  <div className="relative flex-1 sm:w-64">
                    <Search
                      className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={resourceSearch}
                      onChange={(e) => setResourceSearch(e.target.value)}
                      placeholder="Filter resources..."
                      aria-label="Filter resources"
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#04091a] border border-sky-200/15 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400"
                    />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    playSoftClick();
                    setResourcesOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  Close
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="max-w-5xl mx-auto px-6 py-6">
              {edition.videos.length === 0 ? (
                <div className="rounded-2xl border border-sky-200/14 bg-[#0a1430]/80 p-12 text-center mt-8">
                  <FolderOpen
                    className="w-9 h-9 text-sky-400/80 mx-auto mb-3"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-bold text-white">
                    No Resources Yet for {edition.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 max-w-md mx-auto">
                    Download links will automatically show up here once videos are added to Ananya X Cheats.
                  </p>
                </div>
              ) : filteredResources.length === 0 ? (
                <div className="py-12 text-center text-sm text-slate-300">
                  No resources match &ldquo;{resourceSearch}&rdquo;.
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {filteredResources.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col sm:flex-row sm:items-center gap-4 p-3 rounded-xl bg-[#0a1430]/85 border border-sky-200/10 hover:border-sky-400/35 transition-colors"
                    >
                      <div className="w-full sm:w-40 aspect-video rounded-lg overflow-hidden bg-[#071128] shrink-0">
                        <VideoThumbnail
                          videoId={item.id}
                          episode={item.episode}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-mono text-sm font-semibold text-sky-300 tabular-nums">
                          Episode {String(item.episode).padStart(2, '0')}
                        </h3>
                        <a
                          href={`https://youtu.be/${item.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400 hover:text-sky-300 transition-colors"
                        >
                          <Youtube className="w-3.5 h-3.5" aria-hidden="true" />
                          Watch on YouTube
                        </a>
                      </div>

                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={playSoftClick}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        Resources
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
