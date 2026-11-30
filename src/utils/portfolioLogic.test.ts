import test from 'node:test';
import assert from 'node:assert/strict';
import { OPEN_SOURCE_CONTRIBUTIONS, ORIGINALS } from '../data/portfolioData';
import {
  buildResumeText,
  filterContributions,
  filterOriginals,
  getPersonaProfile,
  getProjectsForSkill,
  hasValidationErrors,
  parseMyListStorage,
  toggleMyListId,
  validateContactForm,
} from './portfolioLogic';

test('getPersonaProfile returns requested persona and falls back safely', () => {
  const recruiter = getPersonaProfile('recruiter');
  assert.equal(recruiter.id, 'recruiter');
  assert.equal(recruiter.matchScore, 'Internship Ready');

  const developer = getPersonaProfile('developer');
  assert.equal(developer.monogram, '</>');
});

test('filterOriginals filters by Featured, category, skillId, and My List accurately', () => {
  const featuredOnly = filterOriginals(ORIGINALS, {
    category: 'Featured',
    skillId: null,
    onlyMyList: false,
    myListIds: [],
  });
  assert.deepEqual(
    featuredOnly.map((p) => p.id),
    ['zaikya', 'awaazsaathi']
  );

  const firebaseProjects = filterOriginals(ORIGINALS, {
    category: 'All',
    skillId: 'firebase',
    onlyMyList: false,
    myListIds: [],
  });
  assert.deepEqual(
    firebaseProjects.map((p) => p.id),
    ['zaikya', 'awaazsaathi']
  );

  const savedOnly = filterOriginals(ORIGINALS, {
    category: 'All',
    skillId: null,
    onlyMyList: true,
    myListIds: ['drishti-ai'],
  });
  assert.deepEqual(
    savedOnly.map((p) => p.id),
    ['drishti-ai']
  );
});

test('filterContributions filters open-source entries transparently by status', () => {
  const submitted = filterContributions(OPEN_SOURCE_CONTRIBUTIONS, 'Submitted');
  assert.equal(submitted.length, 2);
  assert.ok(submitted.every((c) => c.status === 'Submitted'));

  const inProgress = filterContributions(OPEN_SOURCE_CONTRIBUTIONS, 'In Progress');
  assert.equal(inProgress.length, 1);
  assert.equal(inProgress[0].project, 'CircuitVerse');
});

test('getProjectsForSkill cross-references authentic projects for a skill', () => {
  const reactProjects = getProjectsForSkill(ORIGINALS, 'react');
  assert.deepEqual(
    reactProjects.map((p) => p.id),
    ['zaikya', 'drishti-ai']
  );
});

test('toggleMyListId and parseMyListStorage handle valid and corrupt data', () => {
  const added = toggleMyListId([], 'zaikya');
  assert.deepEqual(added, ['zaikya']);
  const removed = toggleMyListId(added, 'zaikya');
  assert.deepEqual(removed, []);

  assert.deepEqual(parseMyListStorage('["zaikya","unknown-id",123]'), ['zaikya']);
  assert.deepEqual(parseMyListStorage('not-json'), []);
  assert.deepEqual(parseMyListStorage(null), []);
});

test('validateContactForm rejects empty or invalid input and accepts valid messages', () => {
  const emptyErrors = validateContactForm({ name: '', email: '', message: '' });
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);

  const validErrors = validateContactForm({
    name: 'Priya Sharma',
    email: 'priya@techcorp.in',
    message: 'We would love to discuss a Summer Software Engineering Internship.',
  });
  assert.equal(hasValidationErrors(validErrors), false);
});

test('buildResumeText includes Atanu Nath authentic details, projects, and open-source PRs', () => {
  const resume = buildResumeText();
  assert.ok(resume.includes('ATANU NATH'));
  assert.ok(resume.includes('Tumkur, Karnataka, India'));
  assert.ok(resume.includes('ZAikya'));
  assert.ok(resume.includes('AwaazSaathi'));
  assert.ok(resume.includes('Rocket.Chat (Issue #43588)'));
  assert.ok(resume.includes('Hacktoberfest 2026 Winner'));
  assert.ok(resume.includes('94%'));
});
