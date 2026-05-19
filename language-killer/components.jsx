/* global React */
const { useState, useEffect, useRef, useMemo } = React;

/* ============ ICONS ============ */
const Icon = {
  Flame: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 2.5 c2 3 5 5 5 9 a5 5 0 1 1 -10 0 c0-2 1-3 2-4 c0 2 1 3 2 3 c0-3-1-5 1-8z"/>
      <path d="M10 14 a2 2 0 0 0 4 0 c0-1-1-1.5-2-2.5 c-1 1-2 1.5-2 2.5z"/>
    </svg>
  ),
  Eye: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}>
      <path d="M2 12 s3-7 10-7 10 7 10 7 -3 7 -10 7 -10-7 -10-7z"/>
      <circle cx="12" cy="12" r="2.6"/>
    </svg>
  ),
  Sword: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M14 3 L21 3 L21 10 L11 20 L4 20 L4 13 z"/>
      <path d="M11 13 L4 20"/>
      <path d="M14 10 L7 17"/>
    </svg>
  ),
  Scroll: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" {...p}>
      <path d="M5 4 h12 a2 2 0 0 1 2 2 v12 a2 2 0 0 0 2 2 H7 a2 2 0 0 1-2-2 z"/>
      <path d="M9 9 h6 M9 13 h6"/>
    </svg>
  ),
  Skull: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}>
      <path d="M5 11 a7 7 0 0 1 14 0 v3 l-2 2 v3 h-3 v-2 h-4 v2 h-3 v-3 l-2-2 z"/>
      <circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/>
    </svg>
  ),
  Compass: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}>
      <circle cx="12" cy="12" r="9"/>
      <path d="M16 8 L13 13 L8 16 L11 11 z" fill="currentColor"/>
    </svg>
  ),
  Mic: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...p}>
      <rect x="9" y="3" width="6" height="12" rx="3"/>
      <path d="M5 11 a7 7 0 0 0 14 0 M12 18 v3"/>
    </svg>
  ),
  Play: (p) => (<svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M7 4 L20 12 L7 20 z"/></svg>),
  Sigil: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" {...p}>
      <path d="M12 2 L20 8 L17 20 L7 20 L4 8 z"/>
      <circle cx="12" cy="12" r="3" fill="currentColor" opacity=".4"/>
      <path d="M12 2 v20 M4 8 L20 8"/>
    </svg>
  ),
  Cross: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...p}><path d="M5 5 L19 19 M19 5 L5 19"/></svg>),
};

/* ============ EMBER LAYER ============ */
function Embers({ count = 28 }) {
  const dots = useMemo(() => Array.from({ length: count }, (_, i) => ({
    left: Math.random() * 100,
    duration: 8 + Math.random() * 14,
    delay: -Math.random() * 20,
    drift: (Math.random() - 0.5) * 200,
    size: 0.6 + Math.random() * 1.6,
    bottom: Math.random() * 30,
  })), [count]);
  return (
    <div className="embers" aria-hidden="true">
      {dots.map((d, i) => (
        <span
          key={i}
          className="ember-dot"
          style={{
            left: `${d.left}%`,
            bottom: `${d.bottom}%`,
            animationDuration: `${d.duration}s`,
            animationDelay: `${d.delay}s`,
            transform: `scale(${d.size})`,
            "--drift": `${d.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

/* ============ HERO SCENERY (silhouette + citadel) ============ */
function HeroScenery() {
  return (
    <svg className="scenery" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a0806"/>
          <stop offset="40%" stopColor="#1a1108"/>
          <stop offset="70%" stopColor="#3a1a0a"/>
          <stop offset="100%" stopColor="#0a0806"/>
        </linearGradient>
        <radialGradient id="moon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#d97334" stopOpacity="0.5"/>
          <stop offset="50%" stopColor="#7a3a18" stopOpacity="0.2"/>
          <stop offset="100%" stopColor="#000" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c160e"/>
          <stop offset="100%" stopColor="#0a0806"/>
        </linearGradient>
        <linearGradient id="mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e0a06"/>
          <stop offset="100%" stopColor="#040302"/>
        </linearGradient>
      </defs>

      {/* sky */}
      <rect width="1600" height="900" fill="url(#sky)"/>
      {/* glow */}
      <ellipse cx="900" cy="520" rx="700" ry="220" fill="url(#moon)"/>
      {/* far hills */}
      <path d="M0 620 L120 580 L260 600 L400 560 L520 590 L680 540 L820 570 L980 530 L1120 560 L1280 540 L1420 570 L1600 540 L1600 900 L0 900z" fill="url(#far)" opacity="0.85"/>

      {/* citadel — distant ruined towers */}
      <g opacity="0.92">
        {/* central spire */}
        <path d="M820 560 L820 320 L832 290 L838 260 L848 240 L862 260 L868 290 L880 320 L880 560 z" fill="#0d0906"/>
        <path d="M825 560 L825 360 L850 320 L875 360 L875 560 z" fill="#15100a"/>
        <rect x="844" y="380" width="12" height="22" fill="#3a1a0a"/>
        <rect x="844" y="420" width="12" height="22" fill="#3a1a0a"/>
        {/* left tower (broken) */}
        <path d="M720 560 L720 420 L740 400 L740 380 L760 360 L772 380 L772 560 z" fill="#0a0705"/>
        <path d="M740 400 L760 380 L744 360 L740 350 z" fill="#0a0705"/>
        {/* right tower */}
        <path d="M920 560 L920 440 L940 420 L955 400 L975 420 L975 560 z" fill="#0a0705"/>
        <rect x="945" y="450" width="8" height="14" fill="#3a1a0a"/>
        {/* outer fragments */}
        <path d="M620 560 L620 480 L640 460 L660 480 L660 560 z" fill="#080604"/>
        <path d="M1020 560 L1020 470 L1038 450 L1058 470 L1058 560 z" fill="#080604"/>
        <path d="M1100 560 L1100 500 L1116 484 L1132 500 L1132 560 z" fill="#080604"/>
        {/* curtain wall */}
        <rect x="540" y="540" width="560" height="40" fill="#070504"/>
        <g fill="#070504">
          {Array.from({length: 14}).map((_, i) => (
            <rect key={i} x={540 + i*40} y="525" width="20" height="18"/>
          ))}
        </g>
        {/* faint window glow */}
        <rect x="848" y="380" width="4" height="12" fill="#d97334" opacity="0.55"/>
        <rect x="848" y="422" width="4" height="12" fill="#d97334" opacity="0.4"/>
        <rect x="947" y="453" width="3" height="8" fill="#d97334" opacity="0.4"/>
      </g>

      {/* mid ridge */}
      <path d="M0 700 L120 680 L240 700 L360 670 L480 690 L600 660 L760 690 L920 670 L1080 690 L1240 660 L1400 690 L1600 670 L1600 900 L0 900z" fill="url(#mid)"/>

      {/* dead trees */}
      <g stroke="#0a0705" strokeWidth="2.5" fill="none" opacity="0.85">
        <path d="M180 720 L180 640 M180 670 L160 650 M180 660 L195 640 M180 690 L170 685"/>
        <path d="M1340 730 L1340 650 M1340 680 L1320 660 M1340 670 L1360 650"/>
        <path d="M1450 740 L1450 680 M1450 710 L1438 700 M1450 700 L1462 690"/>
      </g>

      {/* lone wanderer silhouette — facing away, on a rise */}
      <g transform="translate(760 720)">
        {/* rocky perch */}
        <path d="M-90 0 L-60 -10 L-20 -8 L20 -14 L60 -10 L100 -4 L120 0 L120 50 L-90 50 z" fill="#040302"/>
        {/* cloak figure */}
        <g fill="#020201">
          <path d="M0 -90 L8 -110 L-8 -110 z"/>{/* hood top */}
          <path d="M-22 -95 L22 -95 L18 -50 L24 -10 L-24 -10 L-18 -50 z"/>{/* cloak */}
          <path d="M-26 -50 L-32 -8 L-22 -8 z M26 -50 L32 -8 L22 -8 z"/>{/* cloak hem */}
        </g>
        {/* faint backlight */}
        <ellipse cx="0" cy="-60" rx="50" ry="80" fill="#d97334" opacity="0.06"/>
        {/* sword planted */}
        <path d="M30 -10 L30 30" stroke="#15100a" strokeWidth="3"/>
        <path d="M22 -12 L38 -12" stroke="#15100a" strokeWidth="2"/>
      </g>

      {/* foreground ground */}
      <path d="M0 780 L1600 780 L1600 900 L0 900z" fill="#020201"/>
      {/* ash particles */}
      <g fill="#3a2a18" opacity="0.6">
        {Array.from({length: 40}).map((_, i) => (
          <circle key={i} cx={Math.random()*1600} cy={780 + Math.random()*120} r={Math.random()*1.4}/>
        ))}
      </g>

      {/* fog overlays */}
      <rect width="1600" height="900" fill="url(#sky)" opacity="0.15"/>
      <ellipse cx="800" cy="780" rx="900" ry="120" fill="#1a1108" opacity="0.6"/>
    </svg>
  );
}

/* ============ BOSS PORTRAIT (abstract masked figure) ============ */
function BossPortrait() {
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="bgrad" cx="0.5" cy="0.6" r="0.6">
          <stop offset="0%" stopColor="#3a1a0a"/>
          <stop offset="60%" stopColor="#0d0805"/>
          <stop offset="100%" stopColor="#000"/>
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill="url(#bgrad)"/>
      {/* shadowy figure — hooded */}
      <g fill="#020201" stroke="#1a0f08" strokeWidth="1">
        <path d="M100 60 L114 80 L120 130 L130 180 L70 180 L80 130 L86 80 z"/>
        <path d="M100 60 C90 60 84 70 84 80 L116 80 C116 70 110 60 100 60z"/>
      </g>
      {/* mask */}
      <g fill="#15100a" stroke="#3a2a18" strokeWidth="0.8">
        <path d="M88 78 L112 78 L110 96 L100 102 L90 96 z"/>
      </g>
      {/* eye glow */}
      <ellipse cx="94" cy="86" rx="2" ry="3" fill="#d97334" opacity="0.95"/>
      <ellipse cx="106" cy="86" rx="2" ry="3" fill="#d97334" opacity="0.95"/>
      {/* shoulder spikes */}
      <path d="M70 110 L80 90 L84 110 z M130 110 L120 90 L116 110 z" fill="#0a0705"/>
      {/* fog */}
      <rect width="200" height="200" fill="#0a0705" opacity="0.25"/>
      <ellipse cx="100" cy="180" rx="120" ry="20" fill="#1a1108" opacity="0.7"/>
    </svg>
  );
}

window.Icon = Icon;
window.Embers = Embers;
window.HeroScenery = HeroScenery;
window.BossPortrait = BossPortrait;
