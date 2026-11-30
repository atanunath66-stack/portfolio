import { Download, FileText } from 'lucide-react';
import {
  ASSETS,
  CREATOR_INFO,
  EDUCATION_TIMELINE,
  IDENTITY_HIGHLIGHTS,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface CreatorSpotlightProps {
  onOpenResumePreview: () => void;
  onDownloadResume: () => void;
}

export function CreatorSpotlight({
  onOpenResumePreview,
  onDownloadResume,
}: CreatorSpotlightProps) {
  return (
    <section
      id="about"
      aria-label="About Atanu Nath and Education"
      className="scroll-mt-20 border-t border-white/10 bg-[#0d0d0f] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Portrait Column */}
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-zinc-950 lg:col-span-5">
            <ResilientImage
              src={ASSETS.portrait}
              alt="Atanu Nath portrait"
              className="h-full min-h-[420px] w-full object-cover object-top"
              fallbackLabel="ATANU NATH"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
            />
            <div className="absolute right-6 bottom-6 left-6">
              <p className="text-xs font-medium text-zinc-300">
                {CREATOR_INFO.location}
              </p>
              <p className="mt-1 font-display text-2xl font-bold tracking-tight text-white uppercase">
                {CREATOR_INFO.fullName}
              </p>
              <p className="mt-1 text-xs text-zinc-300">
                {CREATOR_INFO.professionalTitle}
              </p>
            </div>
          </div>

          {/* Bio & Education Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#E50914] uppercase">
                About &amp; Education
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl">
                {CREATOR_INFO.tagline}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300">
                {CREATOR_INFO.heroDescription}
              </p>

              {/* Education Timeline */}
              <div className="mt-8 border-t border-white/10 pt-7">
                <h3 className="text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase">
                  Education
                </h3>
                <div className="mt-5 space-y-5">
                  {EDUCATION_TIMELINE.map((edu, index) => (
                    <div
                      key={edu.id}
                      className="rounded-xl border border-white/10 bg-[#141418] p-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-base font-semibold text-white">
                          0{index + 1}. {edu.degree}
                        </h4>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#E50914]">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-zinc-200">
                        {edu.institution}
                      </p>
                      <p className="mt-1 text-xs text-zinc-400">
                        {edu.location} · {edu.highlight}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download Resume
              </button>
              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/35 hover:text-white whitespace-nowrap shrink-0"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Preview Resume
              </button>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-10 lg:grid-cols-4">
          {IDENTITY_HIGHLIGHTS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/10 bg-[#131316] p-5"
            >
              <div className="font-display text-3xl font-bold tracking-tight tabular-nums text-white sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs text-zinc-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
