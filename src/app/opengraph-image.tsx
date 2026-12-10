import { ImageResponse } from 'next/og';

export const alt = 'Pipkin — Everyday learning, at your own pace';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#F6F5F0',
          padding: '64px 72px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          color: '#202723',
        }}
      >
        {/* Top brand lockup */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#E6EEE7',
              borderRadius: 18,
              border: '3px solid #2E5A4B',
            }}
          >
            <svg width="52" height="52" viewBox="0 0 44 44" fill="none">
              <ellipse cx="22" cy="32.5" rx="11.5" ry="4" fill="#F0E3C8" stroke="#202723" strokeWidth="1.9" />
              <path d="M22 31V18.5" stroke="#202723" strokeWidth="2.2" strokeLinecap="round" />
              <path
                d="M22 23C16.5 23 12.5 19.8 12.5 15.2C17.2 15.2 21.2 18.1 22 23Z"
                fill="#2E5A4B"
                stroke="#202723"
                strokeWidth="2"
              />
              <path
                d="M22 19.5C27.2 19.5 31.5 16.2 31.5 11.5C26.5 11.5 22.8 14.5 22 19.5Z"
                fill="#5B8A72"
                stroke="#202723"
                strokeWidth="2"
              />
            </svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em' }}>Pipkin</span>
            <span style={{ fontSize: 20, color: '#535E57' }}>
              Everyday learning, at your own pace
            </span>
          </div>
        </div>

        {/* Editorial Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 960 }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              color: '#202723',
            }}
          >
            Calm, inclusive learning and speaking tiles for children.
          </div>
          <div style={{ fontSize: 26, color: '#535E57', lineHeight: 1.4 }}>
            Foundational concepts, step-by-step routines, picture communication, feelings, and
            everyday stories — with zero timers or scores.
          </div>
        </div>

        {/* Calm Natural Color Swatches Footer */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {[
            { label: 'Learn', bg: '#E6EEE7' },
            { label: 'Everyday Skills', bg: '#F0E3C8' },
            { label: 'Communication', bg: '#DFE9ED' },
            { label: 'Feelings', bg: '#EAD9D2' },
            { label: 'Stories', bg: '#E8EDE0' },
            { label: 'Play', bg: '#E9E6EE' },
          ].map((pill) => (
            <div
              key={pill.label}
              style={{
                background: pill.bg,
                border: '2px solid #D9DDD6',
                borderRadius: 12,
                padding: '10px 18px',
                fontSize: 20,
                fontWeight: 700,
                color: '#202723',
              }}
            >
              {pill.label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
