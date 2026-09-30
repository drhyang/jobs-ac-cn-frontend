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
  const [colour, setColour] = useState('#335c99');

  const words = useMemo<Word[]>(
    () =>
      WORDS.map((text, index) => ({
        text,
        x: [
          8, 62, 72, 18,
          84, 42, 68, 88,
          35, 5, 55, 78,
        ][index],
        y: [
          12, 10, 30, 78,
          45, 72, 18, 62,
          82, 55, 88, 75,
        ][index],
        size: [
          22, 36, 26, 20,
          28, 24, 18, 30,
          22, 18, 26, 24,
        ][index],
        delay: index * -3,
        duration: 28 + (index % 5) * 5,
        rotate: [-5, 4, -3, 6][index % 4],
        opacity: 0.035 + (index % 4) * 0.015,
      })),
    [],
  );

  useEffect(() => {
    const span = document.createElement('span');

    span.style.color = 'var(--foreground)';
    span.style.display = 'none';

    document.body.appendChild(span);

    const value = getComputedStyle(span).color;

    span.remove();

    if (value) {
      setColour(value);
    }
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
          className="absolute select-none whitespace-nowrap font-serif"
          style={{
            left: `${word.x}%`,
            top: `${word.y}%`,
            fontSize: `${word.size}px`,
            color: colour,
            opacity: word.opacity,
            transform: `rotate(${word.rotate}deg)`,
            animation: `academicFloat ${word.duration}s ease-in-out infinite`,
            animationDelay: `${word.delay}s`,
          }}
        >
          {word.text}
        </span>
      ))}

      <style jsx>{`
        @keyframes academicFloat {
          0% {
            translate: 0 0;
          }
          50% {
            translate: 12px -8px;
          }
          100% {
            translate: 0 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          span {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
