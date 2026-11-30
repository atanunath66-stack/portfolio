import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackAccent?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackAccent = '#E50914',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex items-center justify-center overflow-hidden bg-zinc-950 ${className}`}
        style={{
          backgroundImage: `radial-gradient(circle at 30% 25%, ${fallbackAccent}33, transparent 60%), linear-gradient(135deg, #16161a 0%, #09090b 100%)`,
        }}
      >
        <div className="px-4 text-center">
          <span className="font-display text-lg font-bold tracking-wider text-zinc-200 uppercase">
            {fallbackLabel ?? alt}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
