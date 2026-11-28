/** A small desk illustration for the "about" card: laptop with code, panels and a plant. Drawn in code. */
export function DeskArt({ className }) {
  return (
    <svg className={className} viewBox="0 0 240 170" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="da-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1c3a78" />
          <stop offset="1" stopColor="#0a1638" />
        </linearGradient>
        <radialGradient id="da-glow">
          <stop offset="0" stopColor="#3f8cff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#3f8cff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="128" cy="128" rx="112" ry="40" fill="url(#da-glow)" />
      <g fill="#2c5bb0" opacity="0.42">
        <path d="m30 34 38-9v56l-38 9Z" />
        <path d="m176 26 44 12v54l-44-12Z" />
      </g>
      <g stroke="#7fb6ff" strokeWidth="2.4" strokeLinecap="round" opacity="0.65">
        <path d="m37 46 24-6M37 56l18-4.5M37 66l22-5.5M184 46l26 7M184 57l18 5M184 68l28 7.5" />
      </g>
      <path d="m74 40 106 12-12 80-102-18Z" fill="#22345f" />
      <path d="m80 47 93 11-10 66-89-16Z" fill="url(#da-screen)" />
      <g fill="none" stroke="#8ecbff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m113 72-13 12 12 15M139 75l13 14-15 12M131 70l-10 34" />
      </g>
      <path d="m42 128 24-14 102 18 38 8-30 17Z" fill="#5d6f99" />
      <path d="m42 128 134 29v5L42 133Z" fill="#2b3a60" />
      <path d="m78 128 18-8 62 12-20 10Z" fill="#26365c" />
      <g fill="#3f8f6a">
        <path d="M33 112c-3-22-14-30-24-34 3 17 11 29 23 36Z" />
        <path d="M34 112c0-28 8-40 18-47 1 20-4 36-15 48Z" />
        <path d="M35 113c8-18 19-24 30-24-7 14-16 22-29 26Z" />
      </g>
      <path d="M20 112h30l-4 30H24Z" fill="#e8ecf5" />
    </svg>
  )
}
