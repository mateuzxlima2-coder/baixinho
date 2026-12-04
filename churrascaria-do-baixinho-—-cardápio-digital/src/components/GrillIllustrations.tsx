import React from 'react';

interface SkilletGraphicProps {
  variant: 'tradicional' | 'completa' | 'meia';
}

export const ChapaIllustration: React.FC<SkilletGraphicProps> = ({ variant }) => {
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-t-xl bg-[#0D0C0B] border-b border-[#C8A951]/15 flex items-center justify-center">
      {/* Subtle ember glow and iron skillet contrast lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            variant === 'completa'
              ? 'radial-gradient(circle at 50% 62%, rgba(217, 35, 46, 0.24) 0%, rgba(200, 169, 81, 0.1) 38%, rgba(13, 12, 11, 0.96) 76%)'
              : 'radial-gradient(circle at 50% 60%, rgba(200, 169, 81, 0.18) 0%, rgba(217, 35, 46, 0.14) 36%, rgba(13, 12, 11, 0.96) 76%)',
        }}
      />

      <svg
        viewBox="0 0 360 180"
        className="relative z-10 h-full w-full max-w-[340px]"
        role="img"
        aria-label="Ilustração estilizada de picanha fatiada na chapa de ferro fumegante"
      >
        <defs>
          <linearGradient id={`iron-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2A2826" />
            <stop offset="50%" stopColor="#171615" />
            <stop offset="100%" stopColor="#090909" />
          </linearGradient>
          <linearGradient id={`sear-${variant}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7A1D1B" />
            <stop offset="45%" stopColor="#A92C23" />
            <stop offset="85%" stopColor="#5C1612" />
          </linearGradient>
          <linearGradient id={`fat-${variant}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E7CFA0" />
            <stop offset="100%" stopColor="#C8A951" />
          </linearGradient>
          <linearGradient id={`steam-${variant}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#F4EFE6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F4EFE6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Rising chapa steam ribbons */}
        <path
          d="M115 86 C108 68, 126 56, 118 34"
          fill="none"
          stroke={`url(#steam-${variant})`}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M175 78 C184 58, 165 44, 177 20"
          fill="none"
          stroke={`url(#steam-${variant})`}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M235 84 C228 65, 246 52, 238 28"
          fill="none"
          stroke={`url(#steam-${variant})`}
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Wooden board base under cast iron */}
        <rect
          x="52"
          y="132"
          width="256"
          height="18"
          rx="5"
          fill="#3A2516"
          stroke="#6A452A"
          strokeWidth="1"
        />

        {/* Cast iron handle */}
        <path
          d="M272 114 L322 106 C328 105, 330 113, 323 116 L272 124 Z"
          fill="#1F1D1B"
          stroke="#C8A951"
          strokeOpacity="0.35"
          strokeWidth="1"
        />

        {/* Cast iron skillet */}
        <ellipse
          cx="176"
          cy="118"
          rx="112"
          ry="24"
          fill={`url(#iron-${variant})`}
          stroke="#C8A951"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <ellipse
          cx="176"
          cy="114"
          rx="98"
          ry="17"
          fill="#121110"
          stroke="#2E2B28"
          strokeWidth="1"
        />

        {/* Sliced Picanha Steaks on the Chapa */}
        <g transform="translate(0, -2)">
          {/* Slice 1 */}
          <path
            d="M98 112 C102 96, 134 94, 140 110 C138 118, 102 120, 98 112 Z"
            fill={`url(#sear-${variant})`}
          />
          <path
            d="M100 104 C109 94, 131 94, 138 102"
            fill="none"
            stroke={`url(#fat-${variant})`}
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Slice 2 */}
          <path
            d="M136 113 C140 94, 176 92, 182 111 C178 120, 142 121, 136 113 Z"
            fill={`url(#sear-${variant})`}
          />
          <path
            d="M139 103 C149 92, 171 92, 179 101"
            fill="none"
            stroke={`url(#fat-${variant})`}
            strokeWidth="3.8"
            strokeLinecap="round"
          />

          {/* Slice 3 */}
          <path
            d="M174 114 C178 96, 214 94, 220 112 C216 121, 180 122, 174 114 Z"
            fill={`url(#sear-${variant})`}
          />
          <path
            d="M177 104 C187 94, 209 94, 217 102"
            fill="none"
            stroke={`url(#fat-${variant})`}
            strokeWidth="3.6"
            strokeLinecap="round"
          />

          {/* Extra slices for Completa */}
          {variant !== 'meia' && (
            <>
              <path
                d="M210 112 C214 98, 246 97, 250 111 C246 118, 214 119, 210 112 Z"
                fill={`url(#sear-${variant})`}
              />
              <path
                d="M213 104 C222 96, 240 96, 247 103"
                fill="none"
                stroke={`url(#fat-${variant})`}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </>
          )}

          {/* Grill char marks */}
          <line x1="114" y1="103" x2="122" y2="114" stroke="#220807" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="154" y1="101" x2="162" y2="115" stroke="#220807" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="192" y1="102" x2="200" y2="115" stroke="#220807" strokeWidth="1.8" strokeLinecap="round" />

          {/* Golden garlic chips */}
          <ellipse cx="132" cy="108" rx="4" ry="2.2" fill="#E3B954" />
          <ellipse cx="168" cy="112" rx="3.5" ry="2" fill="#D4A33D" />
          <ellipse cx="204" cy="107" rx="4" ry="2.2" fill="#E3B954" />
          {variant === 'completa' && (
            <>
              <rect x="86" y="109" width="12" height="5" rx="2" fill="#E6C367" transform="rotate(-12 86 109)" />
              <rect x="242" y="108" width="13" height="5" rx="2" fill="#E6C367" transform="rotate(10 242 108)" />
            </>
          )}
        </g>

        {/* Subtle glowing embers */}
        <circle cx="118" cy="126" r="1.5" fill="#D9232E" opacity="0.8" />
        <circle cx="162" cy="128" r="1.8" fill="#C8A951" opacity="0.7" />
        <circle cx="218" cy="126" r="1.5" fill="#D9232E" opacity="0.85" />
      </svg>
    </div>
  );
};

export const CrossedForksMark: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 20 18 6" />
    <path d="m16 4 2 2 2-2" />
    <path d="M20 20 6 6" />
    <path d="M4 4l2 2 2-2" />
  </svg>
);
