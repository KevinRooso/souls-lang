/* global React, Icon, Glyph, useRouter, HeroScenery, Embers, Atmosphere */
const { useState: useStateP1, useEffect: useEffectP1, useRef: useRefP1, useMemo: useMemoP1 } = React;

/* ============ shared chrome ============ */
function PageHead({ eyebrow, title, sub }) {
  return (
    <div className="page-head">
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      {title && <h2 className="section-title">{title}</h2>}
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  );
}

function LoadingVeil({ text }) {
  return (
    <div className="loading-veil" role="status" aria-live="polite">
      <div className="loading-text">{text}</div>
    </div>
  );
}

/* ================================================================== */
/* PAGE: GATE                                                          */
/* ================================================================== */
function GatePage() {
  const { go } = useRouter();
  const doors = [
    { path: "/realms",     name: "Realms",     glyph: <Glyph.Map/>,   num: "I",   hint: "Choose the tongue you will enter." },
    { path: "/bonfire",    name: "Bonfire",    glyph: <Icon.Flame/>,  num: "II",  hint: "Recover what you have forgotten." },
    { path: "/arena",      name: "Arena",      glyph: <Glyph.Mask/>,  num: "III", hint: "Speak under pressure." },
    { path: "/codex",      name: "Codex",      glyph: <Glyph.Book/>,  num: "IV",  hint: "Uncover hidden patterns." },
    { path: "/trial",      name: "Trial",      glyph: <Glyph.Crown/>, num: "V",   hint: "Face mastery, or return as Ash." },
  ];
  return (
    <div className="gate">
      <div className="gate-bg">
        <HeroScenery/>
      </div>
      <Atmosphere count={20}/>

      <div className="gate-content">
        <div className="gate-mark"><Icon.Flame/></div>
        <h1>Beyond the gate, language <em>becomes trial</em>.</h1>
        <p className="gate-sub">A ruined realm where every phrase is earned, every mistake returns as Ash, and fluency is claimed through fire.</p>
        <div className="gate-cta">
          <button className="btn btn-primary" onClick={()=>go("/realms")}>Open the Gate</button>
          <button className="btn btn-ghost" onClick={()=>go("/keeper")}>Consult the Keeper</button>
        </div>
        <div className="gate-teaser">
          <span><span className="pip">●</span> 3 Ash await review</span>
          <span><span className="pip">●</span> 1 Trial is ready</span>
          <span><span className="pip">●</span> The Keeper is watching</span>
        </div>
      </div>

      <div className="doors container">
        {doors.map(d => (
          <button key={d.path} className="door" onClick={()=>go(d.path)} aria-label={`${d.name}: ${d.hint}`}>
            <span className="door-num">{d.num}</span>
            <span className="door-glyph">{d.glyph}</span>
            <span className="door-name">{d.name}</span>
            <span className="door-hint">{d.hint}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ================================================================== */
/* PAGE: REALMS                                                         */
/* ================================================================== */
const REALMS = [
  { id:"es", name:"Castile",     tongue:"Spanish",   mood:"Sun-bleached ruins",   diff:"Initiate",   prog:42, locked:false, glyph:<Glyph.Tower/>,
    quest:"Market of Hollow Tongues" },
  { id:"fr", name:"Verdun",      tongue:"French",    mood:"Lantern-lit cathedrals", diff:"Adept",   prog:18, locked:false, glyph:<Glyph.Ring/>,
    quest:"Garden of Borrowed Names" },
  { id:"jp", name:"Higan",       tongue:"Japanese",  mood:"Mountain shrines",     diff:"Pilgrim",    prog:8,  locked:false, glyph:<Glyph.Star/>,
    quest:"The Three Strokes" },
  { id:"de", name:"Eisenwald",   tongue:"German",    mood:"Iron forests",         diff:"Adept",      prog:0,  locked:false, glyph:<Glyph.Key/>,
    quest:"The Compound Hours" },
  { id:"it", name:"Solenne",     tongue:"Italian",   mood:"Marble and salt",      diff:"Initiate",   prog:0,  locked:false, glyph:<Glyph.Ring/>,
    quest:"Terraces of Vowels" },
  { id:"ko", name:"Cheongdo",    tongue:"Korean",    mood:"Reed plains",          diff:"Pilgrim",    prog:0,  locked:false, glyph:<Glyph.Path/>,
    quest:"Letters Born in Wind" },
  { id:"ar", name:"Sahir",       tongue:"Arabic",    mood:"Glass desert",         diff:"Pilgrim",    prog:0,  locked:false, glyph:<Glyph.Star/>,
    quest:"The Right-Hand Verses" },
  { id:"pt", name:"Aldeia",      tongue:"Portuguese",mood:"Coastal mist",         diff:"Initiate",   prog:0,  locked:true,  glyph:<Glyph.Tower/>,
    quest:"—" },
  { id:"zh", name:"Wuhan",       tongue:"Mandarin",  mood:"River of brushstrokes",diff:"Lordly",     prog:0,  locked:true,  glyph:<Glyph.Crown/>,
    quest:"—" },
];

function RealmsPage() {
  const { go } = useRouter();
  const [open, setOpen] = useStateP1(null);
  return (
    <div className="page page-enter">
      <Embers count={10}/>
      <div className="container">
        <PageHead
          eyebrow="II — Choose Your Realm"
          title="The tongues await."
          sub="Each realm is its own ruin. Step into one and the others fall silent."
        />
        <div className="realm-grid">
          {REALMS.map(r => (
            <button key={r.id} className={`realm ${r.locked?"locked":""}`} onClick={()=>!r.locked && setOpen(r)}>
              <div className="realm-glyph">{r.glyph}</div>
              <div className="realm-name">{r.name}</div>
              <div className="realm-tongue">{r.tongue}{r.locked && " · sealed"}</div>
              <div className="realm-meta"><span>{r.mood}</span><b>{r.diff}</b></div>
              <div className="realm-progress"><span style={{width: r.prog+"%"}}/></div>
            </button>
          ))}
        </div>
      </div>
      {open && (
        <div className="modal-veil" onClick={()=>setOpen(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <button className="modal-x" onClick={()=>setOpen(null)} aria-label="Close"><Glyph.X/></button>
            <h3>{open.name}</h3>
            <div className="modal-meta">{open.tongue} · {open.diff}</div>
            <div className="modal-row"><span>Fluency Flame</span><b>{open.prog}%</b></div>
            <div className="modal-row"><span>Mood</span><b>{open.mood}</b></div>
            <div className="modal-row"><span>Recommended Quest</span><b>{open.quest}</b></div>
            <div className="modal-actions">
              <button className="btn btn-primary" onClick={()=>{setOpen(null); go("/pilgrimage");}}>Enter Realm</button>
              <button className="btn btn-ghost" onClick={()=>setOpen(null)}>Not yet</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================================================================== */
/* PAGE: PILGRIMAGE                                                     */
/* ================================================================== */
function PilgrimagePage() {
  const { go } = useRouter();
  const nodes = [
    { name:"Bonfire",    label:"Wake",       path:"/bonfire",    state:"done"    },
    { name:"Vocabulary", label:"Gather",     path:"/codex",      state:"current" },
    { name:"Arena",      label:"Speak",      path:"/arena",      state:"next"    },
    { name:"Codex",      label:"Unseal",     path:"/codex",      state:"next"    },
    { name:"Trial",      label:"Face",       path:"/trial",      state:"locked"  },
  ];
  return (
    <div className="page page-enter">
      <Embers count={8}/>
      <div className="container">
        <div className="journey-head">
          <div>
            <div className="eyebrow">III — Pilgrimage</div>
            <h2 className="section-title" style={{textAlign:"left"}}>Castile.</h2>
            <p className="section-sub" style={{textAlign:"left", margin:"4px 0 0"}}>Your trail still smoulders.</p>
          </div>
          <div className="journey-stats">
            <div className="j-stat"><b>42%</b>Fluency Flame</div>
            <div className="j-stat"><b>7</b>Ash to Review</div>
            <div className="j-stat"><b>13</b>Days at Bonfire</div>
          </div>
        </div>

        <div className="journey-map">
          <div className="journey-line"/>
          {nodes.map((n,i) => (
            <button key={i}
              className={`node ${n.state==="current"?"current":""} ${n.state==="locked"?"locked":""}`}
              onClick={()=> n.state!=="locked" && go(n.path)}>
              <span className="node-dot">
                {n.state==="locked" ? <Glyph.Lock/> :
                 n.state==="current" ? <Icon.Flame/> :
                 <span style={{fontFamily:"var(--mono)", fontSize:".7rem", color:"var(--ember)"}}>{i+1}</span>}
              </span>
              <span className="node-label">{n.label}</span>
              <span className="node-name">{n.name}</span>
            </button>
          ))}
        </div>

        <div className="next-quest">
          <div>
            <div className="meta">Next Quest</div>
            <h3>Market of Hollow Tongues</h3>
            <p>Bargain in fragments. The vendor will not repeat himself, and the coins listen.</p>
          </div>
          <div style={{display:"flex", gap:10, flexWrap:"wrap"}}>
            <button className="btn btn-primary" onClick={()=>go("/arena")}>Kindle</button>
            <button className="btn btn-ghost" onClick={()=>go("/keeper")}>Ask Keeper</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/* PAGE: BONFIRE                                                        */
/* ================================================================== */
const ASH = [
  { phrase:"¿Podría rebajarlo un poco?", gloss:"Polite conditional · bargaining", answer:"Could you lower it a little?" },
  { phrase:"No me hago a la idea.",       gloss:"Idiom · resignation",            answer:"I can't get used to the idea." },
  { phrase:"Habrá quien lo niegue.",      gloss:"Future of supposition",          answer:"There will be those who deny it." },
];

function BonfirePage() {
  const [i, setI] = useStateP1(0);
  const [revealed, setRev] = useStateP1(false);
  const [input, setInput] = useStateP1("");
  const card = ASH[i];
  const next = (claimed) => {
    setRev(false); setInput("");
    setI((i+1) % ASH.length);
  };
  return (
    <div className="page page-enter">
      <Embers count={14}/>
      <div className="container">
        <PageHead eyebrow="IV — Bonfire" title="Sit. Tend the embers." sub="What you forgot returns as fuel."/>

        <div className="bonfire-stage">
          <div className="bonfire-flame" aria-hidden="true">
            <div className="bonfire-base"/>
          </div>
          <p className="keeper-quote">These errors are not failures. They are fuel.</p>

          <div className="review-area">
            <div className="review-card">
              <div className="review-eyebrow">Ash {i+1} of {ASH.length}</div>
              <div className="review-prompt">"{card.phrase}"</div>
              <div className="review-gloss">{card.gloss}</div>
              <input
                className="review-input"
                placeholder="Translate, or speak your guess…"
                value={input}
                onChange={e=>setInput(e.target.value)}
              />
              {revealed && (
                <div className="review-reveal">{card.answer}</div>
              )}
              <div className="review-actions">
                {!revealed
                  ? <button className="btn btn-ghost btn-sm" onClick={()=>setRev(true)}>Reveal</button>
                  : <>
                      <button className="btn btn-ghost btn-sm" onClick={()=>next(false)}>Return to Ash</button>
                      <button className="btn btn-primary btn-sm" onClick={()=>next(true)}>Claimed</button>
                    </>
                }
              </div>
              <div className="review-progress">{i+1} / {ASH.length} tended tonight</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

window.GatePage = GatePage;
window.RealmsPage = RealmsPage;
window.PilgrimagePage = PilgrimagePage;
window.BonfirePage = BonfirePage;
window.PageHead = PageHead;
window.LoadingVeil = LoadingVeil;
