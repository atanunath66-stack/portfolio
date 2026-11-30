import { useCallback, useEffect, useState } from 'react';
import { type ProfileId, type ProjectCategory } from './data/portfolioData';
import {
  buildResumeText,
  getPersonaProfile,
  parseMyListStorage,
  toggleMyListId,
} from './utils/portfolioLogic';
import { IntroSplash } from './components/IntroSplash';
import { ProfileGate } from './components/ProfileGate';
import { TopNav } from './components/TopNav';
import { HeroBillboard } from './components/HeroBillboard';
import { OriginalsShowcase } from './components/OriginalsShowcase';
import { SkillUniverse } from './components/SkillUniverse';
import { OpenSourceJourney } from './components/OpenSourceJourney';
import { AchievementsSection } from './components/AchievementsSection';
import { CreatorSpotlight } from './components/CreatorSpotlight';
import { FinaleContact } from './components/FinaleContact';
import { DetailModal, type ActiveModalPayload } from './components/DetailModal';

type AppStage = 'intro' | 'profiles' | 'main';

const STORAGE_MY_LIST_KEY = 'atanu_portfolio_mylist_v2';
const STORAGE_PROFILE_KEY = 'atanu_portfolio_profile_v2';

function getInitialStage(): AppStage {
  if (typeof window === 'undefined') return 'main';
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') {
    return 'main';
  }
  if (params.get('stage') === 'profiles') {
    return 'profiles';
  }
  return 'intro';
}

function getInitialProfileId(): ProfileId {
  if (typeof window === 'undefined') return 'atanu';
  const stored = window.localStorage.getItem(STORAGE_PROFILE_KEY);
  if (
    stored === 'atanu' ||
    stored === 'recruiter' ||
    stored === 'developer' ||
    stored === 'explorer'
  ) {
    return stored;
  }
  return 'atanu';
}

export default function App() {
  const [stage, setStage] = useState<AppStage>(getInitialStage);
  const [profileId, setProfileId] = useState<ProfileId>(getInitialProfileId);
  const [myListIds, setMyListIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    return parseMyListStorage(window.localStorage.getItem(STORAGE_MY_LIST_KEY));
  });
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('All');
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [onlyMyList, setOnlyMyList] = useState(false);
  const [modalPayload, setModalPayload] = useState<ActiveModalPayload>(null);
  const [resumeDownloaded, setResumeDownloaded] = useState(false);

  const activeProfile = getPersonaProfile(profileId);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_MY_LIST_KEY, JSON.stringify(myListIds));
    } catch {
      // Ignore storage restrictions
    }
  }, [myListIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROFILE_KEY, profileId);
    } catch {
      // Ignore storage restrictions
    }
  }, [profileId]);

  const handleIntroComplete = useCallback(() => {
    setStage((current) => (current === 'intro' ? 'profiles' : current));
  }, []);

  const handleSelectProfile = useCallback((id: ProfileId) => {
    setProfileId(id);
    setStage('main');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleToggleMyList = useCallback((projectId: string) => {
    setMyListIds((prev) => toggleMyListId(prev, projectId));
  }, []);

  const handleDownloadResume = useCallback(() => {
    const content = buildResumeText();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Atanu_Nath_Resume.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setResumeDownloaded(true);
    window.setTimeout(() => setResumeDownloaded(false), 3000);
  }, []);

  const scrollToElement = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  if (stage === 'intro') {
    return <IntroSplash onComplete={handleIntroComplete} />;
  }

  if (stage === 'profiles') {
    return (
      <ProfileGate
        activeProfileId={profileId}
        onSelectProfile={handleSelectProfile}
      />
    );
  }

  return (
    <div
      data-testid="main-portfolio"
      data-profile={profileId}
      className="min-h-screen bg-[#0a0a0a] text-zinc-100"
    >
      <TopNav onJumpToContact={() => scrollToElement('contact')} />

      <main>
        <HeroBillboard
          profile={activeProfile}
          resumeDownloaded={resumeDownloaded}
          onExploreProjects={() => scrollToElement('projects')}
          onDownloadResume={handleDownloadResume}
          onConnect={() => scrollToElement('contact')}
          onSwitchProfile={() => setStage('profiles')}
          onSelectProject={(project) =>
            setModalPayload({ kind: 'project', project })
          }
        />

        <OriginalsShowcase
          activeCategory={projectCategory}
          onCategoryChange={setProjectCategory}
          selectedSkillId={selectedSkillId}
          onClearSkillFilter={() => setSelectedSkillId(null)}
          onlyMyList={onlyMyList}
          onToggleOnlyMyList={() => setOnlyMyList((prev) => !prev)}
          myListIds={myListIds}
          onToggleMyList={handleToggleMyList}
          onSelectProject={(project) =>
            setModalPayload({ kind: 'project', project })
          }
        />

        <SkillUniverse
          selectedSkillId={selectedSkillId}
          onSelectSkillFilter={setSelectedSkillId}
          onJumpToOriginals={() => scrollToElement('projects')}
        />

        <OpenSourceJourney />

        <AchievementsSection
          onSelectAchievement={(achievement) =>
            setModalPayload({ kind: 'achievement', achievement })
          }
        />

        <CreatorSpotlight
          onOpenResumePreview={() => setModalPayload({ kind: 'resume' })}
          onDownloadResume={handleDownloadResume}
        />
      </main>

      <FinaleContact
        resumeDownloaded={resumeDownloaded}
        onDownloadResume={handleDownloadResume}
        onReplayIntro={() => setStage('intro')}
        onSwitchProfile={() => setStage('profiles')}
      />

      <DetailModal
        payload={modalPayload}
        myListIds={myListIds}
        onToggleMyList={handleToggleMyList}
        onDownloadResume={handleDownloadResume}
        onClose={() => setModalPayload(null)}
        onJumpToContact={() => scrollToElement('contact')}
      />
    </div>
  );
}
