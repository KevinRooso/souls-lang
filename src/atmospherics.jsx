import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export { motion, AnimatePresence };

/* ============ ICONS ============ */
export const Icon = {
  Flame: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2.5 c2 3 5 5 5 9 a5 5 0 1 1 -10 0 c0-2 1-3 2-4 c0 2 1 3 2 3 c0-3-1-5 1-8z"/><path d="M10 14 a2 2 0 0 0 4 0 c0-1-1-1.5-2-2.5 c-1 1-2 1.5-2 2.5z"/></svg>),
  Eye: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}><path d="M2 12 s3-7 10-7 10 7 10 7 -3 7 -10 7 -10-7 -10-7z"/><circle cx="12" cy="12" r="2.6"/></svg>),
  Sword: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3 L21 3 L21 10 L11 20 L4 20 L4 13 z"/><path d="M11 13 L4 20"/><path d="M14 10 L7 17"/></svg>),
  Scroll: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" {...p}><path d="M5 4 h12 a2 2 0 0 1 2 2 v12 a2 2 0 0 0 2 2 H7 a2 2 0 0 1-2-2 z"/><path d="M9 9 h6 M9 13 h6"/></svg>),
  Skull: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}><path d="M5 11 a7 7 0 0 1 14 0 v3 l-2 2 v3 h-3 v-2 h-4 v2 h-3 v-3 l-2-2 z"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/></svg>),
  Compass: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}><circle cx="12" cy="12" r="9"/><path d="M16 8 L13 13 L8 16 L11 11 z" fill="currentColor"/></svg>),
  Mic: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...p}><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11 a7 7 0 0 0 14 0 M12 18 v3"/></svg>),
  Play: (p) => (<svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M7 4 L20 12 L7 20 z"/></svg>),
  Sigil: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" {...p}><path d="M12 2 L20 8 L17 20 L7 20 L4 8 z"/><circle cx="12" cy="12" r="3" fill="currentColor" opacity=".4"/><path d="M12 2 v20 M4 8 L20 8"/></svg>),
  Map: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}><path d="M3 6 L9 4 L15 6 L21 4 L21 18 L15 20 L9 18 L3 20 z"/><path d="M9 4 V18 M15 6 V20"/></svg>),
  Hearth: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" {...p}><path d="M5 21 L5 9 L12 4 L19 9 L19 21 z"/><path d="M9 21 V14 H15 V21"/><path d="M12 17 a1.5 2 0 0 1 1.5 2 a1.5 2 0 0 1 -3 0 c0-1 .5-1 1-1.4 c0 .6 .3 .8 .5 .8z" fill="currentColor"/></svg>),
  Chat: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}><path d="M4 5 h16 v11 h-9 l-5 4 v-4 h-2 z"/></svg>),
  Crown: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" {...p}><path d="M3 18 L4 8 L9 12 L12 5 L15 12 L20 8 L21 18 z"/><path d="M3 18 H21"/></svg>),
  Lock: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}><rect x="5" y="11" width="14" height="10"/><path d="M8 11 V8 a4 4 0 0 1 8 0 V11"/></svg>),
  Cross: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...p}><path d="M5 5 L19 19 M19 5 L5 19"/></svg>),
  ArrowRight: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12 H19 M13 6 L19 12 L13 18"/></svg>),
  Bone: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}><path d="M5 8 a2 2 0 1 1 3 -3 c1 1 2 2 3 2 c1 0 2-1 3-2 a2 2 0 1 1 3 3 c0 1-1 2-2 3 c1 1 2 2 2 3 a2 2 0 1 1-3 3 c-1-1-2-2-3-2 c-1 0-2 1-3 2 a2 2 0 1 1-3-3 c0-1 1-2 2-3 c-1-1-2-2-2-3z"/></svg>),
  Send: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12 L21 3 L17 21 L13 13 z M13 13 L3 12"/></svg>),
};

/* ============ EMBERS ============ */
export function Embers({ count = 28, intensity = 1 }) {
  const dots = useMemo(() => Array.from({ length: Math.round(count * intensity) }, () => ({
    left: Math.random() * 100,
    duration: 8 + Math.random() * 14,
    delay: -Math.random() * 20,
    drift: (Math.random() - 0.5) * 200,
    size: 0.6 + Math.random() * 1.6,
    bottom: Math.random() * 30,
  })), [count, intensity]);
  return (
    <div className="embers" aria-hidden="true">
      {dots.map((d, i) => (
        <span key={i} className="ember-dot"
          style={{ left:`${d.left}%`, bottom:`${d.bottom}%`, animationDuration:`${d.duration}s`, animationDelay:`${d.delay}s`, transform:`scale(${d.size})`, "--drift":`${d.drift}px` }}/>
      ))}
    </div>
  );
}

/* ============ ANIMATED HERO + BONFIRE ============ */
export function HeroBonfireScene({ rank = 2, realm = "castile" }) {
  const isYamato = realm === "yamato";
  return (
    <svg className="bonfire-svg" viewBox="0 0 600 360" preserveAspectRatio="xMidYMax meet" style={{ width: "100%", height: "100%" }}>
      <defs>
        <radialGradient id="hb-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor={isYamato ? "#d4a86a" : "#e0823f"} stopOpacity="0.55"/>
          <stop offset="40%" stopColor={isYamato ? "#8a6a3a" : "#7a3a18"} stopOpacity="0.25"/>
          <stop offset="100%" stopColor="#000" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="hb-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isYamato ? "#0c1418" : "#1a1108"}/>
          <stop offset="100%" stopColor="#040302"/>
        </linearGradient>
        <radialGradient id="hb-flame" cx="0.5" cy="0.65" r="0.5">
          <stop offset="0%" stopColor="#ffd9a0" stopOpacity="1"/>
          <stop offset="35%" stopColor={isYamato ? "#d4a86a" : "#e0823f"} stopOpacity="0.95"/>
          <stop offset="80%" stopColor={isYamato ? "#8a4a3a" : "#7a2f10"} stopOpacity="0.6"/>
          <stop offset="100%" stopColor="#3a1a0a" stopOpacity="0"/>
        </radialGradient>
        <filter id="hb-blur"><feGaussianBlur stdDeviation="2"/></filter>
      </defs>

      <ellipse cx="300" cy="280" rx="280" ry="120" fill="url(#hb-glow)"/>

      <path d="M0 240 L80 220 L160 235 L240 215 L320 230 L400 210 L480 230 L560 215 L600 230 L600 360 L0 360z" fill={isYamato ? "#0a1418" : "#0e0a06"} opacity="0.7"/>

      {isYamato ? (
        <g opacity="0.85">
          <path d="M50 290 L60 250 L70 290 z" fill="#0a1014"/>
          <path d="M530 285 L545 240 L560 285 z" fill="#0a1014"/>
          <g transform="translate(450 220)" fill="#080d10">
            <rect x="0" y="50" width="6" height="50"/>
            <rect x="50" y="50" width="6" height="50"/>
            <rect x="-6" y="40" width="68" height="6"/>
            <rect x="-2" y="48" width="60" height="3"/>
          </g>
        </g>
      ) : (
        <g opacity="0.9">
          <path d="M400 250 L400 180 L408 165 L412 150 L420 140 L428 150 L432 165 L440 180 L440 250 z" fill="#0d0906"/>
          <path d="M460 250 L460 200 L468 188 L474 200 L474 250 z" fill="#0a0705"/>
          <path d="M150 250 L150 220 L158 210 L164 220 L164 250 z" fill="#080604"/>
          <rect x="416" y="200" width="3" height="8" fill="#e0823f" opacity="0.7"/>
          <rect x="416" y="220" width="3" height="8" fill="#e0823f" opacity="0.5"/>
        </g>
      )}

      <path d="M0 290 L600 290 L600 360 L0 360z" fill="url(#hb-ground)"/>

      <ellipse cx="300" cy="305" rx="80" ry="14" fill="#040302"/>
      <ellipse cx="300" cy="303" rx="70" ry="10" fill="#0a0805"/>
      {[-65,-45,-25,0,25,45,65].map((x,i)=>(
        <ellipse key={i} cx={300+x} cy={300} rx={i===3?12:8} ry={i===3?7:5} fill="#1a1410" stroke="#2a2018" strokeWidth="0.5"/>
      ))}

      <g transform="translate(300 305)">
        <rect x="-1.5" y="-90" width="3" height="80" fill="#1a1410"/>
        <rect x="-10" y="-12" width="20" height="3" fill="#1a1410"/>
        <rect x="-1.5" y="-10" width="3" height="6" fill="#0a0604"/>
      </g>

      <motion.g
        animate={{ scaleY: [1, 1.06, 0.96, 1.04, 1], scaleX: [1, 0.96, 1.04, 0.98, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "300px 295px" }}
      >
        <ellipse cx="300" cy="270" rx="58" ry="74" fill="url(#hb-flame)" opacity="0.5" filter="url(#hb-blur)"/>
        <path d="M300 230 C 280 245 270 260 272 280 C 274 295 285 305 300 305 C 315 305 326 295 328 280 C 330 260 320 245 300 230 z" fill="url(#hb-flame)"/>
        <path d="M300 245 C 290 255 285 270 290 285 C 295 295 305 295 310 285 C 315 270 310 255 300 245 z" fill="#ffe2b0" opacity="0.9"/>
      </motion.g>

      <motion.ellipse
        cx="300" cy="280"
        rx="14" ry="22"
        fill="#ffd9a0"
        opacity="0.85"
        animate={{ opacity:[0.7,0.95,0.7,0.9,0.75], scaleY:[1,0.9,1.1,0.95,1] }}
        transition={{ duration: 0.9, repeat: Infinity, ease:"easeInOut" }}
        style={{ transformOrigin: "300px 280px" }}
      />

      <HeroFigure rank={rank} realm={realm}/>

      <g fill="#3a2a18" opacity="0.5">
        {Array.from({length: 22}).map((_, i) => (
          <circle key={i} cx={Math.random()*600} cy={310 + Math.random()*45} r={Math.random()*1.2}/>
        ))}
      </g>

      <ellipse cx="300" cy="340" rx="380" ry="40" fill="#0a0604" opacity="0.7"/>
    </svg>
  );
}

function HeroFigure({ rank = 2, realm = "castile" }) {
  const isYamato = realm === "yamato";
  const cx = 380, cy = 305;

  return (
    <motion.g
      transform={`translate(${cx} ${cy})`}
      animate={{ y: [0, -1.5, 0, -1, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <ellipse cx="-15" cy="-50" rx="40" ry="60" fill={isYamato ? "#d4a86a" : "#e0823f"} opacity="0.08" filter="blur(2px)"/>

      <g>
        <path d="M-12 0 L-18 -30 L-8 -30 L-4 0 z" fill="#020100"/>
        <path d="M14 0 L20 -30 L10 -30 L6 0 z" fill="#020100"/>
        <path d={`M-22 -45 L-26 -10 L-32 0 L24 0 L20 -10 L18 -45 z`} fill="#040302"/>
        <path d="M-14 -90 L-18 -78 L-18 -55 L18 -55 L18 -78 L14 -90 L8 -94 L-8 -94 z" fill="#020100"/>
        <path d="M-14 -82 L-12 -68 L12 -68 L14 -82 L8 -86 L-8 -86 z" fill="#0a0604"/>
        <ellipse cx="0" cy="-74" rx="6" ry="5" fill="#000"/>
        {rank >= 1 && <ellipse cx="-3" cy="-74" rx="0.8" ry="1.2" fill={isYamato ? "#d4a86a" : "#e0823f"} opacity="0.7"/>}
        {rank >= 1 && <ellipse cx="3" cy="-74" rx="0.8" ry="1.2" fill={isYamato ? "#d4a86a" : "#e0823f"} opacity="0.7"/>}
      </g>

      {rank >= 0 && (
        <g>
          <rect x="28" y="-42" width="2" height="44" fill="#1a1410"/>
          <rect x="22" y="-40" width="14" height="2" fill="#1a1410"/>
          <rect x="28" y="-44" width="2" height="3" fill="#3a2a18"/>
        </g>
      )}

      {rank >= 2 && (
        <g fill="#0a0805" stroke="#1a1410" strokeWidth="0.5">
          <path d="M-22 -55 L-30 -45 L-26 -38 L-18 -45 z"/>
          <path d="M22 -55 L30 -45 L26 -38 L18 -45 z"/>
        </g>
      )}

      {rank >= 3 && (
        <g>
          <path d="M-12 -50 L12 -50 L10 -30 L-10 -30 z" fill="#0e0a06" stroke="#1a1410" strokeWidth="0.6"/>
          <path d="M-2 -42 L2 -42 L3 -36 L-3 -36 z" fill={isYamato ? "#c89858" : "#b08a3d"} opacity="0.7"/>
          <path d="M-22 -45 L-30 -8 L-26 -2 L-22 -10 z" fill="#0a0604"/>
          <path d="M22 -45 L30 -8 L26 -2 L22 -10 z" fill="#0a0604"/>
        </g>
      )}

      {rank >= 4 && (
        <motion.g
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ellipse cx="0" cy="-50" rx="32" ry="50" fill={isYamato ? "#d4a86a" : "#e0823f"} opacity="0.12" filter="blur(2px)"/>
          <path d="M-10 -94 L-10 -100 L-6 -96 L-3 -100 L0 -96 L3 -100 L6 -96 L10 -100 L10 -94 z" fill={isYamato ? "#c89858" : "#b08a3d"}/>
        </motion.g>
      )}
    </motion.g>
  );
}

/* ============ BOSS PORTRAIT ============ */
export function BossPortrait({ kind = "merchant" }) {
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
      <g fill="#020201" stroke="#1a0f08" strokeWidth="1">
        <path d="M100 60 L114 80 L120 130 L130 180 L70 180 L80 130 L86 80 z"/>
        <path d="M100 60 C90 60 84 70 84 80 L116 80 C116 70 110 60 100 60z"/>
      </g>
      <g fill="#15100a" stroke="#3a2a18" strokeWidth="0.8">
        <path d="M88 78 L112 78 L110 96 L100 102 L90 96 z"/>
      </g>
      <ellipse cx="94" cy="86" rx="2" ry="3" fill="#d97334" opacity="0.95"/>
      <ellipse cx="106" cy="86" rx="2" ry="3" fill="#d97334" opacity="0.95"/>
      <path d="M70 110 L80 90 L84 110 z M130 110 L120 90 L116 110 z" fill="#0a0705"/>
      <rect width="200" height="200" fill="#0a0705" opacity="0.25"/>
      <ellipse cx="100" cy="180" rx="120" ry="20" fill="#1a1108" opacity="0.7"/>
    </svg>
  );
}

/* ============ LOADING SCREEN BETWEEN ZONES ============ */
export function LoadingScreen({ zone, sub, onDone, duration = 1100 }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => {
      const t = Math.min(1, (Date.now() - start) / duration);
      setProgress(t);
      if (t >= 1) {
        clearInterval(id);
        setTimeout(() => onDone && onDone(), 80);
      }
    }, 40);
    return () => clearInterval(id);
  }, [duration, onDone]);
  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <Embers count={20} intensity={1.4}/>
      <motion.div
        className="loading-zone-name"
        initial={{ opacity: 0, y: 16, letterSpacing: "0.8em" }}
        animate={{ opacity: 1, y: 0, letterSpacing: "0.32em" }}
        transition={{ duration: 0.6, ease: [0.2,0.8,0.2,1] }}
      >
        {zone}
      </motion.div>
      {sub && (
        <motion.div className="loading-zone-sub"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.2 }}
        >{sub}</motion.div>
      )}
      <div className="loading-bar">
        <div className="loading-bar-fill" style={{ width: `${progress * 100}%` }}/>
      </div>
    </motion.div>
  );
}
