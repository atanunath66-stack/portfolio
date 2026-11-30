import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ORIGINALS,
  SKILLS,
  type SkillCategory,
  type SkillItem,
} from '../data/portfolioData';
import { getProjectsForSkill } from '../utils/portfolioLogic';

interface SkillUniverseProps {
  selectedSkillId: string | null;
  onSelectSkillFilter: (skillId: string | null) => void;
  onJumpToOriginals: () => void;
}

const CATEGORIES: SkillCategory[] = [
  'All',
  'Programming',
  'Frontend',
  'Backend & Database',
  'Tools',
  'Interests',
];

export function SkillUniverse({
  selectedSkillId,
  onSelectSkillFilter,
  onJumpToOriginals,
}: SkillUniverseProps) {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');
  const [inspectedSkill, setInspectedSkill] = useState<SkillItem>(SKILLS[0]);

  const visibleSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  const matchingProjects = getProjectsForSkill(ORIGINALS, inspectedSkill.id);

  const handleSkillClick = (skill: SkillItem) => {
    setInspectedSkill(skill);
    onSelectSkillFilter(selectedSkillId === skill.id ? null : skill.id);
  };

  return (
    <section
      id="skills"
      aria-label="Skills — Technology Collection"
      className="scroll-mt-20 border-t border-white/10 bg-[#0a0a0a] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#E50914] uppercase">
              Your Technology Collection
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl">
              My Skill Universe
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
              Technologies and focus areas I actively build with and can discuss deeply in technical interviews.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#161619] p-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {visibleSkills.map((skill, idx) => {
              const isInspected = inspectedSkill.id === skill.id;
              const isFiltering = selectedSkillId === skill.id;

              return (
                <motion.button
                  key={skill.id}
                  type="button"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.025, duration: 0.25 }}
                  onClick={() => handleSkillClick(skill)}
                  aria-pressed={isFiltering}
                  className={`group flex cursor-pointer flex-col justify-between rounded-xl border p-5 text-left transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isFiltering
                      ? 'border-[#E50914] bg-[#1a1113]'
                      : isInspected
                        ? 'border-white/30 bg-[#17171b]'
                        : 'border-white/10 bg-[#131316] hover:border-white/25'
                  }`}
                >
                  <div>
                    <span className="text-xs text-zinc-400">{skill.category}</span>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white uppercase">
                      {skill.name}
                    </h3>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                    {skill.projectIds.length}{' '}
                    {skill.projectIds.length === 1 ? 'related project' : 'related projects'}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Right Panel: Inspected Skill Card */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#141418] p-6 lg:col-span-4">
            <div>
              <span className="text-xs font-medium text-zinc-400">
                {inspectedSkill.category}
              </span>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-white uppercase">
                {inspectedSkill.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {inspectedSkill.summary}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-zinc-400 uppercase">
                  Applied In ({matchingProjects.length})
                </p>
                <ul className="mt-3 space-y-2.5">
                  {matchingProjects.map((project) => (
                    <li
                      key={project.id}
                      className="flex items-center justify-between gap-2 text-sm text-zinc-200"
                    >
                      <span className="font-medium">{project.title}</span>
                      <span className="font-mono text-xs text-zinc-400">
                        {project.index}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onSelectSkillFilter(inspectedSkill.id);
                  onJumpToOriginals();
                }}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#E50914] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#f6121d] whitespace-nowrap shrink-0"
              >
                Filter Matching Projects
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              {selectedSkillId && (
                <button
                  type="button"
                  onClick={() => onSelectSkillFilter(null)}
                  className="cursor-pointer rounded-md border border-white/15 px-3.5 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/35 hover:text-white whitespace-nowrap shrink-0"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
