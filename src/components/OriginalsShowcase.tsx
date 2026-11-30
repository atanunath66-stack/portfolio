import { Bookmark, Check, ExternalLink, Play, X } from 'lucide-react';
import {
  ORIGINALS,
  SKILLS,
  type OriginalProject,
  type ProjectCategory,
} from '../data/portfolioData';
import { filterOriginals } from '../utils/portfolioLogic';
import { ResilientImage } from './ResilientImage';

interface OriginalsShowcaseProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
  selectedSkillId: string | null;
  onClearSkillFilter: () => void;
  onlyMyList: boolean;
  onToggleOnlyMyList: () => void;
  myListIds: string[];
  onToggleMyList: (projectId: string) => void;
  onSelectProject: (project: OriginalProject) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Featured', 'AI & Data', 'Experiments'];

export function OriginalsShowcase({
  activeCategory,
  onCategoryChange,
  selectedSkillId,
  onClearSkillFilter,
  onlyMyList,
  onToggleOnlyMyList,
  myListIds,
  onToggleMyList,
  onSelectProject,
}: OriginalsShowcaseProps) {
  const filteredProjects = filterOriginals(ORIGINALS, {
    category: activeCategory,
    skillId: selectedSkillId,
    onlyMyList,
    myListIds,
  });

  const activeSkillName = selectedSkillId
    ? SKILLS.find((s) => s.id === selectedSkillId)?.name ?? selectedSkillId
    : null;

  return (
    <section
      id="projects"
      aria-label="Featured Projects — Atanu Originals"
      className="scroll-mt-20 border-t border-white/10 bg-[#0d0d0f] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-zinc-300 uppercase">
              <span className="font-display text-base font-bold text-[#E50914]">A</span>
              <span>Featured Projects</span>
            </div>
            <h2 className="mt-1.5 font-display text-5xl font-bold tracking-tight text-white uppercase sm:text-6xl">
              My Originals
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm text-zinc-400">
              Products and experiments built from the ground up — from local restaurant discovery to multilingual voice AI for Indian shopkeepers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter projects by collection"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-[#151518] p-1"
            >
              {CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => onCategoryChange(category)}
                    className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[#E50914] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onToggleOnlyMyList}
              aria-pressed={onlyMyList}
              data-testid="my-list-filter-button"
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                onlyMyList
                  ? 'border-white bg-white text-zinc-950'
                  : 'border-white/15 bg-[#151518] text-zinc-200 hover:border-white/35'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              My List ({myListIds.length})
            </button>
          </div>
        </div>

        {activeSkillName && (
          <div className="mt-6 flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-[#141418] px-4 py-3 text-xs text-zinc-300">
            <span>
              Filtered by technology: <strong className="text-white">{activeSkillName}</strong> ({filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'project' : 'projects'})
            </span>
            <button
              type="button"
              onClick={onClearSkillFilter}
              className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-zinc-200 hover:text-white whitespace-nowrap shrink-0"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Clear filter
            </button>
          </div>
        )}

        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-xl border border-white/10 bg-[#131316] px-6 py-16 text-center">
            <h3 className="font-display text-2xl font-semibold text-white uppercase">
              No Projects Match This Filter
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              {onlyMyList
                ? 'Bookmark any project with My List to build your shortlist.'
                : 'Clear the active filter to browse all featured originals.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                onClearSkillFilter();
                if (onlyMyList) onToggleOnlyMyList();
              }}
              className="mt-6 cursor-pointer rounded-md bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div
            data-testid="originals-grid"
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {filteredProjects.map((project) => {
              const saved = myListIds.includes(project.id);
              return (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#141417] transition-transform duration-200 ease-out hover:-translate-y-1 hover:border-white/25"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Open details for ${project.title}`}
                    className="relative aspect-video w-full cursor-pointer overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <ResilientImage
                      src={project.posterImage ?? ''}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      fallbackLabel={project.title}
                      fallbackAccent={project.accentColor}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0d0d10] via-[#0d0d10]/50 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-zinc-300 uppercase">
                        <span className="font-mono text-[#E50914]">{project.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.status}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-zinc-300">
                        {project.subtitle}
                      </p>
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-sm leading-relaxed text-zinc-300">
                        {project.description}
                      </p>

                      <div className="mt-5 border-t border-white/10 pt-4 text-xs text-zinc-400">
                        <span className="font-semibold text-zinc-200">
                          {project.techOrFocusLabel}:{' '}
                        </span>
                        {project.techStack.join(' · ')}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-white px-4 py-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        Project Details
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/35 hover:text-white whitespace-nowrap shrink-0"
                      >
                        GitHub
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onToggleMyList(project.id)}
                        aria-pressed={saved}
                        aria-label={
                          saved
                            ? `Remove ${project.shortTitle} from My List`
                            : `Add ${project.shortTitle} to My List`
                        }
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3.5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          saved
                            ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/20'
                            : 'border-white/15 bg-white/5 text-zinc-200 hover:border-white/35 hover:bg-white/10'
                        }`}
                      >
                        {saved ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            In My List
                          </>
                        ) : (
                          <>
                            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                            My List
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
