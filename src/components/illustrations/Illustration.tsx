import React from 'react';
import { renderAreaOrAcademicArt } from './AreaAndAcademicArt';
import { renderRoutineOrStoryArt } from './RoutineAndStoryArt';
import { renderSymbolOrFeelingArt } from './SymbolAndFeelingArt';

interface IllustrationProps {
  name: string;
  alt: string;
  className?: string;
  decorative?: boolean;
}

export function Illustration({
  name,
  alt,
  className = 'w-full h-auto',
  decorative = false,
}: IllustrationProps) {
  const art =
    renderAreaOrAcademicArt(name) ??
    renderRoutineOrStoryArt(name) ??
    renderSymbolOrFeelingArt(name) ?? (
      <g>
        <rect x="30" y="30" width="180" height="120" rx="18" fill="#E6EEE7" stroke="#202723" strokeWidth="2.4" />
        <circle cx="120" cy="90" r="24" fill="#2E5A4B" />
      </g>
    );

  return (
    <svg
      viewBox="0 0 240 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? 'true' : undefined}
      aria-label={decorative ? undefined : alt}
    >
      {art}
    </svg>
  );
}
