// import React from 'react';

const stickerDropShadow =
  'drop-shadow(0 10px 16px rgba(9, 9, 11, 0.14)) drop-shadow(0 2px 4px rgba(9, 9, 11, 0.08))';

const stickers = [
  {
    id: 'banner',
    left: '1%',
    top: '8%',
    width: '45%',
    rotate: -12,
    zIndex: 20,
    render: () => (
      <svg viewBox="0 0 260 140" className="w-full h-auto overflow-visible">
        {/* Thick white die-cut outline */}
        <path
          d="M 88,16 L 190,10 L 246,38 L 238,76 L 160,96 L 62,130 L 14,96 L 26,56 Z"
          fill="#ffffff"
          stroke="#ffffff"
          strokeWidth="16"
          strokeLinejoin="round"
        />
        {/* Inner obsidian shape */}
        <path
          d="M 88,16 L 190,10 L 246,38 L 238,76 L 160,96 L 62,130 L 14,96 L 26,56 Z"
          fill="#0d0d0f"
          stroke="#0d0d0f"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Curved micro label top-right */}
        <text
          x="164"
          y="33"
          fill="#b4c6ff"
          fontSize="10"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          letterSpacing="0.04em"
          transform="rotate(9 164 33)"
        >
          VISUAL PRACTICE
        </text>
        {/* Chunky cobalt blue 6-arm asterisk */}
        <g transform="translate(52, 86) rotate(-14)">
          <rect x="-8" y="-22" width="16" height="44" rx="3" fill="#0038ff" />
          <rect
            x="-8"
            y="-22"
            width="16"
            height="44"
            rx="3"
            fill="#0038ff"
            transform="rotate(60)"
          />
          <rect
            x="-8"
            y="-22"
            width="16"
            height="44"
            rx="3"
            fill="#0038ff"
            transform="rotate(120)"
          />
        </g>
        {/* Main bold statement */}
        <text
          x="148"
          y="61"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="21"
          fontWeight="800"
          fontFamily="var(--font-sans)"
          letterSpacing="-0.03em"
        >
          Clarity meets
        </text>
        <text
          x="142"
          y="85"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="21"
          fontWeight="800"
          fontFamily="var(--font-sans)"
          letterSpacing="-0.03em"
        >
          ambiguity
        </text>
      </svg>
    ),
  },
  {
    id: 'note',
    left: '36%',
    top: '2%',
    width: '34%',
    rotate: 6,
    zIndex: 15,
    render: () => (
      <svg viewBox="0 0 200 205" className="w-full h-auto overflow-visible">
        {/* White die-cut border */}
        <rect
          x="14"
          y="14"
          width="172"
          height="176"
          rx="4"
          fill="#ffffff"
          stroke="#ffffff"
          strokeWidth="14"
          strokeLinejoin="round"
        />
        {/* Soft cobalt-tint sticky note body */}
        <path
          d="M 16,16 L 184,16 L 184,188 L 36,188 Q 16,172 16,154 Z"
          fill="#d6e0ff"
          stroke="#09090b"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Curled bottom-left corner */}
        <path
          d="M 16,154 Q 32,162 40,168 Q 34,178 36,188 Q 22,176 16,154 Z"
          fill="#9db5ff"
          stroke="#09090b"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Text + cobalt blue double strikethrough */}
        <text
          x="32"
          y="50"
          fill="#09090b"
          fontSize="16.5"
          fontWeight="700"
          fontFamily="var(--font-sans)"
          letterSpacing="-0.02em"
        >
          Designing
        </text>
        <path
          d="M 28,45 L 116,42 M 30,49 L 112,47"
          stroke="#0038ff"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <text
          x="32"
          y="72"
          fill="#09090b"
          fontSize="16.5"
          fontWeight="700"
          fontFamily="var(--font-sans)"
          letterSpacing="-0.02em"
        >
          Shaping the
        </text>
        <text
          x="32"
          y="92"
          fill="#09090b"
          fontSize="16.5"
          fontWeight="700"
          fontFamily="var(--font-sans)"
          letterSpacing="-0.02em"
        >
          systems that
        </text>
        <text
          x="32"
          y="112"
          fill="#09090b"
          fontSize="16.5"
          fontWeight="700"
          fontFamily="var(--font-sans)"
          letterSpacing="-0.02em"
        >
          feel alive
        </text>
        {/* Obsidian asterisk */}
        <g transform="translate(142, 152) rotate(12)">
          <rect x="-7.5" y="-21" width="15" height="42" rx="2.5" fill="#09090b" />
          <rect
            x="-7.5"
            y="-21"
            width="15"
            height="42"
            rx="2.5"
            fill="#09090b"
            transform="rotate(60)"
          />
          <rect
            x="-7.5"
            y="-21"
            width="15"
            height="42"
            rx="2.5"
            fill="#09090b"
            transform="rotate(120)"
          />
        </g>
      </svg>
    ),
  },
  {
    id: 'portal',
    left: '64%',
    top: '4%',
    width: '34%',
    rotate: 5,
    zIndex: 25,
    render: () => (
      <svg viewBox="0 0 210 210" className="w-full h-auto overflow-visible">
        <defs>
          <path
            id="sticker-portal-arc"
            d="M 28,168 L 28,82 A 74,74 0 0 1 138,24"
          />
        </defs>
        {/* White die-cut backing */}
        <path
          d="M 16,184 L 16,78 L 76,18 L 154,18 L 194,58 L 194,184 Z"
          fill="#ffffff"
          stroke="#ffffff"
          strokeWidth="16"
          strokeLinejoin="round"
        />
        {/* Curved outer label */}
        <text
          fill="#09090b"
          fontSize="12"
          fontWeight="700"
          fontFamily="var(--font-sans)"
          letterSpacing="-0.01em"
        >
          <textPath href="#sticker-portal-arc" startOffset="6%">
            Systems as unique as the idea
          </textPath>
        </text>
        {/* Warm stone chamfered frame */}
        <path
          d="M 42,174 L 42,84 L 84,42 L 150,42 L 182,74 L 182,174 Z"
          fill="#dedcd7"
          stroke="#09090b"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Electric cobalt blue inner arch */}
        <path
          d="M 56,162 L 56,92 L 90,58 L 144,58 L 168,82 L 168,162 Z"
          fill="#0038ff"
          stroke="#09090b"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Clean editorial line-art figure looking upward */}
        <g transform="translate(108, 22)" stroke="#09090b" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
          <path
            d="M 26,18 C 22,6 37,2 45,10 C 50,15 47,28 42,32 L 38,40 L 25,36 Z"
            fill="#ffffff"
          />
          <path d="M 32,8 C 40,6 47,12 45,20" fill="none" />
          <path
            d="M 22,38 L 44,40 L 54,68 L 44,98 L 18,98 L 14,64 Z"
            fill="#ffffff"
          />
          <path d="M 28,50 L 18,74 L 28,90" fill="none" />
          <path d="M 19,98 L 45,98 L 42,140 L 16,140 Z" fill="#ffffff" />
          <path d="M 31,106 L 29,138" fill="none" />
        </g>
      </svg>
    ),
  },
  {
    id: 'seal',
    left: '2%',
    top: '39%',
    width: '39%',
    rotate: -7,
    zIndex: 30,
    render: () => (
      <svg viewBox="0 0 210 210" className="w-full h-auto overflow-visible">
        <defs>
          <path
            id="sticker-seal-top"
            d="M 32,105 A 73,73 0 1 1 178,105"
          />
          <path
            id="sticker-seal-bottom"
            d="M 30,115 A 75,75 0 0 0 180,115"
          />
        </defs>
        {/* Crisp circular white sticker base */}
        <circle
          cx="105"
          cy="105"
          r="94"
          fill="#ffffff"
          stroke="#d4d4d8"
          strokeWidth="1.5"
        />
        {/* Curved ring typography */}
        <text
          fill="#09090b"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="var(--font-sans)"
          letterSpacing="0.02em"
        >
          <textPath href="#sticker-seal-top" startOffset="50%" textAnchor="middle">
            Graphic design + art direction
          </textPath>
        </text>
        <text
          fill="#52525b"
          fontSize="10"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          letterSpacing="0.02em"
        >
          <textPath href="#sticker-seal-bottom" startOffset="50%" textAnchor="middle">
            Digital image &amp; motion
          </textPath>
        </text>
        {/* Warm stone cross fragment bottom-left */}
        <g transform="translate(76, 134) rotate(-25)">
          <path d="M -16,-16 H 16 V 16 H -16 Z" fill="#dedcd7" />
        </g>
        {/* Dashed cross outline left */}
        <path
          d="M 74,64 H 96 V 86 H 118 V 108 H 96 V 130 H 74 V 108 H 52 V 86 H 74 Z"
          fill="#ffffff"
          stroke="#09090b"
          strokeWidth="2"
          strokeDasharray="4 3"
          transform="rotate(-12 85 97)"
        />
        {/* Soft cobalt cross bottom */}
        <path
          d="M 96,102 H 118 V 124 H 140 V 146 H 118 V 168 H 96 V 146 H 74 V 124 H 96 Z"
          fill="#b4c6ff"
          transform="rotate(-10 107 135)"
        />
        {/* Electric cobalt blue cross top-right */}
        <path
          d="M 118,52 H 140 V 74 H 162 V 96 H 140 V 118 H 118 V 96 H 96 V 74 H 118 Z"
          fill="#0038ff"
          transform="rotate(-18 129 85)"
        />
        {/* Tiny pixel pointer hand */}
        <g transform="translate(128, 102) scale(0.95)">
          <path
            d="M 6,0 H 11 V 8 H 16 V 10 H 21 V 13 H 24 V 22 H 19 V 26 H 8 V 21 H 3 V 15 H 0 V 11 H 6 Z"
            fill="#ffffff"
            stroke="#09090b"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    ),
  },
  {
    id: 'hand',
    left: '34%',
    top: '41%',
    width: '38%',
    rotate: -3,
    zIndex: 35,
    render: () => (
      <svg viewBox="0 0 250 165" className="w-full h-auto overflow-visible">
        <defs>
          <path id="sticker-hand-bottom" d="M 135,146 Q 192,142 224,114" />
        </defs>
        {/* White organic die-cut sticker shape */}
        <path
          d="M 28,46 L 136,24 L 226,44 L 236,92 L 218,136 L 128,154 L 38,142 L 12,96 Z"
          fill="#ffffff"
          stroke="#ffffff"
          strokeWidth="16"
          strokeLinejoin="round"
        />
        {/* Small caption top */}
        <text
          x="128"
          y="36"
          textAnchor="middle"
          fill="#09090b"
          fontSize="11.5"
          fontWeight="700"
          fontFamily="var(--font-sans)"
          letterSpacing="-0.01em"
        >
          Crafted frame by frame
        </text>
        {/* Editorial ink-line hand */}
        <g
          fill="#ffffff"
          stroke="#09090b"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M 222,74 C 194,54 152,48 118,52 L 56,50 C 44,50 44,62 56,64 L 106,68 L 36,68 C 24,68 24,80 36,82 L 104,84 L 46,88 C 34,90 36,102 48,102 L 108,98 L 62,108 C 52,110 54,122 66,120 L 126,110 C 148,118 184,122 216,108 C 228,102 230,82 222,74 Z" />
          <path d="M 140,74 Q 144,82 140,92" fill="none" strokeWidth="1.6" />
          <path d="M 116,74 Q 118,80 116,86" fill="none" strokeWidth="1.5" />
        </g>
        {/* Signature electric cobalt stepped ring/tag */}
        <path
          d="M 86,58 L 104,54 L 108,74 L 96,76 L 98,84 L 84,86 L 80,68 Z"
          fill="#0038ff"
          stroke="#09090b"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Curved bottom caption */}
        <text
          fill="#09090b"
          fontSize="11.5"
          fontWeight="700"
          fontFamily="var(--font-sans)"
        >
          <textPath href="#sticker-hand-bottom" startOffset="8%">
            with tactile energy
          </textPath>
        </text>
      </svg>
    ),
  },
  {
    id: 'pill',
    left: '61%',
    top: '39%',
    width: '40%',
    rotate: 8,
    zIndex: 40,
    render: () => (
      <svg viewBox="0 0 250 180" className="w-full h-auto overflow-visible">
        <defs>
          <path id="sticker-pill-top" d="M 38,68 Q 125,18 214,68" />
          <path id="sticker-pill-bottom" d="M 42,130 Q 125,172 208,130" />
        </defs>
        {/* White die-cut pill contour */}
        <rect
          x="18"
          y="36"
          width="214"
          height="108"
          rx="54"
          fill="#ffffff"
          stroke="#ffffff"
          strokeWidth="22"
        />
        {/* Curved top & bottom text */}
        <text
          fill="#09090b"
          fontSize="16"
          fontWeight="800"
          fontFamily="var(--font-sans)"
          letterSpacing="-0.02em"
        >
          <textPath href="#sticker-pill-top" startOffset="50%" textAnchor="middle">
            Design by day
          </textPath>
        </text>
        <text
          fill="#09090b"
          fontSize="16"
          fontWeight="800"
          fontFamily="var(--font-sans)"
          letterSpacing="-0.02em"
        >
          <textPath href="#sticker-pill-bottom" startOffset="50%" textAnchor="middle">
            Motion by night
          </textPath>
        </text>
        {/* Obsidian pill switch */}
        <rect
          x="32"
          y="56"
          width="186"
          height="68"
          rx="34"
          fill="#0d0d0f"
        />
        {/* Electric cobalt toggle orb inside */}
        <circle cx="152" cy="90" r="28" fill="#0038ff" />
        {/* Warm stone & cobalt retro sunglasses */}
        <g transform="translate(88, 60)">
          <path
            d="M 4,24 C 4,14 22,12 38,14 C 46,15 50,18 54,18 C 58,18 62,15 70,14 C 86,12 104,14 104,24 L 106,36 C 106,48 92,52 76,50 C 64,48 60,36 54,36 C 48,36 44,48 32,50 C 16,52 2,48 2,36 Z"
            fill="#d6e0ff"
            stroke="#09090b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <ellipse
            cx="28"
            cy="32"
            rx="16"
            ry="13"
            fill="#ffffff"
            stroke="#09090b"
            strokeWidth="2.2"
          />
          <ellipse
            cx="80"
            cy="32"
            rx="16"
            ry="13"
            fill="#ffffff"
            stroke="#09090b"
            strokeWidth="2.2"
          />
          {/* Cobalt asterisk pupils */}
          <g transform="translate(28, 32) scale(0.45)">
            <rect x="-4" y="-14" width="8" height="28" fill="#0038ff" />
            <rect x="-4" y="-14" width="8" height="28" fill="#0038ff" transform="rotate(60)" />
            <rect x="-4" y="-14" width="8" height="28" fill="#0038ff" transform="rotate(120)" />
          </g>
          <g transform="translate(80, 32) scale(0.45)">
            <rect x="-4" y="-14" width="8" height="28" fill="#0038ff" />
            <rect x="-4" y="-14" width="8" height="28" fill="#0038ff" transform="rotate(60)" />
            <rect x="-4" y="-14" width="8" height="28" fill="#0038ff" transform="rotate(120)" />
          </g>
        </g>
      </svg>
    ),
  },
  {
    id: 'stack',
    left: '48%',
    top: '68%',
    width: '29%',
    rotate: -6,
    zIndex: 45,
    render: () => (
      <svg viewBox="0 0 180 140" className="w-full h-auto overflow-visible">
        {/* White die-cut outline */}
        <path
          d="M 18,32 L 78,16 L 160,26 L 160,118 L 28,124 Z"
          fill="#ffffff"
          stroke="#ffffff"
          strokeWidth="16"
          strokeLinejoin="round"
        />
        {/* Back layered warm paper cards */}
        <rect
          x="74"
          y="26"
          width="74"
          height="84"
          rx="3"
          fill="#dedcd7"
          stroke="#09090b"
          strokeWidth="2"
        />
        <rect
          x="60"
          y="28"
          width="74"
          height="84"
          rx="3"
          fill="#eae8e3"
          stroke="#09090b"
          strokeWidth="2"
        />
        {/* Front tilted electric cobalt card */}
        <g transform="translate(22, 34) rotate(-14)">
          <rect
            x="0"
            y="10"
            width="72"
            height="84"
            rx="3"
            fill="#0038ff"
            stroke="#09090b"
            strokeWidth="2.3"
          />
          <text
            x="10"
            y="26"
            fill="#ffffff"
            fontSize="9"
            fontWeight="800"
            fontFamily="var(--font-mono)"
            letterSpacing="0.06em"
          >
            ARCHIVE
          </text>
          {/* Minimalist white smiley */}
          <circle cx="28" cy="50" r="2.6" fill="#ffffff" />
          <circle cx="44" cy="50" r="2.6" fill="#ffffff" />
          <path
            d="M 27,60 Q 36,69 45,60"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    ),
  },
];

const AboutStickers = () => {
  return (
    <div
      aria-hidden="true"
      className="about-sticker-cluster relative w-full max-w-[440px] xl:max-w-[500px] aspect-[480/390] select-none pointer-events-auto"
    >
      {stickers.map((sticker) => (
        <div
          key={sticker.id}
          className="about-sticker opacity-0 invisible absolute will-change-transform"
          style={{
            left: sticker.left,
            top: sticker.top,
            width: sticker.width,
            zIndex: sticker.zIndex,
          }}
        >
          <div
            className="transition-transform duration-300 ease-out hover:scale-105 cursor-grab active:cursor-grabbing"
            style={{
              transform: `rotate(${sticker.rotate}deg)`,
              filter: stickerDropShadow,
            }}
          >
            {sticker.render()}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AboutStickers;
