import { motion } from 'motion/react';
import { PROFILES, CREATOR_INFO, type ProfileId } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProfileGateProps {
  activeProfileId: ProfileId;
  onSelectProfile: (id: ProfileId) => void;
}

export function ProfileGate({ activeProfileId, onSelectProfile }: ProfileGateProps) {
  return (
    <section
      aria-label="Choose Viewer Profile"
      data-testid="profile-gate"
      className="flex min-h-screen flex-col items-center justify-center bg-[#0f0f0f] px-6 py-16"
    >
      <div className="mb-10 flex flex-col items-center text-center">
        <span className="font-display text-2xl font-bold tracking-[0.14em] text-[#E50914] uppercase">
          {CREATOR_INFO.brandWordmark}
        </span>
        <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
          Who&apos;s watching?
        </h1>
        <p className="mt-3 max-w-md text-sm text-zinc-400">
          Pick a viewing perspective to explore {CREATOR_INFO.fullName}&apos;s projects, skills, and open-source journey.
        </p>
      </div>

      <div className="grid w-full max-w-4xl grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
        {PROFILES.map((profile, idx) => {
          const isCurrent = profile.id === activeProfileId;
          return (
            <motion.button
              key={profile.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: idx * 0.08,
                duration: 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => onSelectProfile(profile.id)}
              aria-label={`Select ${profile.name} profile — ${profile.subtitle}`}
              className="group flex cursor-pointer flex-col items-center text-center focus-visible:outline-none"
            >
              <div
                className={`relative aspect-square w-full overflow-hidden rounded-xl border-2 transition-transform duration-200 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03] group-focus-visible:ring-2 group-focus-visible:ring-white ${
                  isCurrent
                    ? 'border-white/90 shadow-lg shadow-black/60'
                    : 'border-white/10 group-hover:border-white/80'
                }`}
              >
                {profile.avatarImage ? (
                  <>
                    <ResilientImage
                      src={profile.avatarImage}
                      alt={`${profile.name} portrait avatar`}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      fallbackLabel={profile.name}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
                    />
                  </>
                ) : (
                  <div
                    className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${profile.accentGradient}`}
                  >
                    <span className="font-display text-5xl font-bold tracking-tight text-white/95 sm:text-6xl">
                      {profile.monogram}
                    </span>
                  </div>
                )}
              </div>

              <span className="mt-4 text-base font-semibold text-zinc-200 transition-colors group-hover:text-white">
                {profile.name}
              </span>
              <span className="mt-1 text-xs text-zinc-400">
                {profile.subtitle}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-14 text-center text-xs text-zinc-500">
        {CREATOR_INFO.fullName} · {CREATOR_INFO.professionalTitle}
      </div>
    </section>
  );
}
