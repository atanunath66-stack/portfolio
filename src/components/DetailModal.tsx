import { useEffect, useState } from 'react';
import { Bookmark, Check, Download, ExternalLink, X } from 'lucide-react';
import {
  ASSETS,
  CREATOR_INFO,
  EDUCATION_TIMELINE,
  OPEN_SOURCE_CONTRIBUTIONS,
  ORIGINALS,
  type AchievementItem,
  type OriginalProject,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export type ActiveModalPayload =
  | { kind: 'project'; project: OriginalProject }
  | { kind: 'achievement'; achievement: AchievementItem }
  | { kind: 'resume' }
  | null;

interface DetailModalProps {
  payload: ActiveModalPayload;
  myListIds: string[];
  onToggleMyList: (projectId: string) => void;
  onDownloadResume: () => void;
  onClose: () => void;
  onJumpToContact: () => void;
}

export function DetailModal({
  payload,
  myListIds,
  onToggleMyList,
  onDownloadResume,
  onClose,
  onJumpToContact,
}: DetailModalProps) {
  const [projectTab, setProjectTab] = useState<'overview' | 'highlights'>('overview');

  useEffect(() => {
    setProjectTab('overview');
  }, [payload]);

  useEffect(() => {
    if (!payload) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [payload, onClose]);

  if (!payload) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Detail Viewer"
      data-testid="detail-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-white/15 bg-[#121215] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/75 text-white transition-colors hover:bg-white hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {payload.kind === 'project' && (() => {
          const { project } = payload;
          const isSaved = myListIds.includes(project.id);

          return (
            <div>
              <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
                <ResilientImage
                  src={project.posterImage ?? ''}
                  alt={project.title}
                  className="h-full w-full object-cover"
                  fallbackLabel={project.title}
                  fallbackAccent={project.accentColor}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#121215] via-[#121215]/45 to-transparent"
                />
                <div className="absolute right-6 bottom-6 left-6">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-zinc-300 uppercase">
                    <span className="font-mono text-[#E50914]">{project.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.status}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-300">{project.subtitle}</p>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-zinc-400">
                    <span className="font-semibold text-zinc-200">
                      {project.techOrFocusLabel}:{' '}
                    </span>
                    {project.techStack.join(' · ')}
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleMyList(project.id)}
                    aria-pressed={isSaved}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isSaved
                        ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                        : 'border-white/20 bg-white/5 text-white hover:bg-white/15'
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Saved in My List
                      </>
                    ) : (
                      <>
                        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                        Add to My List
                      </>
                    )}
                  </button>
                </div>

                <div
                  role="tablist"
                  aria-label="Project detail tabs"
                  className="mt-6 flex items-center gap-2 border-b border-white/10 pb-3"
                >
                  {(
                    [
                      { id: 'overview', label: 'Overview' },
                      { id: 'highlights', label: 'Key Highlights' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={projectTab === tab.id}
                      onClick={() => setProjectTab(tab.id)}
                      className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        projectTab === tab.id
                          ? 'bg-white text-zinc-950'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {projectTab === 'overview' && (
                  <div className="mt-5 space-y-4">
                    <p className="text-sm leading-relaxed text-zinc-200 sm:text-base">
                      {project.description}
                    </p>
                    <p className="text-xs text-zinc-400">{project.repoStatusNote}</p>
                  </div>
                )}

                {projectTab === 'highlights' && (
                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-zinc-200">
                    {project.highlights.map((line, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="font-mono text-xs text-[#E50914] pt-0.5">
                          0{idx + 1}.
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200"
                  >
                    View on GitHub
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToContact();
                    }}
                    className="cursor-pointer rounded-md bg-[#E50914] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#f6121d]"
                  >
                    Ask About This Build
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="cursor-pointer rounded-md border border-white/15 px-4 py-2.5 text-xs font-medium text-zinc-300 hover:border-white/35 hover:text-white"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          );
        })()}

        {payload.kind === 'achievement' && (
          <div className="p-6 sm:p-8">
            <p className="font-mono text-xs tracking-[0.18em] text-amber-400 uppercase">
              Milestone {payload.achievement.index} · {payload.achievement.context}
            </p>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-5xl font-bold tabular-nums text-amber-400">
                {payload.achievement.metric}
              </span>
              <span className="font-mono text-xs tracking-[0.14em] text-amber-200/80 uppercase">
                {payload.achievement.metricLabel}
              </span>
            </div>
            <h3 className="mt-4 font-display text-3xl font-bold text-white uppercase">
              {payload.achievement.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {payload.achievement.summary}
            </p>
            <div className="mt-6 rounded-lg border border-amber-500/25 bg-amber-500/10 p-4 text-sm text-amber-100">
              {payload.achievement.details}
            </div>
          </div>
        )}

        {payload.kind === 'resume' && (
          <div>
            <div className="flex flex-col gap-5 border-b border-white/10 bg-[#16161a] p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-white/15">
                <ResilientImage
                  src={ASSETS.portrait}
                  alt="Atanu Nath"
                  className="h-full w-full object-cover object-top"
                  fallbackLabel="AN"
                />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#E50914] uppercase">
                  Resume Summary · {CREATOR_INFO.availability}
                </p>
                <h3 className="mt-1 font-display text-3xl font-bold text-white uppercase">
                  {CREATOR_INFO.fullName}
                </h3>
                <p className="mt-1 text-xs text-zinc-300">
                  {CREATOR_INFO.professionalTitle} · {CREATOR_INFO.location}
                </p>
                <p className="mt-1 font-mono text-xs text-zinc-400">
                  {CREATOR_INFO.email} · {CREATOR_INFO.phone}
                </p>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div>
                <h4 className="text-xs font-semibold tracking-[0.16em] text-zinc-400 uppercase">
                  Education
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-zinc-200">
                  {EDUCATION_TIMELINE.map((edu) => (
                    <li key={edu.id}>
                      <strong className="text-white">{edu.degree}</strong> — {edu.institution}{' '}
                      <span className="font-mono text-xs text-zinc-400">
                        ({edu.period})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-[0.16em] text-zinc-400 uppercase">
                  Featured Projects
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-zinc-200">
                  {ORIGINALS.map((proj) => (
                    <li key={proj.id}>
                      <strong className="text-white">{proj.title}</strong> — {proj.subtitle}{' '}
                      <span className="text-xs text-zinc-400">
                        ({proj.techStack.join(', ')})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-[0.16em] text-zinc-400 uppercase">
                  Open Source
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-zinc-200">
                  {OPEN_SOURCE_CONTRIBUTIONS.map((oss) => (
                    <li key={oss.id}>
                      <strong className="text-white">{oss.project}</strong> ({oss.issueRef}) —{' '}
                      {oss.title}{' '}
                      <span className="font-mono text-xs text-zinc-400">
                        [{oss.status}]
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#E50914] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#f6121d]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download Resume (.txt)
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-md border border-white/15 px-4 py-2.5 text-xs font-medium text-zinc-300 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
