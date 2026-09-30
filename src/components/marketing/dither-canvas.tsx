'use client';

import { useEffect, useMemo, useState } from 'react';

import { cn } from '@/lib/utils';

const WORDS = [
  'Research',
  'University',
  'Scholar',
  'Professor',
  'Science',
  'Faculty',
  'Innovation',
  'Talent',
  'Knowledge',
  'Laboratory',
  'Education',
  'PhD',
];

type Word = {
  text: string;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  rotate: number;
  opacity: number;
};

export function DitherCanvas({
  className,
}: {
  className?: string;
}) {
  const [colour, setColour] = useState('rgb(40, 70, 110)');

  const [reducedMotion, setReducedMotion] = useState(false);

  const words = useMemo<Word[]>(
    () => [
      {
        text: 'Research',
        x: 8,
        y: 12,
        size: 24,
        delay: -5,
        duration: 42,
        rotate: -4,
        opacity: 0.05,
      },
      {
        text: 'University',
        x: 58,
        y: 8,
        size: 38,
        delay: -12,
        duration: 55,
        rotate: 3,
        opacity: 0.045,
      },
      {
        text: 'Scholar',
        x: 48,
        y: 62,
        size: 30,
        delay: -18,
        duration: 48,
        rotate: -3,
        opacity: 0.05,
      },
      {
        text: 'Professor',
        x: 72,
        y: 82,
        size: 28,
        delay: -8,
        duration: 50,
        rotate: 4,
        opacity: 0.045,
      },
      {
        text: 'Science',
        x: 82,
        y: 35,
        size: 26,
        delay: -20,
        duration: 44,
        rotate: -5,
        opacity: 0.05,
      },
      {
        text: 'Faculty',
        x: 2,
        y: 45,
        size: 20,
        delay: -15,
        duration: 38,
        rotate: 5,
        opacity: 0.04,
      },
      {
        text: 'Innovation',
        x: 62,
        y: 28,
        size: 22,
        delay: -25,
        duration: 46,
        rotate: -2,
        opacity: 0.045,
      },
      {
        text: 'Talent',
        x: 88,
        y: 15,
        size: 24,
        delay: -10,
        duration: 52,
        rotate: 3,
        opacity: 0.05,
      },
      {
        text: 'Knowledge',
        x: 38,
        y: 85,
        size: 22,
        delay: -22,
        duration: 45,
        rotate: -4,
        opacity: 0.04,
      },
      {
        text: 'Laboratory',
        x: 4,
        y: 78,
        size: 18,
        delay: -30,
        duration: 56,
        rotate: 3,
        opacity: 0.035,
      },
      {
        text: 'Education',
        x: 78,
        y: 60,
        size: 20,
        delay: -14,
        duration: 43,
        rotate: -3,
        opacity: 0.04,
      },
      {
        text: 'PhD',
        x: 52,
        y: 88,
        size: 26,
        delay: -35,
        duration: 60,
        rotate: 4,
        opacity: 0.045,
      },
    ],
    [],
  );

  useEffect(() => {
    // Resolve theme foreground colour
    const span = document.createElement('span');

    span.style.color = 'var(--foreground)';
    span.style.display = 'none';

    document.body.appendChild(span);

    const resolved = getComputedStyle(span).color;

    span.remove();

    if (resolved) {
      setColour(resolved);
    }

    // Reduced motion support
    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );

    setReducedMotion(media.matches);

    const listener = () => {
      setReducedMotion(media.matches);
    };

    media.addEventListener('change', listener);

    return () => {
      media.removeEventListener('change', listener);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        className,
      )}
    >
      {words.map((word) => (
        <span
          key={word.text}
          className="absolute select-none whitespace-nowrap"
          style={{
            left: `${word.x}%`,
            top: `${word.y}%`,
          }}
        >
          <span
            className="block font-serif"
            style={
              {
                color: colour,
                opacity: word.opacity,
                fontSize: `${word.size}px`,
                '--rotate': `${word.rotate}deg`,
                animation: reducedMotion
                  ? undefined
                  : `academicFloat ${word.duration}s ease-in-out infinite`,
                animationDelay: `${word.delay}s`,
              } as React.CSSProperties
            }
          >
            {word.text}
          </span>
        </span>
      ))}

      <style jsx>{`
        @keyframes academicFloat {
          0% {
            transform: translate3d(0, 0, 0)
              rotate(var(--rotate));
          }

          50% {
            transform: translate3d(18px, -12px, 0)
              rotate(var(--rotate));
          }

          100% {
            transform: translate3d(0, 0, 0)
              rotate(var(--rotate));
          }
        }
      `}</style>
    </div>
  );
}
