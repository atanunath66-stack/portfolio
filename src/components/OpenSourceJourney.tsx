import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Users } from 'lucide-react';
import {
  OPEN_SOURCE_COLLABORATORS,
  OPEN_SOURCE_CONTRIBUTIONS,
  type ContributionStatus,
} from '../data/portfolioData';
import { filterContributions } from '../utils/portfolioLogic';

const STATUS_FILTERS: ('All' | ContributionStatus)[] = [
  'All',
  'Submitted',
  'In Progress',
  'Winner Recognition',
];

function getStatusAccent(status: ContributionStatus): string {
  switch (status) {
    case 'Submitted':
      return 'text-sky-400';
    case 'In Progress':
      return 'text-amber-400';
    case 'Winner Recognition':
      return 'text-emerald-400';
  }
}

export function OpenSourceJourney() {
  const [statusFilter, setStatusFilter] = useState<'All' | ContributionStatus>('All');
  const [expandedId, setExpandedId] = useState<string>(OPEN_SOURCE_CONTRIBUTIONS[0].id);

  const visibleItems = filterContributions(OPEN_SOURCE_CONTRIBUTIONS, statusFilter);

  return (
    <section
      id="open-source"
      aria-label="Open-Source Journey"
      className="scroll-mt-20 border-t border-white/10 bg-[#0d0d0f] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#E50914] uppercase">
              Open-Source Journey
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl">
              Beyond the Classroom – Building in Open Source
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Real upstream issues investigated and contributed to across production communities, with transparent status tracking for every contribution.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter open-source contributions by status"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#161619] p-1.5 sm:flex-nowrap shrink-0"
          >
            {STATUS_FILTERS.map((filter) => {
              const selected = statusFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setStatusFilter(filter)}
                  className={`cursor-pointer rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-[#E50914] text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Episode-style Contribution Rows */}
        <div className="mt-6 divide-y divide-white/10">
          {visibleItems.map((item) => {
            const isOpen = expandedId === item.id;
            return (
              <div key={item.id} className="py-5">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? '' : item.id)}
                    className="group flex flex-1 cursor-pointer items-start gap-5 rounded-lg p-2 text-left transition-colors hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span className="font-display text-3xl font-bold tabular-nums text-zinc-500 transition-colors group-hover:text-[#E50914]">
                      {item.number}
                    </span>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <h3 className="text-base font-semibold text-white sm:text-lg">
                          {item.project}
                        </h3>
                        <span aria-hidden="true" className="text-zinc-600">
                          ·
                        </span>
                        <span className="text-sm font-medium text-zinc-200">
                          {item.title}
                        </span>
                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-400">
                        <span className="font-mono text-zinc-300">{item.issueRef}</span>
                        <span aria-hidden="true" className="text-zinc-600">
                          ·
                        </span>
                        <span className={`font-semibold ${getStatusAccent(item.status)}`}>
                          Status: {item.status}
                        </span>
                      </div>

                      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-400">
                        {item.summary}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-3 pl-12 sm:pl-0 shrink-0">
                    <a
                      href={item.prOrIssueUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/35 hover:text-white whitespace-nowrap shrink-0"
                    >
                      {item.linkLabel}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? '' : item.id)}
                      aria-label={isOpen ? `Collapse ${item.project} notes` : `Expand ${item.project} notes`}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/10 text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
                    >
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="mt-3 ml-0 rounded-lg border border-white/10 bg-[#141417] p-5 sm:ml-14">
                    <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-300">
                      {item.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="mt-0.5 font-mono text-xs text-[#E50914]">
                            0{idx + 1}.
                          </span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Team Collaboration Callout */}
        <div className="mt-10 flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#131317] p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-200">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                Open-Source Team Collaboration
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                Building, reviewing issues, and growing together alongside{' '}
                <span className="font-medium text-zinc-200">
                  {OPEN_SOURCE_COLLABORATORS.slice(0, -1).join(', ')} and{' '}
                  {OPEN_SOURCE_COLLABORATORS[OPEN_SOURCE_COLLABORATORS.length - 1]}
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
