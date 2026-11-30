import { ArrowUpRight } from 'lucide-react';
import { ACHIEVEMENTS, type AchievementItem } from '../data/portfolioData';

interface AchievementsSectionProps {
  onSelectAchievement: (item: AchievementItem) => void;
}

export function AchievementsSection({
  onSelectAchievement,
}: AchievementsSectionProps) {
  return (
    <section
      id="achievements"
      aria-label="Achievements and Recognition"
      className="scroll-mt-20 border-t border-white/10 bg-[#0a0a0a] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-amber-400 uppercase">
              Top Moments &amp; Recognition
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl">
              Achievements
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Academic foundations and verified open-source milestones earned along the way.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectAchievement(item)}
              aria-label={`Read achievement details: ${item.title}`}
              className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-amber-500/25 bg-[#12110e] p-6 text-left transition-transform duration-200 ease-out hover:-translate-y-1 hover:border-amber-400/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 85% 15%, rgba(234, 179, 8, 0.14), transparent 55%)',
              }}
            >
              <div>
                <div className="flex items-center justify-between text-xs text-amber-300/80">
                  <span className="font-mono tabular-nums">MILESTONE {item.index}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-amber-400/75 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-6">
                  <div className="font-display text-5xl font-bold tracking-tight tabular-nums text-amber-400">
                    {item.metric}
                  </div>
                  <div className="mt-1 font-mono text-xs font-medium tracking-[0.14em] text-amber-200/80 uppercase">
                    {item.metricLabel}
                  </div>
                </div>

                <h3 className="mt-5 text-lg font-semibold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-amber-500/15 pt-3.5 text-xs text-zinc-400">
                {item.context}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
