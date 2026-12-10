import React from 'react';

export function renderAreaOrAcademicArt(name: string): React.ReactNode | null {
  switch (name) {
    /* ---------- Hero & Learning Area Scenes ---------- */
    case 'hero-studio':
      return (
        <g>
          <rect x="8" y="8" width="224" height="164" rx="20" fill="#E6EEE7" stroke="#202723" strokeWidth="2.4" />
          {/* Warm bookshelf & table scene */}
          <rect x="24" y="128" width="192" height="12" rx="4" fill="#D5B88E" stroke="#202723" strokeWidth="2.2" />
          {/* Open storybook */}
          <path d="M52 128L52 96C68 92 84 94 96 102V128H52Z" fill="#FFFFFF" stroke="#202723" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M140 128V96C124 92 108 94 96 102V128H140Z" fill="#FBFBF8" stroke="#202723" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M64 106H84M64 114H82M108 106H128M108 114H124" stroke="#535E57" strokeWidth="2" strokeLinecap="round" />
          {/* Potted plant */}
          <path d="M164 128L168 106H194L198 128H164Z" fill="#C97B63" stroke="#202723" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M181 106V82" stroke="#202723" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M181 94C171 94 166 88 166 81C174 81 179 86 181 94Z" fill="#2E5A4B" stroke="#202723" strokeWidth="2" />
          <path d="M181 88C191 88 197 82 197 75C189 75 183 80 181 88Z" fill="#5B8A72" stroke="#202723" strokeWidth="2" />
          {/* Framed picture cards on wall */}
          <rect x="34" y="30" width="46" height="42" rx="8" fill="#FFFFFF" stroke="#202723" strokeWidth="2.2" />
          <circle cx="57" cy="51" r="11" fill="#F0E3C8" stroke="#202723" strokeWidth="2" />
          <rect x="94" y="26" width="54" height="46" rx="8" fill="#DFE9ED" stroke="#202723" strokeWidth="2.2" />
          <path d="M108 58L121 38L134 58H108Z" fill="#2E5A4B" stroke="#202723" strokeWidth="2" strokeLinejoin="round" />
          <rect x="162" y="34" width="42" height="32" rx="8" fill="#EAD9D2" stroke="#202723" strokeWidth="2.2" />
          <path d="M174 50H192M183 41V59" stroke="#202723" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'area-academic':
      return (
        <g>
          <rect x="20" y="24" width="200" height="132" rx="18" fill="#E6EEE7" />
          {/* Wooden blocks & open book */}
          <rect x="44" y="54" width="48" height="48" rx="10" fill="#F0E3C8" stroke="#202723" strokeWidth="2.4" />
          <text x="68" y="88" textAnchor="middle" fill="#202723" fontSize="28" fontWeight="700">A</text>
          <rect x="102" y="42" width="48" height="48" rx="10" fill="#FFFFFF" stroke="#202723" strokeWidth="2.4" />
          <text x="126" y="76" textAnchor="middle" fill="#2E5A4B" fontSize="28" fontWeight="700">1</text>
          <circle cx="178" cy="78" r="24" fill="#C97B63" stroke="#202723" strokeWidth="2.4" />
          <rect x="52" y="114" width="136" height="18" rx="9" fill="#FFFFFF" stroke="#202723" strokeWidth="2.2" />
          <circle cx="76" cy="123" r="4.5" fill="#2E5A4B" />
          <circle cx="100" cy="123" r="4.5" fill="#D9A648" />
          <circle cx="124" cy="123" r="4.5" fill="#4B7A8C" />
          <circle cx="148" cy="123" r="4.5" fill="#C97B63" />
        </g>
      );

    case 'area-life-skills':
      return (
        <g>
          <rect x="20" y="24" width="200" height="132" rx="18" fill="#F0E3C8" />
          {/* Backpack + soap bubbles + checklist */}
          <rect x="54" y="52" width="56" height="72" rx="16" fill="#2E5A4B" stroke="#202723" strokeWidth="2.4" />
          <path d="M68 52V44C68 38 96 38 96 44V52" stroke="#202723" strokeWidth="2.4" />
          <rect x="64" y="84" width="36" height="28" rx="8" fill="#E6EEE7" stroke="#202723" strokeWidth="2.2" />
          {/* Step card */}
          <rect x="128" y="48" width="66" height="80" rx="12" fill="#FFFFFF" stroke="#202723" strokeWidth="2.4" />
          <path d="M140 68L145 73L154 63" stroke="#2E5A4B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M161 68H182" stroke="#202723" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M140 90L145 95L154 85" stroke="#2E5A4B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M161 90H182" stroke="#202723" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="147" cy="111" r="5" fill="#DFE9ED" stroke="#202723" strokeWidth="2" />
          <path d="M161 111H182" stroke="#202723" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );

    case 'area-communication':
      return (
        <g>
          <rect x="20" y="24" width="200" height="132" rx="18" fill="#DFE9ED" />
          {/* Picture tile board */}
          <rect x="44" y="42" width="152" height="96" rx="14" fill="#FFFFFF" stroke="#202723" strokeWidth="2.4" />
          <rect x="56" y="54" width="38" height="34" rx="7" fill="#E6EEE7" stroke="#202723" strokeWidth="2" />
          <circle cx="75" cy="71" r="8" fill="#2E5A4B" />
          <rect x="102" y="54" width="38" height="34" rx="7" fill="#F0E3C8" stroke="#202723" strokeWidth="2" />
          <path d="M121 63L128 77H114L121 63Z" fill="#C97B63" stroke="#202723" strokeWidth="1.8" strokeLinejoin="round" />
          <rect x="148" y="54" width="36" height="34" rx="7" fill="#EAD9D2" stroke="#202723" strokeWidth="2" />
          <path d="M159 71H173M166 64V78" stroke="#202723" strokeWidth="2.2" strokeLinecap="round" />
          {/* Message strip */}
          <rect x="56" y="98" width="128" height="28" rx="8" fill="#F6F5F0" stroke="#202723" strokeWidth="2" />
          <path d="M68 112H132" stroke="#2E5A4B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="166" cy="112" r="8" fill="#2E5A4B" />
          <path d="M163 108L170 112L163 116V108Z" fill="#FFFFFF" />
        </g>
      );

    case 'area-feelings':
      return (
        <g>
          <rect x="20" y="24" width="200" height="132" rx="18" fill="#EAD9D2" />
          {/* Three gentle illustrated mood medallions */}
          <circle cx="72" cy="90" r="28" fill="#F0E3C8" stroke="#202723" strokeWidth="2.4" />
          <circle cx="63" cy="84" r="2.5" fill="#202723" />
          <circle cx="81" cy="84" r="2.5" fill="#202723" />
          <path d="M62 96C66 102 78 102 82 96" stroke="#202723" strokeWidth="2.4" strokeLinecap="round" />

          <circle cx="122" cy="78" r="30" fill="#E6EEE7" stroke="#202723" strokeWidth="2.4" />
          <path d="M111 75C113 72 117 72 119 75" stroke="#202723" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M125 75C127 72 131 72 133 75" stroke="#202723" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M114 88C119 92 125 92 130 88" stroke="#202723" strokeWidth="2.3" strokeLinecap="round" />

          <circle cx="170" cy="94" r="26" fill="#DFE9ED" stroke="#202723" strokeWidth="2.4" />
          <circle cx="162" cy="90" r="2.4" fill="#202723" />
          <circle cx="178" cy="90" r="2.4" fill="#202723" />
          <path d="M162 102H178" stroke="#202723" strokeWidth="2.3" strokeLinecap="round" />
        </g>
      );

    case 'area-stories':
      return (
        <g>
          <rect x="20" y="24" width="200" height="132" rx="18" fill="#E8EDE0" />
          {/* Open storybook */}
          <path d="M46 128V52C70 46 98 48 120 60V132C98 120 70 120 46 128Z" fill="#FFFFFF" stroke="#202723" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M194 128V52C170 46 142 48 120 60V132C142 120 170 120 194 128Z" fill="#FBFBF8" stroke="#202723" strokeWidth="2.4" strokeLinejoin="round" />
          {/* Little sun and hills on left page */}
          <circle cx="72" cy="76" r="10" fill="#E5B95C" stroke="#202723" strokeWidth="2" />
          <path d="M56 108C66 94 82 94 102 108" fill="#E6EEE7" stroke="#202723" strokeWidth="2" />
          {/* Lines on right page */}
          <path d="M134 74H178M134 88H176M134 102H166" stroke="#535E57" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );

    case 'area-play':
      return (
        <g>
          <rect x="20" y="24" width="200" height="132" rx="18" fill="#E9E6EE" />
          {/* Tactile puzzle tiles & wooden shapes */}
          <rect x="46" y="48" width="58" height="58" rx="12" fill="#FFFFFF" stroke="#202723" strokeWidth="2.4" />
          <circle cx="75" cy="77" r="15" fill="#2E5A4B" stroke="#202723" strokeWidth="2.2" />
          <rect x="116" y="48" width="76" height="38" rx="12" fill="#F0E3C8" stroke="#202723" strokeWidth="2.4" />
          <path d="M134 74L144 58L154 74H134Z" fill="#C97B63" stroke="#202723" strokeWidth="2" strokeLinejoin="round" />
          <rect x="162" y="59" width="16" height="16" rx="3" fill="#4B7A8C" stroke="#202723" strokeWidth="2" />
          <rect x="116" y="96" width="76" height="36" rx="12" fill="#E6EEE7" stroke="#202723" strokeWidth="2.4" />
          <circle cx="136" cy="114" r="6" fill="#2E5A4B" />
          <circle cx="154" cy="114" r="6" fill="#2E5A4B" />
          <circle cx="172" cy="114" r="6" fill="#2E5A4B" />
        </g>
      );

    /* ---------- Academic Objects & Shapes ---------- */
    case 'red-circle':
      return (
        <g>
          <circle cx="120" cy="90" r="52" fill="#C95A49" stroke="#202723" strokeWidth="3" />
          <path d="M98 62C105 56 116 54 126 56" stroke="#F6D7D2" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'blue-square':
      return (
        <g>
          <rect x="68" y="38" width="104" height="104" rx="10" fill="#4B7A8C" stroke="#202723" strokeWidth="3" />
          <path d="M84 56H118" stroke="#DFE9ED" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'ochre-triangle':
      return (
        <g>
          <path d="M120 34L176 138H64L120 34Z" fill="#E0AD4B" stroke="#202723" strokeWidth="3" strokeLinejoin="round" />
        </g>
      );

    case 'green-star':
      return (
        <g>
          <path
            d="M120 30L136 68L177 72L146 99L155 140L120 119L85 140L94 99L63 72L104 68L120 30Z"
            fill="#2E5A4B"
            stroke="#202723"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'apple':
      return (
        <g>
          <path d="M120 56C100 48 76 64 78 96C80 124 98 142 114 140C118 139 122 139 126 140C142 142 160 124 162 96C164 64 140 48 120 56Z" fill="#C95A49" stroke="#202723" strokeWidth="3" />
          <path d="M120 58C120 44 126 36 132 34" stroke="#202723" strokeWidth="3" strokeLinecap="round" />
          <path d="M122 48C134 40 148 42 150 52C140 58 128 56 122 48Z" fill="#5B8A72" stroke="#202723" strokeWidth="2.4" strokeLinejoin="round" />
        </g>
      );

    case 'cat':
      return (
        <g>
          <path d="M78 52L96 72H72L78 52Z" fill="#D59B6A" stroke="#202723" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M162 52L144 72H168L162 52Z" fill="#D59B6A" stroke="#202723" strokeWidth="2.6" strokeLinejoin="round" />
          <ellipse cx="120" cy="100" rx="48" ry="42" fill="#E3B183" stroke="#202723" strokeWidth="2.8" />
          <circle cx="102" cy="94" r="4.5" fill="#202723" />
          <circle cx="138" cy="94" r="4.5" fill="#202723" />
          <path d="M115 106L120 111L125 106H115Z" fill="#C97B63" stroke="#202723" strokeWidth="2" strokeLinejoin="round" />
          <path d="M112 117C116 121 124 121 128 117" stroke="#202723" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M66 102H86M66 112H86M154 102H174M154 112H174" stroke="#202723" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'cup':
      return (
        <g>
          <path d="M74 60H154V112C154 130 140 142 114 142C88 142 74 130 74 112V60Z" fill="#DFE9ED" stroke="#202723" strokeWidth="3" strokeLinejoin="round" />
          <path d="M154 74H168C178 74 184 82 184 94C184 106 178 114 168 114H154" stroke="#202723" strokeWidth="3" strokeLinecap="round" />
          <path d="M88 94H140" stroke="#4B7A8C" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'book':
      return (
        <g>
          <rect x="66" y="40" width="108" height="104" rx="10" fill="#2E5A4B" stroke="#202723" strokeWidth="3" />
          <rect x="82" y="40" width="12" height="104" fill="#1F4236" stroke="#202723" strokeWidth="2.4" />
          <rect x="106" y="64" width="52" height="28" rx="5" fill="#F0E3C8" stroke="#202723" strokeWidth="2.2" />
          <path d="M116 78H148" stroke="#202723" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );

    case 'ball':
      return (
        <g>
          <circle cx="120" cy="90" r="48" fill="#F0E3C8" stroke="#202723" strokeWidth="3" />
          <path d="M76 74C102 84 138 84 164 74" stroke="#2E5A4B" strokeWidth="4" />
          <path d="M76 106C102 96 138 96 164 106" stroke="#C97B63" strokeWidth="4" />
          <circle cx="120" cy="90" r="48" stroke="#202723" strokeWidth="3" />
        </g>
      );

    case 'sun':
      return (
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="120"
              y1="26"
              x2="120"
              y2="42"
              stroke="#202723"
              strokeWidth="3.2"
              strokeLinecap="round"
              transform={`rotate(${deg} 120 90)`}
            />
          ))}
          <circle cx="120" cy="90" r="34" fill="#E5B95C" stroke="#202723" strokeWidth="3" />
        </g>
      );

    case 'tree':
      return (
        <g>
          <rect x="108" y="106" width="24" height="44" rx="4" fill="#8C6B4F" stroke="#202723" strokeWidth="2.8" />
          <circle cx="120" cy="72" r="36" fill="#2E5A4B" stroke="#202723" strokeWidth="2.8" />
          <circle cx="92" cy="88" r="24" fill="#5B8A72" stroke="#202723" strokeWidth="2.6" />
          <circle cx="148" cy="88" r="24" fill="#5B8A72" stroke="#202723" strokeWidth="2.6" />
        </g>
      );

    case 'hat':
      return (
        <g>
          <path d="M74 108C74 74 94 56 120 56C146 56 166 74 166 108H74Z" fill="#4B7A8C" stroke="#202723" strokeWidth="3" />
          <rect x="52" y="106" width="136" height="18" rx="9" fill="#F0E3C8" stroke="#202723" strokeWidth="3" />
          <circle cx="120" cy="48" r="10" fill="#EAD9D2" stroke="#202723" strokeWidth="2.6" />
        </g>
      );

    case 'spoon':
      return (
        <g>
          <ellipse cx="86" cy="90" rx="28" ry="20" fill="#DFE9ED" stroke="#202723" strokeWidth="3" />
          <rect x="112" y="83" width="76" height="14" rx="7" fill="#DFE9ED" stroke="#202723" strokeWidth="3" />
        </g>
      );

    case 'fish':
      return (
        <g>
          <path d="M164 90L194 64V116L164 90Z" fill="#C97B63" stroke="#202723" strokeWidth="2.8" strokeLinejoin="round" />
          <ellipse cx="114" cy="90" rx="54" ry="34" fill="#4B7A8C" stroke="#202723" strokeWidth="3" />
          <circle cx="88" cy="84" r="5" fill="#FFFFFF" stroke="#202723" strokeWidth="2" />
          <path d="M116 74C124 84 124 96 116 106" stroke="#DFE9ED" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'flower':
      return (
        <g>
          <path d="M120 100V148" stroke="#2E5A4B" strokeWidth="4" strokeLinecap="round" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="120"
              cy="52"
              rx="12"
              ry="18"
              fill="#EAD9D2"
              stroke="#202723"
              strokeWidth="2.4"
              transform={`rotate(${deg} 120 76)`}
            />
          ))}
          <circle cx="120" cy="76" r="16" fill="#E5B95C" stroke="#202723" strokeWidth="2.6" />
        </g>
      );

    case 'umbrella':
      return (
        <g>
          <path d="M56 96C56 58 84 38 120 38C156 38 184 58 184 96H56Z" fill="#4B7A8C" stroke="#202723" strokeWidth="3" strokeLinejoin="round" />
          <path d="M120 96V134C120 144 106 144 106 134" stroke="#202723" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );

    case 'shoe':
      return (
        <g>
          <path d="M64 116V74H106L128 96H164C174 96 180 104 180 116H64Z" fill="#2E5A4B" stroke="#202723" strokeWidth="3" strokeLinejoin="round" />
          <rect x="60" y="116" width="124" height="14" rx="6" fill="#F0E3C8" stroke="#202723" strokeWidth="2.6" />
        </g>
      );

    case 'count-2-apples':
      return (
        <g>
          {[80, 160].map((cx) => (
            <g key={cx} transform={`translate(${cx - 120}, 0)`}>
              <circle cx="120" cy="96" r="28" fill="#C95A49" stroke="#202723" strokeWidth="2.6" />
              <path d="M120 68V54" stroke="#202723" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M122 60C132 52 142 54 142 62C134 68 126 66 122 60Z" fill="#5B8A72" stroke="#202723" strokeWidth="2" />
            </g>
          ))}
        </g>
      );

    case 'count-3-birds':
      return (
        <g>
          {[56, 120, 184].map((cx) => (
            <g key={cx}>
              <ellipse cx={cx} cy="96" rx="22" ry="16" fill="#4B7A8C" stroke="#202723" strokeWidth="2.4" />
              <circle cx={cx + 12} cy="84" r="10" fill="#4B7A8C" stroke="#202723" strokeWidth="2.4" />
              <circle cx={cx + 15} cy="82" r="2" fill="#FFFFFF" />
              <path d={`M${cx + 22} 84L${cx + 30} 87L${cx + 22} 90Z`} fill="#E5B95C" stroke="#202723" strokeWidth="1.8" />
            </g>
          ))}
        </g>
      );

    case 'count-4-stars':
      return (
        <g>
          {[
            [74, 62],
            [166, 62],
            [74, 122],
            [166, 122],
          ].map(([cx, cy], idx) => (
            <path
              key={idx}
              d={`M${cx} ${cy - 24}L${cx + 7} ${cy - 7}L${cx + 24} ${cy - 5}L${cx + 11} ${cy + 6}L${cx + 15} ${cy + 23}L${cx} ${cy + 14}L${cx - 15} ${cy + 23}L${cx - 11} ${cy + 6}L${cx - 24} ${cy - 5}L${cx - 7} ${cy - 7}Z`}
              fill="#E5B95C"
              stroke="#202723"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          ))}
        </g>
      );

    case 'count-5-pebbles':
      return (
        <g>
          {[
            [60, 68, '#E6EEE7'],
            [120, 68, '#F0E3C8'],
            [180, 68, '#DFE9ED'],
            [90, 122, '#EAD9D2'],
            [150, 122, '#E6EEE7'],
          ].map(([cx, cy, fill], idx) => (
            <ellipse
              key={idx}
              cx={cx as number}
              cy={cy as number}
              rx="22"
              ry="16"
              fill={fill as string}
              stroke="#202723"
              strokeWidth="2.6"
            />
          ))}
        </g>
      );

    case 'letter-a':
    case 'letter-b':
    case 'letter-m':
    case 'letter-s': {
      const ch = name.split('-')[1].toUpperCase();
      return (
        <g>
          <rect x="64" y="34" width="112" height="112" rx="18" fill="#F0E3C8" stroke="#202723" strokeWidth="3" />
          <text x="120" y="112" textAnchor="middle" fill="#202723" fontSize="64" fontWeight="700">
            {ch}
          </text>
        </g>
      );
    }

    case 'big-small-bears':
      return (
        <g>
          {/* Big pebble */}
          <circle cx="84" cy="96" r="42" fill="#2E5A4B" stroke="#202723" strokeWidth="2.8" />
          <text x="84" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700">Big</text>
          {/* Small pebble */}
          <circle cx="170" cy="116" r="20" fill="#F0E3C8" stroke="#202723" strokeWidth="2.8" />
        </g>
      );

    case 'pattern-leaf-berry':
      return (
        <g>
          <rect x="20" y="54" width="200" height="72" rx="16" fill="#FFFFFF" stroke="#202723" strokeWidth="2.4" />
          {/* Leaf */}
          <ellipse cx="54" cy="90" rx="16" ry="11" fill="#2E5A4B" stroke="#202723" strokeWidth="2.2" transform="rotate(-20 54 90)" />
          {/* Berry */}
          <circle cx="96" cy="90" r="12" fill="#C95A49" stroke="#202723" strokeWidth="2.2" />
          {/* Leaf */}
          <ellipse cx="138" cy="90" rx="16" ry="11" fill="#2E5A4B" stroke="#202723" strokeWidth="2.2" transform="rotate(-20 138 90)" />
          {/* Next slot */}
          <rect x="166" y="72" width="36" height="36" rx="8" fill="#F6F5F0" stroke="#202723" strokeWidth="2.2" strokeDasharray="5 4" />
          <text x="184" y="97" textAnchor="middle" fill="#202723" fontSize="20" fontWeight="700">?</text>
        </g>
      );

    case 'pattern-circle-square':
      return (
        <g>
          <rect x="20" y="54" width="200" height="72" rx="16" fill="#FFFFFF" stroke="#202723" strokeWidth="2.4" />
          <circle cx="54" cy="90" r="13" fill="#4B7A8C" stroke="#202723" strokeWidth="2.2" />
          <rect x="84" y="77" width="26" height="26" rx="4" fill="#E0AD4B" stroke="#202723" strokeWidth="2.2" />
          <circle cx="138" cy="90" r="13" fill="#4B7A8C" stroke="#202723" strokeWidth="2.2" />
          <rect x="166" y="72" width="36" height="36" rx="8" fill="#F6F5F0" stroke="#202723" strokeWidth="2.2" strokeDasharray="5 4" />
          <text x="184" y="97" textAnchor="middle" fill="#202723" fontSize="20" fontWeight="700">?</text>
        </g>
      );

    default:
      return null;
  }
}
