import { useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Mail,
  Play,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  ASSETS,
  CREATOR_INFO,
  ORIGINALS,
  type OriginalProject,
  type ViewerProfile,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HeroBillboardProps {
  profile: ViewerProfile;
  resumeDownloaded: boolean;
  onExploreProjects: () => void;
  onDownloadResume: () => void;
  onConnect: () => void;
  onSwitchProfile: () => void;
  onSelectProject: (project: OriginalProject) => void;
}

export function HeroBillboard({
  profile,
  resumeDownloaded,
  onExploreProjects,
  onDownloadResume,
  onConnect,
  onSwitchProfile,
  onSelectProject,
}: HeroBillboardProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: 'left' | 'right') => {
    const el = carouselRef.current;
    if (!el) return;
    const distance = direction === 'left' ? -360 : 360;
    el.scrollBy({ left: distance, behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      aria-label="Featured Introduction"
      className="relative overflow-hidden bg-[#0a0a0a] pt-20"
    >
      {/* Subtle studio red ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 45% at 76% 28%, rgba(229, 9, 20, 0.16) 0%, rgba(10, 10, 10, 0) 68%)',
        }}
      />

      {/* Split Editorial Hero: guarantees portrait is 100% unobstructed on desktop and mobile */}
      <div className="relative z-10 mx-auto max-w-[1360px] px-6 pt-6 pb-14 lg:px-10 lg:pt-10 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait on mobile appears cleanly at top; on desktop anchors the right 5 columns */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] max-w-[340px] overflow-hidden rounded-2xl border border-white/10 bg-[#111114] shadow-2xl shadow-black/70 sm:max-w-[380px] lg:max-w-none">
              <ResilientImage
                src={ASSETS.portrait}
                alt="Atanu Nath studio portrait in burgundy blazer"
                className="h-full w-full object-cover object-top"
                fallbackLabel="ATANU NATH"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"
              />
              <div className="absolute right-5 bottom-5 left-5">
                <p className="font-mono text-[11px] tracking-[0.16em] text-zinc-300 uppercase">
                  {CREATOR_INFO.location}
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  {CREATOR_INFO.tagline}
                </p>
              </div>
            </div>
          </div>

          {/* Hero Copy Column */}
          <motion.div
            key={profile.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 lg:order-1 lg:col-span-7"
          >
            {/* Clean unboxed Netflix-style original kicker */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold tracking-[0.2em] text-zinc-300 uppercase">
              <span className="font-display text-lg font-bold text-[#E50914]">A</span>
              <span>{profile.heroKicker}</span>
            </div>

            <h1 className="mt-4 font-display text-4xl leading-[1.03] font-bold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl">
              {CREATOR_INFO.heroHeadline}
            </h1>

            {/* Clean unboxed metadata row */}
            <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-zinc-200">
              <span className="font-semibold text-emerald-400">
                {profile.matchScore}
              </span>
              <span aria-hidden="true" className="text-zinc-600">
                ·
              </span>
              <span>{CREATOR_INFO.identityLine}</span>
            </div>

            <p className="mt-2.5 text-xs tracking-wide text-zinc-400">
              {CREATOR_INFO.focusTracks.join(' · ')}
            </p>

            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-zinc-300 sm:text-base">
              {CREATOR_INFO.heroDescription}
            </p>

            {/* Requested 3 Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreProjects}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition-transform duration-150 hover:scale-[1.02] hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Explore My Projects
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#E50914] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#f6121d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {resumeDownloaded ? 'Resume Downloaded' : 'Download My Resume'}
              </button>

              <button
                type="button"
                onClick={onConnect}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-white/15 bg-zinc-900/80 px-5 py-3 text-sm font-semibold text-zinc-100 transition-colors duration-150 hover:border-white/35 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Let&apos;s Connect
              </button>
            </div>

            {/* Subtle persona lens switcher */}
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-5 text-xs text-zinc-400">
              <span>
                Viewing as <strong className="text-zinc-200">{profile.name}</strong> — {profile.heroNote}
              </span>
              <button
                type="button"
                onClick={onSwitchProfile}
                className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-zinc-200 underline underline-offset-4 transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                Switch Profile
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Horizontal Scrolling Project Collection Row with hover description reveal */}
      <div className="relative z-10 mx-auto max-w-[1360px] px-6 pb-16 lg:px-10">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
              {profile.continueLabel}
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Hover to preview descriptions · Click any project for full architecture & GitHub links
            </p>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollCarousel('left')}
              aria-label="Scroll featured projects left"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-white/35 hover:bg-white/10"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel('right')}
              aria-label="Scroll featured projects right"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-white/35 hover:bg-white/10"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          data-testid="horizontal-project-row"
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
        >
          {ORIGINALS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              aria-label={`Preview ${project.title} — ${project.subtitle}`}
              className="group relative flex w-[300px] shrink-0 snap-start cursor-pointer flex-col overflow-hidden rounded-xl border border-white/10 bg-[#141417] text-left transition-transform duration-200 ease-out hover:-translate-y-1 hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-[325px]"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
                <ResilientImage
                  src={project.posterImage ?? ''}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  fallbackLabel={project.title}
                  fallbackAccent={project.accentColor}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#141417] via-black/45 to-transparent"
                />

                {/* Hover overlay revealing full project description */}
                <div className="absolute inset-0 flex flex-col justify-end bg-black/80 p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <p className="text-xs leading-relaxed text-zinc-200">
                    {project.tagline}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                    <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                    Open Project Details
                  </span>
                </div>

                <div className="absolute top-3 left-3 font-mono text-[11px] font-semibold text-zinc-200">
                  {project.index} · {project.status}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-white uppercase">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">{project.subtitle}</p>
                </div>

                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between text-[11px] text-zinc-400">
                    <span className="truncate">{project.techStack.slice(0, 3).join(' · ')}</span>
                    <span className="font-mono tabular-nums text-zinc-300 shrink-0 pl-2">
                      {project.progress}%
                    </span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className="h-full rounded-full bg-[#E50914]"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
