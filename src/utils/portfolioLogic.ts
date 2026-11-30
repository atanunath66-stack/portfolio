import {
  ACHIEVEMENTS,
  CREATOR_INFO,
  EDUCATION_TIMELINE,
  OPEN_SOURCE_COLLABORATORS,
  OPEN_SOURCE_CONTRIBUTIONS,
  ORIGINALS,
  PROFILES,
  SKILLS,
  type ContributionStatus,
  type OpenSourceContribution,
  type OriginalProject,
  type ProfileId,
  type ProjectCategory,
  type ViewerProfile,
} from '../data/portfolioData';

export interface ProjectFilterOptions {
  category: ProjectCategory;
  skillId: string | null;
  onlyMyList: boolean;
  myListIds: string[];
}

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function getPersonaProfile(profileId: ProfileId): ViewerProfile {
  return PROFILES.find((p) => p.id === profileId) ?? PROFILES[0];
}

export function filterOriginals(
  projects: OriginalProject[],
  options: ProjectFilterOptions
): OriginalProject[] {
  return projects.filter((project) => {
    if (options.category === 'Featured' && !project.featured) {
      return false;
    }
    if (
      options.category !== 'All' &&
      options.category !== 'Featured' &&
      project.category !== options.category
    ) {
      return false;
    }
    if (options.skillId && !project.skillIds.includes(options.skillId)) {
      return false;
    }
    if (options.onlyMyList && !options.myListIds.includes(project.id)) {
      return false;
    }
    return true;
  });
}

export function filterContributions(
  contributions: OpenSourceContribution[],
  statusFilter: 'All' | ContributionStatus
): OpenSourceContribution[] {
  if (statusFilter === 'All') return contributions;
  return contributions.filter((item) => item.status === statusFilter);
}

export function getProjectsForSkill(
  projects: OriginalProject[],
  skillId: string
): OriginalProject[] {
  return projects.filter((project) => project.skillIds.includes(skillId));
}

export function toggleMyListId(currentIds: string[], projectId: string): string[] {
  if (currentIds.includes(projectId)) {
    return currentIds.filter((id) => id !== projectId);
  }
  return [...currentIds, projectId];
}

export function parseMyListStorage(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(ORIGINALS.map((o) => o.id));
    return parsed.filter(
      (item): item is string => typeof item === 'string' && validIds.has(item)
    );
  } catch {
    return [];
  }
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildResumeText(): string {
  const lines: string[] = [
    `${CREATOR_INFO.fullName.toUpperCase()}`,
    `${CREATOR_INFO.professionalTitle}`,
    `${CREATOR_INFO.location} | ${CREATOR_INFO.email} | ${CREATOR_INFO.phone}`,
    `GitHub: ${CREATOR_INFO.githubUrl}`,
    `LinkedIn: ${CREATOR_INFO.linkedinUrl}`,
    `X: ${CREATOR_INFO.xHandle} | Dev.to: ${CREATOR_INFO.devtoHandle}`,
    '',
    'SUMMARY',
    CREATOR_INFO.heroDescription,
    '',
    'EDUCATION',
    ...EDUCATION_TIMELINE.map(
      (edu) => `- ${edu.degree} | ${edu.institution} (${edu.period}, ${edu.location})`
    ),
    '',
    'FEATURED PROJECTS',
    ...ORIGINALS.map(
      (proj) =>
        `- ${proj.title} — ${proj.subtitle}\n  ${proj.description}\n  ${proj.techOrFocusLabel}: ${proj.techStack.join(', ')}`
    ),
    '',
    'OPEN SOURCE CONTRIBUTIONS',
    ...OPEN_SOURCE_CONTRIBUTIONS.map(
      (oss) =>
        `- ${oss.project} (${oss.issueRef}) — ${oss.title} [${oss.status}]\n  ${oss.summary}\n  Link: ${oss.prOrIssueUrl}`
    ),
    `Collaborators: ${OPEN_SOURCE_COLLABORATORS.join(', ')}`,
    '',
    'SKILLS',
    `Programming: ${SKILLS.filter((s) => s.category === 'Programming').map((s) => s.name).join(', ')}`,
    `Frontend: ${SKILLS.filter((s) => s.category === 'Frontend').map((s) => s.name).join(', ')}`,
    `Backend & Database: ${SKILLS.filter((s) => s.category === 'Backend & Database').map((s) => s.name).join(', ')}`,
    `Tools: ${SKILLS.filter((s) => s.category === 'Tools').map((s) => s.name).join(', ')}`,
    `Interests: ${SKILLS.filter((s) => s.category === 'Interests').map((s) => s.name).join(', ')}`,
    '',
    'ACHIEVEMENTS',
    ...ACHIEVEMENTS.map((ach) => `- ${ach.title} (${ach.context})`),
  ];

  return lines.join('\n');
}
