export function BurningToastArtwork() {
  return (
    <div className="relative pt-2 pb-2 max-w-sm">
      {/* Lavender editorial frame with masking-tape stickers */}
      <div className="bg-[#B9A7E8] ink-border hard-shadow p-4 sm:p-5 relative -rotate-1">
        {/* Masking tape corners */}
        <span
          aria-hidden="true"
          className="absolute -top-2.5 left-5 w-14 h-4 bg-[#F6D34A] ink-border -rotate-6"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-2.5 right-6 w-14 h-4 bg-[#F3B49A] ink-border rotate-6"
        />

        <div className="flex flex-row md:flex-col lg:flex-row items-center justify-between gap-3">
          {/* Original SVG Burning Toast Character */}
          <svg
            viewBox="0 0 180 175"
            className="w-32 h-32 md:w-28 md:h-28 lg:w-40 lg:h-40 shrink-0 animate-float-toast"
            role="img"
            aria-label="Original burning toast illustration with smoke puffs and panicked eyes"
          >
            {/* Smoke puffs */}
            <g className="animate-smoke">
              <path
                d="M58 46 C48 34, 62 22, 70 30 C74 16, 94 18, 94 32 C106 24, 118 38, 106 48"
                fill="#FFF5DF"
                stroke="#211D19"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle
                cx="48"
                cy="24"
                r="6"
                fill="#F3B49A"
                stroke="#211D19"
                strokeWidth="2.5"
              />
              <circle
                cx="118"
                cy="20"
                r="5"
                fill="#F6D34A"
                stroke="#211D19"
                strokeWidth="2.5"
              />
            </g>

            {/* Outer & inner flames */}
            <path
              d="M36 122 C24 98, 42 78, 48 92 C48 64, 72 60, 74 82 C84 54, 112 62, 106 88 C122 72, 144 92, 130 122 Z"
              fill="#E6533D"
              stroke="#211D19"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M50 122 C44 104, 58 92, 64 102 C66 84, 86 84, 88 102 C98 86, 116 98, 110 122 Z"
              fill="#F6D34A"
              stroke="#211D19"
              strokeWidth="2.5"
            />

            {/* Toast crust & inner crumb */}
            <path
              d="M44 76 C44 58, 124 58, 124 76 C128 84, 122 92, 120 96 L122 146 C122 152, 117 156, 111 156 L57 156 C51 156, 46 152, 46 146 L48 96 C46 92, 40 84, 44 76 Z"
              fill="#F3B49A"
              stroke="#211D19"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M54 80 C54 68, 114 68, 114 80 L113 144 L55 144 Z"
              fill="#FFF5DF"
              stroke="#211D19"
              strokeWidth="2.5"
            />

            {/* Charred top patch */}
            <path
              d="M56 79 C64 70, 104 70, 112 79 C104 88, 92 84, 84 90 C74 84, 64 89, 56 79 Z"
              fill="#211D19"
            />

            {/* Deadpan X eyes */}
            <line
              x1="67"
              y1="102"
              x2="77"
              y2="112"
              stroke="#211D19"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line
              x1="77"
              y1="102"
              x2="67"
              y2="112"
              stroke="#211D19"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line
              x1="92"
              y1="102"
              x2="102"
              y2="112"
              stroke="#211D19"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line
              x1="102"
              y1="102"
              x2="92"
              y2="112"
              stroke="#211D19"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Wobbly mouth */}
            <path
              d="M71 128 Q84 120 97 128"
              fill="none"
              stroke="#211D19"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Sparkle doodle */}
            <path
              d="M142 54 L146 64 L156 68 L146 72 L142 82 L138 72 L128 68 L138 64 Z"
              fill="#F6D34A"
              stroke="#211D19"
              strokeWidth="2"
            />
          </svg>

          {/* Editorial stamp & margin caption */}
          <div className="space-y-2.5">
            <div className="inline-block bg-[#FFF5DF] ink-border px-2.5 py-1 rotate-3 font-display text-[11px] text-[#E6533D]">
              CASE FILE #4092
            </div>
            <p className="font-hand text-sm font-bold text-[#211D19] leading-snug">
              &ldquo;i&apos;m totally fine&rdquo; — person currently on fire
            </p>
            <div className="inline-flex items-center gap-1.5 bg-[#211D19] text-[#F6D34A] font-grotesk text-[11px] font-bold px-2.5 py-1">
              <span>STATUS:</span>
              <span className="underline decoration-[#E6533D] underline-offset-2">
                PENDING
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Hand-drawn dashed arrow pointing toward confession booth on desktop */}
      <svg
        viewBox="0 0 130 48"
        className="hidden lg:block w-32 h-11 ml-auto -mt-1 mr-4"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M8 10 C46 38, 84 38, 114 18"
          stroke="#211D19"
          strokeWidth="2.5"
          strokeDasharray="5 4"
          strokeLinecap="round"
        />
        <path
          d="M104 14 L117 17 L110 30"
          stroke="#211D19"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
