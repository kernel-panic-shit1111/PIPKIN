import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#E6EEE7',
          borderRadius: 36,
          border: '8px solid #2E5A4B',
        }}
      >
        <svg width="128" height="128" viewBox="0 0 44 44" fill="none">
          <ellipse cx="22" cy="32.5" rx="11.5" ry="4" fill="#F0E3C8" stroke="#202723" strokeWidth="1.9" />
          <path d="M22 31V18.5" stroke="#202723" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M22 23C16.5 23 12.5 19.8 12.5 15.2C17.2 15.2 21.2 18.1 22 23Z"
            fill="#2E5A4B"
            stroke="#202723"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M22 19.5C27.2 19.5 31.5 16.2 31.5 11.5C26.5 11.5 22.8 14.5 22 19.5Z"
            fill="#5B8A72"
            stroke="#202723"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="15" cy="29" r="2" fill="#EAD9D2" stroke="#202723" strokeWidth="1.5" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
