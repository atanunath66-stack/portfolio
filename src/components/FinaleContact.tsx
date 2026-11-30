import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import { CREATOR_INFO } from '../data/portfolioData';
import {
  hasValidationErrors,
  validateContactForm,
  type ContactFormErrors,
} from '../utils/portfolioLogic';

interface FinaleContactProps {
  resumeDownloaded: boolean;
  onDownloadResume: () => void;
  onReplayIntro: () => void;
  onSwitchProfile: () => void;
}

export function FinaleContact({
  resumeDownloaded,
  onDownloadResume,
  onReplayIntro,
  onSwitchProfile,
}: FinaleContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedNote, setSubmittedNote] = useState<{
    name: string;
    email: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm({ name, email, message });
    setErrors(validation);
    if (hasValidationErrors(validation)) {
      return;
    }
    setSubmittedNote({ name: name.trim(), email: email.trim() });
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CREATOR_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <footer
      id="contact"
      aria-label="Let's Connect — Contact and Social Links"
      className="scroll-mt-20 relative overflow-hidden border-t border-white/10 bg-[#050505] pt-24 pb-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(229, 9, 20, 0.22) 0%, rgba(5, 5, 5, 0) 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#E50914] uppercase">
            To Be Continued · {CREATOR_INFO.availability}
          </p>
          <h2 className="mt-3 font-display text-5xl font-bold tracking-[0.02em] text-white uppercase sm:text-6xl">
            {CREATOR_INFO.contactHeadline}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Open to software engineering internships, AI product collaborations, and open-source teams.
          </p>

          {/* Direct Requested CTA Links: Email me, LinkedIn, GitHub, Download Resume */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${CREATOR_INFO.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 whitespace-nowrap shrink-0"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Email Me
            </a>
            <a
              href={CREATOR_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-zinc-100 transition-colors hover:border-white/35 hover:bg-white/10 whitespace-nowrap shrink-0"
            >
              LinkedIn
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={CREATOR_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-zinc-100 transition-colors hover:border-white/35 hover:bg-white/10 whitespace-nowrap shrink-0"
            >
              GitHub
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#E50914] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#f6121d] whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              {resumeDownloaded ? 'Resume Downloaded' : 'Download Resume'}
            </button>
          </div>
        </div>

        {/* Contact Details + Validated Form */}
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-8 rounded-xl border border-white/10 bg-[#111114] p-6 sm:p-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-white uppercase">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Based in {CREATOR_INFO.location}. Reach out via email, phone, or social profiles.
              </p>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-5 text-xs">
                <div>
                  <span className="block text-zinc-500">Email</span>
                  <div className="mt-1 flex items-center gap-2">
                    <a
                      href={`mailto:${CREATOR_INFO.email}`}
                      className="font-mono text-zinc-200 hover:text-white"
                    >
                      {CREATOR_INFO.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex cursor-pointer items-center gap-1 rounded border border-white/15 px-2 py-1 text-[11px] font-medium text-zinc-300 transition-colors hover:border-white/35 hover:text-white"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-zinc-500">Phone</span>
                  <a
                    href={`tel:${CREATOR_INFO.phone.replace(/\s+/g, '')}`}
                    className="mt-1 inline-flex items-center gap-1.5 font-mono text-zinc-200 hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                    {CREATOR_INFO.phone}
                  </a>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <span className="block text-zinc-500">More Profiles</span>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-zinc-300">
                    <a
                      href={CREATOR_INFO.xUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      X ({CREATOR_INFO.xHandle})
                    </a>
                    <span aria-hidden="true" className="text-zinc-600">
                      ·
                    </span>
                    <a
                      href={CREATOR_INFO.devtoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      Dev.to
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/35 hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Replay Intro
              </button>

              <button
                type="button"
                onClick={onSwitchProfile}
                className="cursor-pointer rounded-md border border-white/15 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-white/35 hover:text-white whitespace-nowrap shrink-0"
              >
                Switch Profile
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submittedNote ? (
              <div
                role="status"
                data-testid="contact-confirmation"
                className="flex h-full flex-col items-start justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-6"
              >
                <p className="text-xs font-semibold tracking-[0.18em] text-emerald-300 uppercase">
                  Message Received
                </p>
                <h4 className="mt-2 font-display text-2xl font-bold text-white uppercase">
                  Thanks, {submittedNote.name}.
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  Your message from <span className="font-mono text-white">{submittedNote.email}</span> is noted. You can also reach me directly at{' '}
                  <a href={`mailto:${CREATOR_INFO.email}`} className="underline text-white">
                    {CREATOR_INFO.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedNote(null)}
                  className="mt-5 cursor-pointer rounded-md bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0a0a0c] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#E50914] focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0a0a0c] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#E50914] focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share an internship role, project idea, or collaboration note..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 w-full resize-none rounded-md border border-white/15 bg-[#0a0a0c] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#E50914] focus:outline-none"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#E50914] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#f6121d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Quiet Footer Credits */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row">
          <span>
            © 2026 {CREATOR_INFO.fullName} · {CREATOR_INFO.location}
          </span>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#home" className="transition-colors hover:text-zinc-200">
              Home
            </a>
            <a href="#projects" className="transition-colors hover:text-zinc-200">
              My Projects
            </a>
            <a href="#open-source" className="transition-colors hover:text-zinc-200">
              Open Source
            </a>
            <a href="#about" className="transition-colors hover:text-zinc-200">
              About
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
