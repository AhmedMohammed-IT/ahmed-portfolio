import styles from './HeroScene.module.css'

/** The office backdrop behind the portrait, drawn in code: window light, a desk, a lamp glow and soft plant leaves. */
export function HeroScene() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <svg className={styles.art} viewBox="0 0 700 500" preserveAspectRatio="xMaxYMax slice" focusable="false">
        <defs>
          <linearGradient id="hs-window" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9db9e8" stopOpacity="0.34" />
            <stop offset="1" stopColor="#4f6fa8" stopOpacity="0.04" />
          </linearGradient>
          <radialGradient id="hs-lamp">
            <stop offset="0" stopColor="#ffcf8a" stopOpacity="0.75" />
            <stop offset="1" stopColor="#ffb257" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hs-desk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a6a4d" stopOpacity="0.75" />
            <stop offset="1" stopColor="#241a17" stopOpacity="0.2" />
          </linearGradient>
          <filter id="hs-soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        <g filter="url(#hs-soft)">
          <path d="M96 0h118l-34 360H92Z" fill="url(#hs-window)" />
          <path d="M236 0h62l-40 360h-52Z" fill="url(#hs-window)" opacity="0.7" />
          <path d="M452 0h96l30 360h-96Z" fill="url(#hs-window)" opacity="0.55" />
          <path d="M566 0h40l36 360h-44Z" fill="url(#hs-window)" opacity="0.4" />

          {/* plant */}
          <g fill="#2f5a45" opacity="0.62">
            <path d="M96 330c-8-52-36-74-66-82 10 38 28 68 62 86Z" />
            <path d="M100 328c-2-70 18-100 44-120 2 48-10 90-38 122Z" />
            <path d="M102 332c20-48 52-62 82-60-18 34-42 56-78 64Z" />
            <path d="M92 332c-26-26-54-30-78-22 22 22 46 32 78 28Z" />
          </g>
          <path d="M74 334h56l-8 62H84Z" fill="#c9b9a6" opacity="0.4" />

          {/* lamp */}
          <circle cx="628" cy="232" r="105" fill="url(#hs-lamp)" />
          <path d="M600 218h58l16 30h-90Z" fill="#ffe3b3" opacity="0.8" />
          <path d="M628 248v108" stroke="#c9a577" strokeWidth="4" opacity="0.7" />

          {/* open laptop */}
          <path d="m520 296 118 8-10 72-116-6Z" fill="#101a30" opacity="0.92" />
          <path d="m532 307 94 7-7 50-93-5Z" fill="#2b4470" opacity="0.55" />
          <path d="m486 378 150 8-18 12-152-9Z" fill="#8d96ab" opacity="0.5" />
        </g>

        <path d="M0 396 700 372v128H0Z" fill="url(#hs-desk)" />
        <path d="M0 396 700 372" stroke="#e7bb85" strokeWidth="1.5" opacity="0.45" />
      </svg>

      <svg className={styles.waves} viewBox="0 0 600 220" preserveAspectRatio="none" focusable="false">
        {[0, 1, 2, 3, 4, 5, 6].map((line) => (
          <path key={line} d={`M-20 ${70 + line * 11}C120 ${10 + line * 14} 250 ${190 - line * 4} 620 ${96 + line * 15}`} />
        ))}
      </svg>
    </div>
  )
}
