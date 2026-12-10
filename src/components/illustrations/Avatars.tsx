import React from 'react';
import type { AvatarKey } from '@/types';

export interface AvatarOption {
  key: AvatarKey;
  label: string;
  bg: string;
}

export const AVATAR_OPTIONS: AvatarOption[] = [
  { key: 'sprout', label: 'Little Sprout', bg: '#E6EEE7' },
  { key: 'fox', label: 'Meadow Fox', bg: '#EAD9D2' },
  { key: 'owl', label: 'Quiet Owl', bg: '#F0E3C8' },
  { key: 'boat', label: 'Paper Boat', bg: '#DFE9ED' },
  { key: 'sunflower', label: 'Sunflower', bg: '#F0E3C8' },
  { key: 'turtle', label: 'Pebble Turtle', bg: '#E6EEE7' },
  { key: 'cloud', label: 'Soft Cloud', bg: '#DFE9ED' },
  { key: 'robin', label: 'Garden Robin', bg: '#EAD9D2' },
];

export function LearnerAvatar({
  avatarKey,
  size = 56,
  className = '',
  decorative = true,
}: {
  avatarKey: AvatarKey;
  size?: number;
  className?: string;
  decorative?: boolean;
}) {
  const meta = AVATAR_OPTIONS.find((a) => a.key === avatarKey) ?? AVATAR_OPTIONS[0];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? 'true' : undefined}
      aria-label={decorative ? undefined : meta.label}
    >
      <rect x="2" y="2" width="60" height="60" rx="18" fill={meta.bg} stroke="#202723" strokeWidth="2.2" />
      {avatarKey === 'sprout' && (
        <>
          <ellipse cx="32" cy="48" rx="16" ry="5" fill="#C9B38C" stroke="#202723" strokeWidth="2" />
          <path d="M32 45V25" stroke="#202723" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M32 33C23 33 17 28 17 21C24 21 30 25 32 33Z" fill="#2E5A4B" stroke="#202723" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M32 28C41 28 47 23 47 16C40 16 34 20 32 28Z" fill="#5B8A72" stroke="#202723" strokeWidth="2.1" strokeLinejoin="round" />
        </>
      )}
      {avatarKey === 'fox' && (
        <>
          <path d="M18 18L26 26H16L18 18Z" fill="#C97B63" stroke="#202723" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M46 18L38 26H48L46 18Z" fill="#C97B63" stroke="#202723" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M16 26C16 22 23 20 32 20C41 20 48 22 48 26C48 39 40 48 32 48C24 48 16 39 16 26Z" fill="#D58A6E" stroke="#202723" strokeWidth="2.2" />
          <path d="M20 36C23 39 27 42 32 42C37 42 41 39 44 36C41 44 36 48 32 48C28 48 23 44 20 36Z" fill="#FFFFFF" stroke="#202723" strokeWidth="1.8" />
          <circle cx="25" cy="31" r="2.2" fill="#202723" />
          <circle cx="39" cy="31" r="2.2" fill="#202723" />
          <ellipse cx="32" cy="37" rx="3" ry="2.2" fill="#202723" />
        </>
      )}
      {avatarKey === 'owl' && (
        <>
          <path d="M20 23C20 17 25 14 32 14C39 14 44 17 44 23V43C44 47 39 50 32 50C25 50 20 47 20 43V23Z" fill="#A68B6B" stroke="#202723" strokeWidth="2.2" />
          <path d="M21 19L17 14L25 16" fill="#A68B6B" stroke="#202723" strokeWidth="2" strokeLinejoin="round" />
          <path d="M43 19L47 14L39 16" fill="#A68B6B" stroke="#202723" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="26" cy="27" r="5.5" fill="#FFFFFF" stroke="#202723" strokeWidth="2" />
          <circle cx="38" cy="27" r="5.5" fill="#FFFFFF" stroke="#202723" strokeWidth="2" />
          <circle cx="26" cy="27" r="2.2" fill="#202723" />
          <circle cx="38" cy="27" r="2.2" fill="#202723" />
          <path d="M32 30L29.5 34H34.5L32 30Z" fill="#D9A648" stroke="#202723" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M25 41C28 39 36 39 39 41" stroke="#F0E3C8" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {avatarKey === 'boat' && (
        <>
          <path d="M13 38H51L44 47H20L13 38Z" fill="#FFFFFF" stroke="#202723" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 16L44 38H32V16Z" fill="#2E5A4B" stroke="#202723" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 21L21 38H32V21Z" fill="#F0E3C8" stroke="#202723" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M12 51C17 49 22 53 27 51C32 49 37 53 42 51C47 49 50 51 52 51" stroke="#4B7A8C" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {avatarKey === 'sunflower' && (
        <>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="32"
              cy="17"
              rx="4.2"
              ry="7.5"
              fill="#E5B95C"
              stroke="#202723"
              strokeWidth="1.9"
              transform={`rotate(${deg} 32 32)`}
            />
          ))}
          <circle cx="32" cy="32" r="10.5" fill="#6E4E37" stroke="#202723" strokeWidth="2.2" />
          <circle cx="29" cy="30" r="1.4" fill="#F0E3C8" />
          <circle cx="35" cy="30" r="1.4" fill="#F0E3C8" />
          <circle cx="32" cy="35" r="1.4" fill="#F0E3C8" />
        </>
      )}
      {avatarKey === 'turtle' && (
        <>
          <circle cx="48" cy="35" r="5.5" fill="#8FB39B" stroke="#202723" strokeWidth="2.1" />
          <circle cx="50" cy="34" r="1.3" fill="#202723" />
          <path d="M16 41C16 29 24 22 33 22C42 22 45 30 45 41H16Z" fill="#2E5A4B" stroke="#202723" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M23 33H38M30 22V41" stroke="#E6EEE7" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="20" y="41" width="6" height="6" rx="2.5" fill="#8FB39B" stroke="#202723" strokeWidth="2" />
          <rect x="35" y="41" width="6" height="6" rx="2.5" fill="#8FB39B" stroke="#202723" strokeWidth="2" />
        </>
      )}
      {avatarKey === 'cloud' && (
        <>
          <path
            d="M19 43H46C50 43 53 40 53 36C53 32.3 50.2 29.4 46.6 29.1C45.3 23.8 40.5 20 34.8 20C29.4 20 24.9 23.5 23.3 28.4C18.5 28.9 14.8 32.8 14.8 37.6C14.8 40.6 16.6 43 19 43Z"
            fill="#FFFFFF"
            stroke="#202723"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="29" cy="34" r="1.8" fill="#202723" />
          <circle cx="39" cy="34" r="1.8" fill="#202723" />
          <path d="M32 37.5C33.3 38.8 34.7 38.8 36 37.5" stroke="#202723" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {avatarKey === 'robin' && (
        <>
          <ellipse cx="31" cy="36" rx="14" ry="11" fill="#6E5A4B" stroke="#202723" strokeWidth="2.2" />
          <path d="M22 36C22 42 27 46 34 46C38 46 41 44 42 41C38 35 28 33 22 36Z" fill="#C97B63" />
          <circle cx="38" cy="27" r="7.5" fill="#6E5A4B" stroke="#202723" strokeWidth="2.2" />
          <circle cx="40.5" cy="26" r="1.6" fill="#FFFFFF" />
          <path d="M45 27L51 29L45 31Z" fill="#D9A648" stroke="#202723" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M17 34L11 31L14 38Z" fill="#6E5A4B" stroke="#202723" strokeWidth="2" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}
