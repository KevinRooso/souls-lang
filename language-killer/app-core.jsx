/* global React, Icon */
const { useState, useEffect, useRef, useMemo, useCallback } = React;

/* ============ ROUTES ============ */
const ROUTES = [
  { path: "/",           label: "Gate",       glyph: "I",   transition: "fog" },
  { path: "/realms",     label: "Realms",     glyph: "II",  transition: "door" },
  { path: "/pilgrimage", label: "Pilgrimage", glyph: "III", transition: "fog" },
  { path: "/bonfire",    label: "Bonfire",    glyph: "IV",  transition: "ember" },
  { path: "/arena",      label: "Arena",      glyph: "V",   transition: "ember" },
  { path: "/codex",      label: "Codex",      glyph: "VI",  transition: "parchment" },
  { path: "/keeper",     label: "Keeper",     glyph: "VII", transition: "fog" },
  { path: "/trial",      label: "Trial",      glyph: "VIII",transition: "dread" },
  { path: "/covenants",  label: "Covenants",  glyph: "IX",  transition: "door" },
];

/* ============ ROUTER (hash-based) ============ */
const RouterCtx = React.createContext({ path: "/", go: () => {} });

function Router({ children }) {
  const [path, setPath] = useState(() => (location.hash.replace(/^#/, "") || "/"));
  const [veil, setVeil] = useState(null); // {kind, key}

  useEffect(() => {
    const onHash = () => setPath(location.hash.replace(/^#/, "") || "/");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = useCallback((p) => {
    if (p === path) return;
    const route = ROUTES.find(r => r.path === p);
    const kind = route?.transition || "fog";
    setVeil({ kind, key: Date.now() });
    // mid-transition swap
    setTimeout(() => { location.hash = p; window.scrollTo({top:0, behavior:"instant"}); }, 280);
    setTimeout(() => setVeil(null), 900);
  }, [path]);

  return (
    <RouterCtx.Provider value={{ path, go }}>
      {children}
      {veil && <div key={veil.key} className={`transition-veil ${veil.kind}`} aria-hidden="true"/>}
    </RouterCtx.Provider>
  );
}

const useRouter = () => React.useContext(RouterCtx);

/* ============ ICONS — extend with realm/path glyphs ============ */
const Glyph = {
  Gate: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" {...p}>
      <path d="M4 21 V8 a8 8 0 0 1 16 0 V21"/>
      <path d="M4 21 H20 M12 8 V21 M8 12 V21 M16 12 V21"/>
    </svg>
  ),
  Map: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" {...p}>
      <path d="M3 6 L9 4 L15 6 L21 4 V18 L15 20 L9 18 L3 20 z"/>
      <path d="M9 4 V18 M15 6 V20"/>
    </svg>
  ),
  Path: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" {...p}>
      <circle cx="6" cy="6" r="2"/>
      <circle cx="18" cy="18" r="2"/>
      <path d="M8 6 H12 a4 4 0 0 1 4 4 V12 a4 4 0 0 0 4 4 H16"/>
    </svg>
  ),
  Book: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}>
      <path d="M4 4 H10 a2 2 0 0 1 2 2 V20 a2 2 0 0 0 -2 -2 H4 z"/>
      <path d="M20 4 H14 a2 2 0 0 0 -2 2 V20 a2 2 0 0 1 2 -2 H20 z"/>
    </svg>
  ),
  Eye2: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}>
      <path d="M2 12 c2-5 6-7 10-7 s8 2 10 7 c-2 5-6 7-10 7 s-8-2-10-7z"/>
      <circle cx="12" cy="12" r="3"/>
      <circle cx="12" cy="12" r="1" fill="currentColor"/>
    </svg>
  ),
  Crown: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" {...p}>
      <path d="M3 18 L4 8 L8 12 L12 5 L16 12 L20 8 L21 18 z"/>
      <path d="M3 18 H21"/>
    </svg>
  ),
  Mask: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}>
      <path d="M5 6 C8 4 16 4 19 6 V14 C16 18 12 21 12 21 S8 18 5 14 z"/>
      <circle cx="9" cy="11" r="1" fill="currentColor"/>
      <circle cx="15" cy="11" r="1" fill="currentColor"/>
    </svg>
  ),
  Key: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}>
      <circle cx="7" cy="14" r="4"/>
      <path d="M11 14 H21 V11 M17 14 V11"/>
    </svg>
  ),
  Lock: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" {...p}>
      <rect x="5" y="11" width="14" height="10"/>
      <path d="M8 11 V8 a4 4 0 0 1 8 0 V11"/>
    </svg>
  ),
  Ring: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}>
      <circle cx="12" cy="14" r="6"/>
      <path d="M9 8 L12 4 L15 8"/>
    </svg>
  ),
  Tower: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" {...p}>
      <path d="M8 21 V8 L12 4 L16 8 V21 z"/>
      <path d="M10 14 H14 M10 17 H14"/>
    </svg>
  ),
  Star: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" {...p}>
      <path d="M12 3 L14 10 L21 11 L16 16 L17 22 L12 19 L7 22 L8 16 L3 11 L10 10 z"/>
    </svg>
  ),
  Burger: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...p}>
      <path d="M4 7 H20 M4 12 H20 M4 17 H20"/>
    </svg>
  ),
  X: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...p}>
      <path d="M5 5 L19 19 M19 5 L5 19"/>
    </svg>
  ),
  Send: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" {...p}>
      <path d="M3 12 L21 4 L17 12 L21 20 z"/>
    </svg>
  ),
};

/* ============ NAV ============ */
function Nav() {
  const { path, go } = useRouter();
  const [drawer, setDrawer] = useState(false);

  const click = (p) => (e) => { e?.preventDefault(); setDrawer(false); go(p); };

  const navItems = ROUTES.slice(1, 8); // skip Gate (logo) and last covenants? show core

  return (
    <>
      <nav className="nav">
        <div className="container nav-inner">
          <button className="brand" onClick={click("/")}>
            <span className="brand-mark"><Icon.Flame/></span>
            <span>Wanderer's Tongue</span>
          </button>
          <div className="nav-links">
            {ROUTES.slice(1).map(r => (
              <button key={r.path} className={`nav-link ${path===r.path?"active":""}`} onClick={click(r.path)}>
                {r.label}
              </button>
            ))}
          </div>
          <button className="nav-burger" onClick={()=>setDrawer(true)} aria-label="Open menu">
            <Glyph.Burger/>
          </button>
        </div>
      </nav>

      {drawer && (
        <div className="mobile-drawer" role="dialog" aria-modal="true">
          <button className="drawer-close" onClick={()=>setDrawer(false)} aria-label="Close menu">
            <Glyph.X/>
          </button>
          {ROUTES.map(r => (
            <button key={r.path} className="drawer-link" onClick={click(r.path)}>
              <span>{r.label}</span>
              <span className="glyph">{r.glyph}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}

/* ============ BREADCRUMB ============ */
function Crumbs() {
  const { path } = useRouter();
  if (path === "/") return null;
  const route = ROUTES.find(r => r.path === path);
  if (!route) return null;
  return (
    <div className="crumbs" aria-label="Breadcrumb">
      <div className="crumbs-inner">
        <span>Gate</span>
        <span className="ember"/>
        <span className="crumb-current">{route.label}</span>
      </div>
    </div>
  );
}

/* ============ AMBIENT LAYERS ============ */
function Atmosphere({ count = 14 }) {
  return (
    <>
      <div className="fog-layer" aria-hidden="true"/>
      <Embers count={count}/>
    </>
  );
}

/* ============ CURSOR EMBER ============ */
function CursorEmber() {
  const ref = useRef(null);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let raf = 0, x=0, y=0, tx=0, ty=0;
    const onMove = (e) => { tx = e.clientX; ty = e.clientY; ref.current?.classList.add("show"); };
    const tick = () => {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18;
      if (ref.current) { ref.current.style.transform = `translate(${x-3}px, ${y-3}px)`; }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} className="cursor-ember" aria-hidden="true"/>;
}

window.ROUTES = ROUTES;
window.Router = Router;
window.useRouter = useRouter;
window.Glyph = Glyph;
window.Nav = Nav;
window.Crumbs = Crumbs;
window.Atmosphere = Atmosphere;
window.CursorEmber = CursorEmber;
