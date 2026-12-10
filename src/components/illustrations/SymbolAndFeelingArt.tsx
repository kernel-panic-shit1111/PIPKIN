import React from 'react';

export function renderSymbolOrFeelingArt(name: string): React.ReactNode | null {
  switch (name) {
    /* ---------- Feelings Board Illustrations (10 distinct calm expressions) ---------- */
    case 'feel-happy':
      return (
        <g>
          <circle cx="120" cy="90" r="52" fill="#F0E3C8" stroke="#202723" strokeWidth="2.8" />
          <circle cx="102" cy="80" r="4.5" fill="#202723" />
          <circle cx="138" cy="80" r="4.5" fill="#202723" />
          <path d="M98 102C106 116 134 116 142 102" stroke="#202723" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );

    case 'feel-calm':
      return (
        <g>
          <circle cx="120" cy="90" r="52" fill="#E6EEE7" stroke="#202723" strokeWidth="2.8" />
          <path d="M96 82C100 76 108 76 112 82" stroke="#202723" strokeWidth="3" strokeLinecap="round" />
          <path d="M128 82C132 76 140 76 144 82" stroke="#202723" strokeWidth="3" strokeLinecap="round" />
          <path d="M104 104C112 110 128 110 136 104" stroke="#202723" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'feel-tired':
      return (
        <g>
          <circle cx="120" cy="90" r="52" fill="#DFE9ED" stroke="#202723" strokeWidth="2.8" />
          <path d="M95 84H111" stroke="#202723" strokeWidth="3" strokeLinecap="round" />
          <path d="M129 84H145" stroke="#202723" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="120" cy="108" rx="9" ry="6" fill="#FFFFFF" stroke="#202723" strokeWidth="2.6" />
          <path d="M162 46H176L162 60H176" stroke="#2E5A4B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'feel-worried':
      return (
        <g>
          <circle cx="120" cy="90" r="52" fill="#E9E6EE" stroke="#202723" strokeWidth="2.8" />
          <path d="M94 72L108 66" stroke="#202723" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M146 72L132 66" stroke="#202723" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="102" cy="84" r="4.5" fill="#202723" />
          <circle cx="138" cy="84" r="4.5" fill="#202723" />
          <path d="M102 108C108 102 114 112 120 106C126 100 132 112 138 106" stroke="#202723" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'feel-sad':
      return (
        <g>
          <circle cx="120" cy="90" r="52" fill="#DFE9ED" stroke="#202723" strokeWidth="2.8" />
          <circle cx="102" cy="82" r="4.5" fill="#202723" />
          <circle cx="138" cy="82" r="4.5" fill="#202723" />
          <path d="M102 112C110 100 130 100 138 112" stroke="#202723" strokeWidth="3" strokeLinecap="round" />
          <path d="M146 92C142 99 142 105 146 105C150 105 150 99 146 92Z" fill="#4B7A8C" stroke="#202723" strokeWidth="1.8" />
        </g>
      );

    case 'feel-frustrated':
      return (
        <g>
          <circle cx="120" cy="90" r="52" fill="#EAD9D2" stroke="#202723" strokeWidth="2.8" />
          <path d="M94 70L110 78" stroke="#202723" strokeWidth="3" strokeLinecap="round" />
          <path d="M146 70L130 78" stroke="#202723" strokeWidth="3" strokeLinecap="round" />
          <circle cx="102" cy="86" r="4.2" fill="#202723" />
          <circle cx="138" cy="86" r="4.2" fill="#202723" />
          <path d="M102 110H138" stroke="#202723" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );

    case 'feel-excited':
      return (
        <g>
          <circle cx="120" cy="90" r="52" fill="#F0E3C8" stroke="#202723" strokeWidth="2.8" />
          <circle cx="102" cy="78" r="5" fill="#202723" />
          <circle cx="138" cy="78" r="5" fill="#202723" />
          <path d="M98 98C104 118 136 118 142 98H98Z" fill="#FFFFFF" stroke="#202723" strokeWidth="2.6" strokeLinejoin="round" />
        </g>
      );

    case 'feel-overwhelmed':
      return (
        <g>
          <circle cx="120" cy="90" r="52" fill="#EAD9D2" stroke="#202723" strokeWidth="2.8" />
          <circle cx="102" cy="84" r="4.5" fill="#202723" />
          <circle cx="138" cy="84" r="4.5" fill="#202723" />
          <circle cx="120" cy="108" r="8" fill="#FFFFFF" stroke="#202723" strokeWidth="2.6" />
          <path d="M52 72C46 84 46 96 52 108M188 72C194 84 194 96 188 108" stroke="#202723" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );

    case 'feel-notsure':
      return (
        <g>
          <circle cx="120" cy="90" r="52" fill="#F6F5F0" stroke="#202723" strokeWidth="2.8" />
          <path d="M108 76C109 67 115 62 122 62C130 62 135 68 135 75C135 81 131 85 125 89C121 92 120 95 120 100" stroke="#202723" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="120" cy="114" r="3.5" fill="#202723" />
        </g>
      );

    case 'feel-nochoice':
      return (
        <g>
          <rect x="64" y="42" width="112" height="96" rx="22" fill="#F6F5F0" stroke="#202723" strokeWidth="2.8" />
          <path d="M90 90H150" stroke="#202723" strokeWidth="3.4" strokeLinecap="round" />
          <circle cx="120" cy="90" r="24" fill="none" stroke="#535E57" strokeWidth="2.4" strokeDasharray="6 5" />
        </g>
      );

    /* ---------- Communication Board Pictograms (Clean 2.6px AAC-inspired art) ---------- */
    case 'sym-want':
      return (
        <g>
          <circle cx="120" cy="90" r="46" fill="#E6EEE7" stroke="#202723" strokeWidth="2.6" />
          <path d="M84 96C94 86 108 86 118 96L146 76" stroke="#2E5A4B" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="150" cy="72" r="8" fill="#F0E3C8" stroke="#202723" strokeWidth="2.2" />
        </g>
      );

    case 'sym-need':
      return (
        <g>
          <circle cx="120" cy="90" r="46" fill="#F0E3C8" stroke="#202723" strokeWidth="2.6" />
          <path d="M120 58V100" stroke="#202723" strokeWidth="5" strokeLinecap="round" />
          <circle cx="120" cy="116" r="4.5" fill="#202723" />
        </g>
      );

    case 'sym-more':
      return (
        <g>
          <circle cx="120" cy="90" r="46" fill="#E6EEE7" stroke="#202723" strokeWidth="2.6" />
          <path d="M120 62V118M92 90H148" stroke="#2E5A4B" strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case 'sym-finished':
      return (
        <g>
          <circle cx="120" cy="90" r="46" fill="#E6EEE7" stroke="#202723" strokeWidth="2.6" />
          <path d="M94 92L112 110L148 72" stroke="#2E5A4B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'sym-yes':
      return (
        <g>
          <circle cx="120" cy="90" r="46" fill="#E4F0E8" stroke="#2E5A4B" strokeWidth="3" />
          <path d="M94 92L112 110L148 72" stroke="#2E5A4B" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'sym-no':
      return (
        <g>
          <circle cx="120" cy="90" r="46" fill="#F9ECEA" stroke="#A33B32" strokeWidth="3" />
          <path d="M96 66L144 114M144 66L96 114" stroke="#A33B32" strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case 'sym-stop':
      return (
        <g>
          <polygon
            points="96,44 144,44 170,70 170,110 144,136 96,136 70,110 70,70"
            fill="#F9ECEA"
            stroke="#A33B32"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <rect x="92" y="84" width="56" height="12" rx="6" fill="#A33B32" />
        </g>
      );

    case 'sym-help':
      return (
        <g>
          <circle cx="120" cy="90" r="46" fill="#F0E3C8" stroke="#202723" strokeWidth="2.8" />
          <path d="M88 94L108 78L120 90L136 76L154 94" stroke="#2E5A4B" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M96 110H144" stroke="#202723" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );

    case 'sym-break':
      return (
        <g>
          <circle cx="120" cy="90" r="46" fill="#DFE9ED" stroke="#202723" strokeWidth="2.8" />
          <rect x="98" y="66" width="14" height="48" rx="4" fill="#2E5A4B" stroke="#202723" strokeWidth="2" />
          <rect x="128" y="66" width="14" height="48" rx="4" fill="#2E5A4B" stroke="#202723" strokeWidth="2" />
        </g>
      );

    case 'sym-pain':
      return (
        <g>
          <circle cx="120" cy="90" r="46" fill="#F9ECEA" stroke="#A33B32" strokeWidth="2.8" />
          <rect x="82" y="80" width="76" height="20" rx="8" fill="#FFFFFF" stroke="#A33B32" strokeWidth="2.6" transform="rotate(-25 120 90)" />
          <rect x="108" y="82" width="24" height="16" rx="3" fill="#EAD9D2" transform="rotate(-25 120 90)" />
        </g>
      );

    case 'sym-toilet':
      return (
        <g>
          <rect x="70" y="42" width="100" height="96" rx="18" fill="#DFE9ED" stroke="#202723" strokeWidth="2.6" />
          <rect x="88" y="54" width="24" height="34" rx="4" fill="#FFFFFF" stroke="#202723" strokeWidth="2.4" />
          <path d="M88 88H146C146 108 134 120 116 120H96L88 88Z" fill="#FFFFFF" stroke="#202723" strokeWidth="2.4" strokeLinejoin="round" />
        </g>
      );

    case 'sym-notsure':
      return (
        <g>
          <circle cx="120" cy="90" r="46" fill="#F6F5F0" stroke="#202723" strokeWidth="2.6" />
          <path d="M108 78C109 69 115 64 122 64C129 64 134 69 134 76C134 82 129 86 123 90C120 92 120 95 120 99" stroke="#202723" strokeWidth="3.8" strokeLinecap="round" />
          <circle cx="120" cy="112" r="3.5" fill="#202723" />
        </g>
      );

    case 'sym-somethingelse':
      return (
        <g>
          <circle cx="120" cy="90" r="46" fill="#F6F5F0" stroke="#202723" strokeWidth="2.6" />
          <circle cx="96" cy="90" r="6" fill="#2E5A4B" />
          <circle cx="120" cy="90" r="6" fill="#2E5A4B" />
          <circle cx="144" cy="90" r="6" fill="#2E5A4B" />
        </g>
      );

    case 'sym-water':
      return (
        <g>
          <path d="M88 52H152L144 132H96L88 52Z" fill="#FFFFFF" stroke="#202723" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M92 84H148L144 132H96L92 84Z" fill="#89B5C4" stroke="#202723" strokeWidth="2.2" />
        </g>
      );

    case 'sym-snack':
      return (
        <g>
          <circle cx="120" cy="94" r="38" fill="#C95A49" stroke="#202723" strokeWidth="2.8" />
          <path d="M120 56V44" stroke="#202723" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M122 50C134 42 146 44 146 54C136 58 126 56 122 50Z" fill="#5B8A72" stroke="#202723" strokeWidth="2.2" />
        </g>
      );

    case 'sym-meal':
      return (
        <g>
          <circle cx="120" cy="90" r="42" fill="#FFFFFF" stroke="#202723" strokeWidth="2.8" />
          <circle cx="120" cy="90" r="28" fill="#F0E3C8" stroke="#202723" strokeWidth="2" />
          <line x1="60" y1="54" x2="60" y2="126" stroke="#202723" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="180" y1="54" x2="180" y2="126" stroke="#202723" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'sym-quiet':
      return (
        <g>
          <circle cx="120" cy="90" r="46" fill="#DFE9ED" stroke="#202723" strokeWidth="2.6" />
          <path d="M92 86C92 64 148 64 148 86" stroke="#2E5A4B" strokeWidth="5" strokeLinecap="round" />
          <rect x="84" y="80" width="14" height="28" rx="6" fill="#2E5A4B" stroke="#202723" strokeWidth="2.2" />
          <rect x="142" y="80" width="14" height="28" rx="6" fill="#2E5A4B" stroke="#202723" strokeWidth="2.2" />
        </g>
      );

    case 'sym-play':
      return (
        <g>
          <rect x="74" y="90" width="44" height="44" rx="8" fill="#F0E3C8" stroke="#202723" strokeWidth="2.6" />
          <rect x="122" y="90" width="44" height="44" rx="8" fill="#E6EEE7" stroke="#202723" strokeWidth="2.6" />
          <rect x="98" y="48" width="44" height="44" rx="8" fill="#C97B63" stroke="#202723" strokeWidth="2.6" />
        </g>
      );

    case 'sym-home':
      return (
        <g>
          <path d="M64 90L120 46L176 90V136H64V90Z" fill="#F0E3C8" stroke="#202723" strokeWidth="2.8" strokeLinejoin="round" />
          <rect x="106" y="102" width="28" height="34" rx="4" fill="#2E5A4B" stroke="#202723" strokeWidth="2.4" />
        </g>
      );

    case 'sym-outside':
      return (
        <g>
          <rect x="52" y="42" width="136" height="96" rx="16" fill="#DFE9ED" stroke="#202723" strokeWidth="2.6" />
          <circle cx="92" cy="72" r="14" fill="#E5B95C" stroke="#202723" strokeWidth="2.2" />
          <path d="M52 120C82 96 116 96 188 120V138H52V120Z" fill="#5B8A72" stroke="#202723" strokeWidth="2.2" />
        </g>
      );

    case 'sym-music':
      return (
        <g>
          <circle cx="120" cy="90" r="46" fill="#E9E6EE" stroke="#202723" strokeWidth="2.6" />
          <path d="M108 112V68L142 60V104" stroke="#202723" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="100" cy="112" r="9" fill="#2E5A4B" stroke="#202723" strokeWidth="2.2" />
          <circle cx="134" cy="104" r="9" fill="#2E5A4B" stroke="#202723" strokeWidth="2.2" />
        </g>
      );

    case 'sym-book':
      return (
        <g>
          <rect x="74" y="48" width="92" height="84" rx="10" fill="#2E5A4B" stroke="#202723" strokeWidth="2.8" />
          <rect x="94" y="66" width="52" height="24" rx="4" fill="#F0E3C8" stroke="#202723" strokeWidth="2" />
        </g>
      );

    case 'sym-caregiver':
      return (
        <g>
          <circle cx="100" cy="68" r="16" fill="#C68B59" stroke="#202723" strokeWidth="2.4" />
          <rect x="82" y="88" width="36" height="44" rx="14" fill="#2E5A4B" stroke="#202723" strokeWidth="2.4" />
          <circle cx="146" cy="84" r="12" fill="#C68B59" stroke="#202723" strokeWidth="2.4" />
          <rect x="134" y="100" width="24" height="32" rx="10" fill="#F0E3C8" stroke="#202723" strokeWidth="2.4" />
        </g>
      );

    case 'sym-friend':
      return (
        <g>
          <circle cx="94" cy="76" r="15" fill="#E6B89C" stroke="#202723" strokeWidth="2.4" />
          <rect x="80" y="94" width="28" height="38" rx="10" fill="#4B7A8C" stroke="#202723" strokeWidth="2.4" />
          <circle cx="146" cy="76" r="15" fill="#8D5B4C" stroke="#202723" strokeWidth="2.4" />
          <rect x="132" y="94" width="28" height="38" rx="10" fill="#C97B63" stroke="#202723" strokeWidth="2.4" />
        </g>
      );

    case 'sym-teacher':
      return (
        <g>
          <circle cx="120" cy="66" r="17" fill="#A77558" stroke="#202723" strokeWidth="2.4" />
          <rect x="98" y="86" width="44" height="46" rx="14" fill="#4B7A8C" stroke="#202723" strokeWidth="2.4" />
          <rect x="148" y="70" width="28" height="36" rx="5" fill="#F0E3C8" stroke="#202723" strokeWidth="2.2" />
        </g>
      );

    case 'sym-space':
      return (
        <g>
          <circle cx="120" cy="90" r="46" fill="#E6EEE7" stroke="#202723" strokeWidth="2.6" strokeDasharray="7 5" />
          <circle cx="120" cy="76" r="12" fill="#E2B89B" stroke="#202723" strokeWidth="2.2" />
          <rect x="108" y="92" width="24" height="24" rx="8" fill="#2E5A4B" stroke="#202723" strokeWidth="2.2" />
        </g>
      );

    case 'sym-talk':
      return (
        <g>
          <rect x="64" y="48" width="112" height="72" rx="18" fill="#FFFFFF" stroke="#202723" strokeWidth="2.8" />
          <path d="M90 120L82 138L108 120" fill="#FFFFFF" stroke="#202723" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M88 76H152M88 94H136" stroke="#2E5A4B" strokeWidth="3.4" strokeLinecap="round" />
        </g>
      );

    default:
      return null;
  }
}
