/* global React, Icon, Glyph, useRouter, BossPortrait, Embers, PageHead */
const { useState: useStateP2, useEffect: useEffectP2, useRef: useRefP2 } = React;

/* ================================================================== */
/* PAGE: ARENA                                                          */
/* ================================================================== */
const SCENARIOS = [
  { id:"market", name:"Marketplace",  where:"Castile · noon",        blurb:"A vendor who never repeats himself." },
  { id:"tavern", name:"Tavern",       where:"Castile · dusk",        blurb:"A drunk traveler with too much to say." },
  { id:"gate",   name:"Border Gate",  where:"Castile · midnight",    blurb:"A guard who suspects you of forgery." },
  { id:"hall",   name:"Scholar's Hall", where:"Castile · before dawn", blurb:"A debate where citation is currency." },
];

function ArenaPage() {
  const [scen, setScen] = useStateP2(SCENARIOS[0]);
  const [resolve, setResolve] = useStateP2(76);
  const [input, setInput] = useStateP2("");
  const [msgs, setMsgs] = useStateP2([
    { who:"npc", text:"Buenas tardes. ¿Buscáis algo en particular, o solo el aroma del cobre?" },
    { who:"hint", text:"He greets you and gestures at his copper trinkets." },
  ]);
  const send = () => {
    if (!input.trim()) return;
    const t = input.trim();
    setMsgs(m => [...m, { who:"you", text: t }]);
    setInput("");
    setResolve(r => Math.max(20, r - 6 - Math.random()*10));
    setTimeout(() => {
      setMsgs(m => [...m, { who:"npc", text:"Hm. Vuestro acento llega de lejos. ¿Cuánto ofrecéis?" }]);
    }, 700);
  };
  return (
    <div className="page page-enter">
      <Embers count={6}/>
      <div className="container">
        <PageHead eyebrow="V — Arena" title="Speak, or be spoken over." sub="One encounter at a time. Each word costs Resolve."/>
        <div className="arena">
          <div className="arena-stage">
            <div style={{display:"flex", gap:24, alignItems:"flex-start"}}>
              <div className="arena-silhouette" aria-hidden="true">
                <BossPortrait/>
              </div>
              <div style={{flex:1}}>
                <div className="encounter-name">{scen.name}</div>
                <div className="encounter-where">{scen.where}</div>
                <p style={{fontFamily:"var(--serif)", fontStyle:"italic", color:"var(--bone-dim)", marginTop:8}}>{scen.blurb}</p>
              </div>
            </div>

            <div className="resolve">
              <span>Resolve</span>
              <div className="resolve-bar"><div className="resolve-fill" style={{width: resolve+"%"}}/></div>
              <span style={{color:"var(--ember)"}}>{Math.round(resolve)}%</span>
            </div>

            <div className="chat" role="log">
              {msgs.map((m,i) => {
                const cls = m.who==="you" ? "bubble you" : m.who==="hint" ? "bubble them" : "bubble them";
                return (
                  <div key={i} className={cls}>
                    {m.who==="hint" ? <span className="gloss">{m.text}</span> : m.text}
                  </div>
                );
              })}
            </div>

            <div className="encounter-input">
              <input
                placeholder="Reply in Spanish…"
                value={input}
                onChange={e=>setInput(e.target.value)}
                onKeyDown={e=>e.key==="Enter" && send()}
              />
              <button className="btn btn-primary btn-sm" onClick={send}><Glyph.Send/></button>
            </div>
          </div>

          <aside className="arena-side">
            <div className="side-label">Encounters</div>
            <div className="scenario-list">
              {SCENARIOS.map(s => (
                <button key={s.id}
                  className={`scenario ${scen.id===s.id?"active":""}`}
                  onClick={()=>{ setScen(s); setMsgs([{who:"npc", text:"…"}]); setResolve(80); }}>
                  <h4>{s.name}</h4>
                  <p>{s.blurb}</p>
                </button>
              ))}
            </div>
            <div style={{marginTop:24}} className="side-label">Keeper note</div>
            <p style={{fontFamily:"var(--serif)", fontStyle:"italic", color:"var(--bone-dim)", fontSize:".94rem", lineHeight:1.55}}>
              Numbers break your flow. Bargain in halves first.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/* PAGE: CODEX                                                          */
/* ================================================================== */
const CODEX = {
  Vocabulary: [
    { tag:"Market", title:"rebajar", snippet:"To lower a price; to soften a claim.", ex:"¿Podría rebajarlo un poco?" },
    { tag:"Travel", title:"sendero",  snippet:"A narrow path; a way one is already on.", ex:"Tomamos el sendero del bosque." },
    { tag:"Body",   title:"hueco",    snippet:"Hollow. Useful in metaphors of absence.", ex:"Un hueco en la pared." },
    { tag:"Time",   title:"madrugar", snippet:"To rise before the dawn — verb without English equal.", ex:"Madrugué para esperarte." },
  ],
  Grammar: [
    { tag:"Conditional", title:"Polite Conditional", snippet:"Used when bargaining without sounding forceful.", ex:"¿Podría rebajarlo?" },
    { tag:"Subjunctive", title:"Future of Supposition", snippet:"Wonders aloud about what is so.", ex:"Habrá quien lo niegue." },
    { tag:"Mood",        title:"Imperfect Subjunctive", snippet:"For wishes the world has not yet granted.", ex:"Si pudiera, lo haría." },
  ],
  Culture: [
    { tag:"Hours",   title:"La sobremesa", snippet:"The hour after the meal where leaving is rude and silence is rest.", ex:"" },
    { tag:"Address", title:"Tú vs Usted", snippet:"Closeness is given, never assumed.", ex:"" },
  ],
  Idioms: [
    { tag:"Idiom",   title:"No me hago a la idea", snippet:"I can't get used to the idea.", ex:"No me hago a la idea de tu partida." },
    { tag:"Idiom",   title:"Estar en las nubes",   snippet:"To be in the clouds — distracted, dreaming.", ex:"" },
  ],
  Relics: [
    { tag:"Relic",   title:"Coin of Halves",   snippet:"Splits prices into two when you bargain.", ex:"" },
    { tag:"Relic",   title:"Tongue of Iron",   snippet:"Refuses one foreign word per encounter.", ex:"" },
    { tag:"Relic",   title:"Lantern of Echoes", snippet:"Lets you replay one sentence you misheard.", ex:"" },
    { tag:"Relic",   title:"Sealed (locked)",  snippet:"Discovered after the third Trial.", ex:"", locked:true },
  ],
};

function CodexPage() {
  const tabs = Object.keys(CODEX);
  const [tab, setTab] = useStateP2(tabs[0]);
  return (
    <div className="page page-enter">
      <Embers count={5}/>
      <div className="container">
        <PageHead eyebrow="VI — Codex" title="An archive that reads back." sub="Fragments pulled from realms you've passed through."/>
        <div className="codex-tabs">
          {tabs.map(t => (
            <button key={t} className={`codex-tab ${tab===t?"active":""}`} onClick={()=>setTab(t)}>{t}</button>
          ))}
        </div>
        <div className="codex-grid">
          {CODEX[tab].map((e,i) => (
            <div key={i} className={`codex-entry ${e.locked?"locked":""}`}>
              <div className="codex-tag">{e.tag}</div>
              <div className="codex-title">{e.title}</div>
              <div className="codex-snippet">{e.snippet}</div>
              {e.ex && <div className="codex-example">{e.ex}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/* PAGE: KEEPER                                                         */
/* ================================================================== */
function KeeperPage() {
  const { go } = useRouter();
  const insights = [
    { tag:"Weakness detected", body:"Numbers break your flow during bargaining.",
      action:"Next encounter will hide prices inside faster speech." },
    { tag:"Memory", body:"You hesitated at the polite conditional twice last session.",
      action:"I will keep returning it as Ash until it stops costing you Resolve." },
    { tag:"Difficulty", body:"Your Resolve is steady. The vendor will speak with less mercy.",
      action:"+1 noise · −10% phrase repetition." },
    { tag:"Next best action", body:"A single Bonfire round will clear your debt before Trial.",
      action:"Estimated cost: 4 minutes." },
  ];
  return (
    <div className="page page-enter">
      <Embers count={4}/>
      <div className="container">
        <PageHead eyebrow="VII — The Keeper" title="The one who watches the embers." sub="Not a teacher. Something older. It tells you only what is useful tonight."/>

        <div className="keeper-chamber">
          <div className="keeper-figure">
            <BossPortrait/>
          </div>

          <div className="insight-cards">
            {insights.map((it, i) => (
              <div key={i} className="insight">
                <div className="insight-label">{it.tag}</div>
                <div className="insight-body">"{it.body}"</div>
                <div className="insight-actions">
                  <span className="mono" style={{color:"var(--bone-faint)"}}>{it.action}</span>
                </div>
              </div>
            ))}
            <div style={{display:"flex", gap:10, flexWrap:"wrap", marginTop:6}}>
              <button className="btn btn-primary btn-sm" onClick={()=>go("/arena")}>Accept Quest</button>
              <button className="btn btn-ghost btn-sm">Lower Difficulty</button>
              <button className="btn btn-ghost btn-sm">Show Why</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/* PAGE: TRIAL                                                          */
/* ================================================================== */
function TrialPage() {
  const { go } = useRouter();
  return (
    <div className="page page-enter">
      <Embers count={3}/>
      <div className="container">
        <PageHead eyebrow="VIII — Trial" title="One door. One tongue. One chance." sub="Failed phrases return as Ash. Earned ones become relic."/>

        <div className="trial">
          <div className="trial-silhouette"><BossPortrait/></div>
          <div className="trial-eyebrow">Available Trial</div>
          <h2>The Vendor of Hollow Tongues</h2>
          <p className="trial-flavor">He has waited a long time for someone who can bargain without flinching.</p>

          <div className="trial-stats">
            <div className="trial-stat"><div className="trial-stat-l">Required</div><div className="trial-stat-v">Conditional · Numbers · Idiom</div></div>
            <div className="trial-stat"><div className="trial-stat-l">Readiness</div><div className="trial-stat-v">72%</div></div>
            <div className="trial-stat"><div className="trial-stat-l">Reward</div><div className="trial-stat-v">Coin of Halves</div></div>
            <div className="trial-stat danger"><div className="trial-stat-l">Risk</div><div className="trial-stat-v">3 phrases ⟶ Ash</div></div>
          </div>

          <div className="trial-cta" style={{display:"flex", gap:10, flexWrap:"wrap", justifyContent:"center"}}>
            <button className="btn btn-primary" onClick={()=>{}}>Face the Trial</button>
            <button className="btn btn-ghost" onClick={()=>go("/bonfire")}>Tend Bonfire First</button>
          </div>
        </div>

        <div className="locked-trials">
          <div className="locked-trial"><div className="locked-trial-glyph"><Glyph.Lock/></div><div className="locked-trial-name">The Cathedral Debate</div></div>
          <div className="locked-trial"><div className="locked-trial-glyph"><Glyph.Lock/></div><div className="locked-trial-name">The Border Forger</div></div>
          <div className="locked-trial"><div className="locked-trial-glyph"><Glyph.Lock/></div><div className="locked-trial-name">The Lord of Tongues</div></div>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/* PAGE: COVENANTS                                                      */
/* ================================================================== */
function CovenantsPage() {
  const paths = [
    { name:"Traveler",  blurb:"Survive any street, any meal, any train.",  glyph:<Glyph.Path/> },
    { name:"Scholar",   blurb:"Read the literature behind the language.",   glyph:<Glyph.Book/> },
    { name:"Diplomat",  blurb:"Bargain, persuade, and refuse with grace.",  glyph:<Glyph.Crown/> },
    { name:"Merchant",  blurb:"Numbers, contracts, and the polite no.",     glyph:<Glyph.Key/> },
    { name:"Bard",      blurb:"Idiom, rhythm, and the room when you speak.",glyph:<Glyph.Star/> },
  ];
  const tiers = [
    { name:"Free Wanderer", num:"Free", unit:"", flavor:"Test the embers without commitment.", lines:["1 Realm","Bonfire & Codex","2 Trials per moon"], featured:false },
    { name:"Ember Scholar", num:"$12", unit:"/ mo", flavor:"For pilgrims walking the long road.", lines:["All Realms","Unlimited Bonfire & Arena","Keeper insights","Daily Trial"], featured:true },
    { name:"Lord of Tongues", num:"$28", unit:"/ mo", flavor:"For those who refuse to be misunderstood.", lines:["Everything in Ember","Custom Trials","Locked Relics","Voice review"], featured:false },
  ];
  return (
    <div className="page page-enter">
      <Embers count={4}/>
      <div className="container">
        <PageHead eyebrow="IX — Covenants" title="Choose how you walk." sub="A path shapes what your Keeper teaches you next."/>

        <div className="paths">
          {paths.map(p => (
            <button key={p.name} className="path">
              <div className="path-glyph">{p.glyph}</div>
              <h5>{p.name}</h5>
              <p>{p.blurb}</p>
            </button>
          ))}
        </div>

        <PageHead title="Tiers." sub="Plain prices. Cancel any moon."/>

        <div className="tiers">
          {tiers.map(t => (
            <div key={t.name} className={`tier ${t.featured?"featured":""}`}>
              {t.featured && <div className="tier-tag">Most chosen</div>}
              <h4>{t.name}</h4>
              <p className="tier-flavor">{t.flavor}</p>
              <div className="tier-price">
                <span className="tier-price-num">{t.num}</span>
                {t.unit && <span className="tier-price-unit">{t.unit}</span>}
              </div>
              <ul className="tier-features">
                {t.lines.map(l => <li key={l}>{l}</li>)}
              </ul>
              <button className={`btn ${t.featured?"btn-primary":"btn-ghost"} btn-sm`}>Take this Covenant</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

window.ArenaPage = ArenaPage;
window.CodexPage = CodexPage;
window.KeeperPage = KeeperPage;
window.TrialPage = TrialPage;
window.CovenantsPage = CovenantsPage;
