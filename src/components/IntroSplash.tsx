import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ASSETS, CREATOR_INFO } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface IntroSplashProps {
  onComplete: () => void;
}

const LETTERS = CREATOR_INFO.brandWordmark.split('');

export function IntroSplash({ onComplete }: IntroSplashProps) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete();
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <section
      aria-label="Cinematic Portfolio Intro"
      data-testid="intro-splash"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#050505] px-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 42% at 50% 45%, rgba(229, 9, 20, 0.24) 0%, rgba(10, 10, 10, 0) 70%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-1 sm:gap-2"
        >
          {LETTERS.map((letter, idx) => {
            const centerOffset = idx - (LETTERS.length - 1) / 2;
            const translateY = Math.abs(centerOffset) * 3;
            const rotate = centerOffset * 1.4;
            return (
              <motion.span
                key={`${letter}-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: translateY, rotate }}
                transition={{
                  delay: 0.12 + idx * 0.08,
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display text-6xl font-bold tracking-[0.08em] text-[#E50914] sm:text-8xl md:text-9xl"
                style={{
                  textShadow: '0 10px 40px rgba(229, 9, 20, 0.45)',
                }}
              >
                {letter}
              </motion.span>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-6 h-44 w-36 overflow-hidden rounded-xl border border-white/15 sm:h-52 sm:w-44"
        >
          <ResilientImage
            src={ASSETS.portrait}
            alt="Atanu Nath in crimson blazer"
            className="h-full w-full object-cover object-top"
            fallbackLabel="ATANU"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.5 }}
          className="mt-5 text-xs font-medium tracking-[0.22em] text-zinc-300 uppercase"
        >
          {CREATOR_INFO.tagline}
        </motion.p>
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="absolute right-6 bottom-8 z-20 cursor-pointer rounded-md border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/40 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
      >
        Skip Intro
      </button>
    </section>
  );
}
