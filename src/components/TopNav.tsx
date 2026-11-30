import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CREATOR_INFO } from '../data/portfolioData';

interface TopNavProps {
  onJumpToContact: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'My Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Open Source', href: '#open-source' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'About', href: '#about' },
] as const;

export function TopNav({ onJumpToContact }: TopNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-white/10 bg-[#0a0a0a]/95 backdrop-blur-md'
          : 'bg-gradient-to-b from-black/90 via-black/55 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#home"
          className="font-display text-2xl font-bold tracking-[0.12em] text-[#E50914] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white whitespace-nowrap shrink-0"
        >
          {CREATOR_INFO.brandWordmark}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 text-sm font-medium text-zinc-300 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJumpToContact}
            className="hidden cursor-pointer rounded-md bg-[#E50914] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#f6121d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:inline-flex whitespace-nowrap shrink-0"
          >
            Let&apos;s Connect
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-white/5 text-zinc-100 transition-colors hover:bg-white/10 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#0d0d0f] px-6 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-2.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-medium text-zinc-200 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onJumpToContact();
              }}
              className="mt-2 w-full rounded-md bg-[#E50914] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#f6121d]"
            >
              Let&apos;s Connect
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
