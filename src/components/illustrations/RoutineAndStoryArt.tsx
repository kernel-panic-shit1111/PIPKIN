import React from 'react';

export function renderRoutineOrStoryArt(name: string): React.ReactNode | null {
  switch (name) {
    /* ---------- Everyday Skills Routine Steps ---------- */
    case 'hands-water':
      return (
        <g>
          <rect x="20" y="20" width="200" height="140" rx="18" fill="#DFE9ED" />
          {/* Faucet */}
          <path d="M56 54H114C124 54 130 60 130 70V78" stroke="#202723" strokeWidth="8" strokeLinecap="round" />
          <path d="M56 54H114C124 54 130 60 130 70V78" stroke="#B8C7CC" strokeWidth="4" strokeLinecap="round" />
          {/* Water droplets */}
          <path d="M130 88C125 96 125 104 130 104C135 104 135 96 130 88Z" fill="#4B7A8C" stroke="#202723" strokeWidth="1.8" />
          <path d="M116 104C112 111 112 117 116 117C120 117 120 111 116 104Z" fill="#4B7A8C" stroke="#202723" strokeWidth="1.8" />
          {/* Hands */}
          <path d="M84 128C92 120 112 120 124 128C136 120 154 120 164 128V142H84V128Z" fill="#D4A373" stroke="#202723" strokeWidth="2.4" strokeLinejoin="round" />
        </g>
      );

    case 'hands-soap':
      return (
        <g>
          <rect x="20" y="20" width="200" height="140" rx="18" fill="#E6EEE7" />
          {/* Soap bar & bubbles */}
          <rect x="78" y="88" width="84" height="44" rx="18" fill="#EAD9D2" stroke="#202723" strokeWidth="2.6" />
          <circle cx="90" cy="68" r="14" fill="#FFFFFF" stroke="#202723" strokeWidth="2.2" />
          <circle cx="122" cy="56" r="18" fill="#FFFFFF" stroke="#202723" strokeWidth="2.2" />
          <circle cx="152" cy="70" r="12" fill="#FFFFFF" stroke="#202723" strokeWidth="2.2" />
          <circle cx="108" cy="78" r="9" fill="#FFFFFF" stroke="#202723" strokeWidth="2" />
        </g>
      );

    case 'hands-rinse':
      return (
        <g>
          <rect x="20" y="20" width="200" height="140" rx="18" fill="#DFE9ED" />
          <path d="M120 42V86" stroke="#4B7A8C" strokeWidth="6" strokeLinecap="round" />
          <path d="M108 54V82M132 54V82" stroke="#4B7A8C" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="120" cy="116" rx="46" ry="22" fill="#FFFFFF" stroke="#202723" strokeWidth="2.6" />
          <path d="M96 112C108 104 132 104 144 112" stroke="#2E5A4B" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );

    case 'hands-towel':
      return (
        <g>
          <rect x="20" y="20" width="200" height="140" rx="18" fill="#F0E3C8" />
          <line x1="56" y1="48" x2="184" y2="48" stroke="#202723" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="78" y="48" width="84" height="86" rx="8" fill="#FFFFFF" stroke="#202723" strokeWidth="2.6" />
          <line x1="78" y1="112" x2="162" y2="112" stroke="#2E5A4B" strokeWidth="5" />
          <line x1="78" y1="122" x2="162" y2="122" stroke="#C97B63" strokeWidth="3" />
        </g>
      );

    case 'teeth-brush':
    case 'teeth-paste':
      return (
        <g>
          <rect x="20" y="20" width="200" height="140" rx="18" fill="#DFE9ED" />
          {/* Toothbrush */}
          <rect x="48" y="98" width="144" height="18" rx="9" fill="#2E5A4B" stroke="#202723" strokeWidth="2.6" />
          <rect x="148" y="76" width="38" height="22" rx="5" fill="#FFFFFF" stroke="#202723" strokeWidth="2.4" />
          {/* Pea-sized toothpaste */}
          {name === 'teeth-paste' && (
            <ellipse cx="166" cy="72" rx="12" ry="7" fill="#5B8A72" stroke="#202723" strokeWidth="2" />
          )}
        </g>
      );

    case 'teeth-clean':
      return (
        <g>
          <rect x="20" y="20" width="200" height="140" rx="18" fill="#E6EEE7" />
          {/* Gentle smiling teeth */}
          <rect x="64" y="56" width="112" height="68" rx="28" fill="#FFFFFF" stroke="#202723" strokeWidth="2.8" />
          <line x1="64" y1="90" x2="176" y2="90" stroke="#202723" strokeWidth="2.2" />
          <line x1="94" y1="56" x2="94" y2="124" stroke="#D9DDD6" strokeWidth="2" />
          <line x1="120" y1="56" x2="120" y2="124" stroke="#D9DDD6" strokeWidth="2" />
          <line x1="146" y1="56" x2="146" y2="124" stroke="#D9DDD6" strokeWidth="2" />
        </g>
      );

    case 'teeth-rinse':
      return (
        <g>
          <rect x="20" y="20" width="200" height="140" rx="18" fill="#DFE9ED" />
          <path d="M84 54H156L146 132H94L84 54Z" fill="#FFFFFF" stroke="#202723" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M89 88H151L146 132H94L89 88Z" fill="#89B5C4" stroke="#202723" strokeWidth="2" />
        </g>
      );

    case 'bag-open':
    case 'bag-zip':
      return (
        <g>
          <rect x="20" y="20" width="200" height="140" rx="18" fill="#F0E3C8" />
          <rect x="74" y="48" width="92" height="94" rx="22" fill="#2E5A4B" stroke="#202723" strokeWidth="2.8" />
          <path d="M98 48V38C98 30 142 30 142 38V48" stroke="#202723" strokeWidth="2.8" />
          <rect x="90" y="92" width="60" height="36" rx="10" fill="#E6EEE7" stroke="#202723" strokeWidth="2.4" />
          {name === 'bag-zip' && (
            <line x1="88" y1="74" x2="152" y2="74" stroke="#F0E3C8" strokeWidth="4" strokeLinecap="round" />
          )}
        </g>
      );

    case 'bag-lunch':
      return (
        <g>
          <rect x="20" y="20" width="200" height="140" rx="18" fill="#EAD9D2" />
          <rect x="64" y="64" width="112" height="68" rx="14" fill="#FFFFFF" stroke="#202723" strokeWidth="2.8" />
          <path d="M96 64V54C96 48 144 48 144 54V64" stroke="#202723" strokeWidth="2.6" />
          <rect x="64" y="88" width="112" height="12" fill="#2E5A4B" />
        </g>
      );

    case 'bag-water':
      return (
        <g>
          <rect x="20" y="20" width="200" height="140" rx="18" fill="#DFE9ED" />
          <rect x="94" y="54" width="52" height="86" rx="14" fill="#4B7A8C" stroke="#202723" strokeWidth="2.8" />
          <rect x="104" y="38" width="32" height="16" rx="5" fill="#F0E3C8" stroke="#202723" strokeWidth="2.6" />
          <rect x="94" y="82" width="52" height="22" fill="#FFFFFF" stroke="#202723" strokeWidth="2" />
        </g>
      );

    case 'ready-weather':
      return (
        <g>
          <rect x="20" y="20" width="200" height="140" rx="18" fill="#DFE9ED" />
          {/* Window frame */}
          <rect x="64" y="38" width="112" height="104" rx="10" fill="#FFFFFF" stroke="#202723" strokeWidth="2.8" />
          <circle cx="96" cy="70" r="14" fill="#E5B95C" stroke="#202723" strokeWidth="2.2" />
          <path d="M114 100H156C162 100 166 96 166 91C166 86 162 82 157 82C155 74 148 70 140 70C132 70 126 75 124 82C118 82 114 86 114 92V100Z" fill="#DFE9ED" stroke="#202723" strokeWidth="2.2" />
          <line x1="120" y1="38" x2="120" y2="142" stroke="#202723" strokeWidth="2.2" />
          <line x1="64" y1="90" x2="176" y2="90" stroke="#202723" strokeWidth="2.2" />
        </g>
      );

    case 'ready-coat':
      return (
        <g>
          <rect x="20" y="20" width="200" height="140" rx="18" fill="#E6EEE7" />
          <path d="M88 46L60 72L72 90L84 78V136H156V78L168 90L180 72L152 46H88Z" fill="#C97B63" stroke="#202723" strokeWidth="2.8" strokeLinejoin="round" />
          <line x1="120" y1="48" x2="120" y2="136" stroke="#202723" strokeWidth="2.4" />
        </g>
      );

    case 'ready-door':
      return (
        <g>
          <rect x="20" y="20" width="200" height="140" rx="18" fill="#F0E3C8" />
          <rect x="82" y="34" width="76" height="114" rx="8" fill="#2E5A4B" stroke="#202723" strokeWidth="2.8" />
          <rect x="96" y="48" width="48" height="36" rx="4" fill="#DFE9ED" stroke="#202723" strokeWidth="2.2" />
          <circle cx="144" cy="100" r="5" fill="#F0E3C8" stroke="#202723" strokeWidth="2" />
        </g>
      );

    /* ---------- Everyday Story Scenes (Inclusive Representation) ---------- */
    case 'story-school-door':
      return (
        <g>
          <rect x="16" y="16" width="208" height="148" rx="18" fill="#E6EEE7" stroke="#202723" strokeWidth="2.4" />
          {/* Classroom door */}
          <rect x="38" y="42" width="54" height="104" rx="6" fill="#F0E3C8" stroke="#202723" strokeWidth="2.4" />
          <rect x="48" y="54" width="34" height="28" rx="4" fill="#FFFFFF" stroke="#202723" strokeWidth="2" />
          {/* Child using wheelchair waving gently */}
          <circle cx="144" cy="70" r="14" fill="#8D5B4C" stroke="#202723" strokeWidth="2.2" />
          <rect x="130" y="86" width="28" height="32" rx="10" fill="#2E5A4B" stroke="#202723" strokeWidth="2.2" />
          <circle cx="144" cy="126" r="18" fill="none" stroke="#202723" strokeWidth="3" />
          <circle cx="144" cy="126" r="6" fill="#DFE9ED" stroke="#202723" strokeWidth="2" />
          {/* Friendly greeting wave */}
          <path d="M158 96L176 80" stroke="#8D5B4C" strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case 'story-school-quiet':
      return (
        <g>
          <rect x="16" y="16" width="208" height="148" rx="18" fill="#DFE9ED" stroke="#202723" strokeWidth="2.4" />
          {/* Reading cushion & child wearing soft ear defenders */}
          <ellipse cx="120" cy="136" rx="56" ry="14" fill="#EAD9D2" stroke="#202723" strokeWidth="2.2" />
          <circle cx="120" cy="76" r="18" fill="#E2B89B" stroke="#202723" strokeWidth="2.2" />
          {/* Ear defenders */}
          <path d="M100 76C100 58 140 58 140 76" stroke="#2E5A4B" strokeWidth="4" />
          <rect x="94" y="70" width="9" height="18" rx="4" fill="#2E5A4B" stroke="#202723" strokeWidth="2" />
          <rect x="137" y="70" width="9" height="18" rx="4" fill="#2E5A4B" stroke="#202723" strokeWidth="2" />
          {/* Open book in lap */}
          <path d="M96 116L120 124L144 116V100L120 108L96 100V116Z" fill="#FFFFFF" stroke="#202723" strokeWidth="2.2" strokeLinejoin="round" />
        </g>
      );

    case 'story-school-choice':
      return (
        <g>
          <rect x="16" y="16" width="208" height="148" rx="18" fill="#F0E3C8" stroke="#202723" strokeWidth="2.4" />
          <rect x="38" y="48" width="72" height="84" rx="12" fill="#FFFFFF" stroke="#202723" strokeWidth="2.4" />
          <circle cx="74" cy="82" r="16" fill="#E6EEE7" stroke="#202723" strokeWidth="2" />
          <path d="M54 114H94" stroke="#202723" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="130" y="48" width="72" height="84" rx="12" fill="#FFFFFF" stroke="#202723" strokeWidth="2.4" />
          <rect x="150" y="68" width="32" height="28" rx="6" fill="#DFE9ED" stroke="#202723" strokeWidth="2" />
          <path d="M146 114H186" stroke="#202723" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );

    case 'story-doctor-wait':
      return (
        <g>
          <rect x="16" y="16" width="208" height="148" rx="18" fill="#DFE9ED" stroke="#202723" strokeWidth="2.4" />
          {/* Two cozy waiting room chairs & potted plant */}
          <rect x="42" y="88" width="52" height="48" rx="10" fill="#F0E3C8" stroke="#202723" strokeWidth="2.4" />
          <rect x="108" y="88" width="52" height="48" rx="10" fill="#E6EEE7" stroke="#202723" strokeWidth="2.4" />
          <circle cx="184" cy="84" r="14" fill="#5B8A72" stroke="#202723" strokeWidth="2.2" />
          <rect x="174" y="98" width="20" height="36" rx="4" fill="#C97B63" stroke="#202723" strokeWidth="2.2" />
        </g>
      );

    case 'story-doctor-check':
      return (
        <g>
          <rect x="16" y="16" width="208" height="148" rx="18" fill="#E6EEE7" stroke="#202723" strokeWidth="2.4" />
          {/* Friendly stethoscope */}
          <path d="M76 52V84C76 108 124 108 124 84V52" stroke="#202723" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M100 102V122C100 136 144 136 144 120V104" stroke="#202723" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="144" cy="96" r="14" fill="#FFFFFF" stroke="#202723" strokeWidth="2.6" />
          <circle cx="144" cy="96" r="6" fill="#4B7A8C" />
        </g>
      );

    case 'story-doctor-done':
      return (
        <g>
          <rect x="16" y="16" width="208" height="148" rx="18" fill="#F0E3C8" stroke="#202723" strokeWidth="2.4" />
          {/* Adult and child walking out together */}
          <circle cx="92" cy="64" r="14" fill="#A77558" stroke="#202723" strokeWidth="2.2" />
          <rect x="78" y="80" width="28" height="52" rx="12" fill="#2E5A4B" stroke="#202723" strokeWidth="2.2" />
          <circle cx="144" cy="84" r="12" fill="#A77558" stroke="#202723" strokeWidth="2.2" />
          <rect x="132" y="98" width="24" height="34" rx="10" fill="#4B7A8C" stroke="#202723" strokeWidth="2.2" />
          <path d="M106 102L132 108" stroke="#202723" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );

    case 'story-turn-blocks':
    case 'story-turn-wait':
      return (
        <g>
          <rect x="16" y="16" width="208" height="148" rx="18" fill="#EAD9D2" stroke="#202723" strokeWidth="2.4" />
          {/* Wooden block tower */}
          <rect x="92" y="110" width="56" height="28" rx="5" fill="#2E5A4B" stroke="#202723" strokeWidth="2.4" />
          <rect x="98" y="82" width="44" height="28" rx="5" fill="#F0E3C8" stroke="#202723" strokeWidth="2.4" />
          <rect x="104" y="54" width="32" height="28" rx="5" fill="#4B7A8C" stroke="#202723" strokeWidth="2.4" />
        </g>
      );

    case 'story-turn-myturn':
      return (
        <g>
          <rect x="16" y="16" width="208" height="148" rx="18" fill="#E6EEE7" stroke="#202723" strokeWidth="2.4" />
          {/* Two children with glasses and varied skin tones sharing */}
          <circle cx="82" cy="74" r="16" fill="#C68B59" stroke="#202723" strokeWidth="2.2" />
          <circle cx="76" cy="74" r="4.5" fill="none" stroke="#202723" strokeWidth="1.8" />
          <circle cx="88" cy="74" r="4.5" fill="none" stroke="#202723" strokeWidth="1.8" />
          <rect x="68" y="92" width="28" height="40" rx="10" fill="#4B7A8C" stroke="#202723" strokeWidth="2.2" />

          <circle cx="158" cy="74" r="16" fill="#F0C7A8" stroke="#202723" strokeWidth="2.2" />
          <rect x="144" y="92" width="28" height="40" rx="10" fill="#C97B63" stroke="#202723" strokeWidth="2.2" />

          <rect x="108" y="102" width="24" height="24" rx="5" fill="#F0E3C8" stroke="#202723" strokeWidth="2.2" />
        </g>
      );

    case 'story-help-sayno':
      return (
        <g>
          <rect x="16" y="16" width="208" height="148" rx="18" fill="#F0E3C8" stroke="#202723" strokeWidth="2.4" />
          {/* Clear calm open hand boundary sign */}
          <circle cx="120" cy="90" r="44" fill="#FFFFFF" stroke="#202723" strokeWidth="2.6" />
          <path
            d="M104 94V68C104 65 109 65 109 68V84M109 84V62C109 59 115 59 115 62V84M115 84V62C115 59 121 59 121 62V84M121 84V66C121 63 127 63 127 66V94C127 108 118 114 110 114C100 114 96 106 96 98V86C96 83 101 83 101 86V94"
            fill="#E2B89B"
            stroke="#202723"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'story-help-adult':
      return (
        <g>
          <rect x="16" y="16" width="208" height="148" rx="18" fill="#E6EEE7" stroke="#202723" strokeWidth="2.4" />
          {/* Trusted adult listening calmly with a child */}
          <circle cx="94" cy="64" r="15" fill="#7D4E38" stroke="#202723" strokeWidth="2.2" />
          <rect x="78" y="82" width="32" height="50" rx="12" fill="#2E5A4B" stroke="#202723" strokeWidth="2.2" />
          <circle cx="148" cy="82" r="13" fill="#E6B89C" stroke="#202723" strokeWidth="2.2" />
          <rect x="136" y="98" width="24" height="34" rx="10" fill="#E0AD4B" stroke="#202723" strokeWidth="2.2" />
          {/* Speech bubble */}
          <rect x="132" y="36" width="52" height="28" rx="10" fill="#FFFFFF" stroke="#202723" strokeWidth="2.2" />
          <path d="M144 50H172" stroke="#2E5A4B" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );

    default:
      return null;
  }
}
