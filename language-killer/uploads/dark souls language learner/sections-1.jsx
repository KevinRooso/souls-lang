/* global React, ReactDOM, Icon, Embers, HeroScenery, BossPortrait */
const { useState, useEffect, useRef, useMemo } = React;

/* ============ DATA ============ */
const PILLARS = [
  { num: "I", title: "Enter a Realm", body: "Choose your target language. The kingdom shapes itself around your tongue.", icon: "Compass" },
  { num: "II", title: "Train at Bonfires", body: "Adaptive micro-lessons that bend to what you almost know and what you keep forgetting.", icon: "Flame" },
  { num: "III", title: "Face Encounters", body: "Speak with AI personas — merchants, scholars, strangers — who will not slow down for you.", icon: "Mic" },
  { num: "IV", title: "Defeat Bosses", body: "Mastery trials that demand fluency under pressure. Pass them, or rest, and try again.", icon: "Sword" },
  { num: "V", title: "Unlock Lore", body: "Idioms, history, and culture earned page by page in the Codex.", icon: "Scroll" },
];

const KEEPER_LINES = [
  { tab: "Diagnose",
    msg: "I have watched your last seven sessions. You answer vocabulary quickly in isolation, but hesitate when prices and numbers appear together. We will mend that first.",
    blocks: [
      ["Learner model", <>A2 · Castile · <b>recall under pressure</b> faltering · vocabulary stable</>],
      ["Top weakness", <><b>Numbers ≥ 100</b> in dialogue — accuracy drops 38% versus isolation</>],
      ["Memory", <>Three phrases returned as Ash since dawn. Two from yesterday's market trial.</>],
    ] },
  { tab: "Plan",
    msg: "Three small quests this week. The Market for vocabulary, the Atrium for listening, then a single conversation at the gate. Small fires burn longer.",
    blocks: [
      ["Next best action", <>Begin <b>The Market of Hollow Tongues</b> — drills your weakest pattern in scene</>],
      ["Schedule", <>Today · 14m · Tomorrow · 22m · Friday · 5m boss trial</>],
      ["Difficulty", <>Raised one notch to <b>Tempered</b>. Estus reduced from 5 to 3.</>],
    ] },
  { tab: "Adjust",
    msg: "You answered the last three rounds without a hint. The road grows easy. I will lengthen it.",
    blocks: [
      ["Detected", <><b>Boredom signal</b> — response time 1.2s below average for your level</>],
      ["Action", <>Difficulty raised. Native-pace audio. One distractor per question.</>],
      ["If you stumble", <>I will fall back, gently, to the prior cadence within two turns.</>],
    ] },
  { tab: "Review",
    msg: "You stumbled on 'regatear' twice. I have placed it in the Ash, alongside three phrases you almost had. We revisit at first light.",
    blocks: [
      ["In Ash", <><b>regatear</b> · <b>fiado</b> · <b>la deuda</b> · <i>por vs para</i></>],
      ["Will return", <>Tomorrow at the Bonfire — interleaved with two phrases you have mastered</>],
      ["Why it matters", <>These three are the spine of every market dialogue in Castile.</>],
    ] },
];

const MECHANICS = [
  { term: "Souls", trans: "currency · earned", title: "Earned wisdom", body: "Awarded for correct answers and finished trials. Spent at the Bonfire to forge new spells." },
  { term: "Ash", trans: "review · forged", title: "Mistakes remembered", body: "Each wrong answer becomes Ash — fuel for spaced repetition that returns precisely when you'd forget." },
  { term: "Bonfires", trans: "checkpoint · safe", title: "Quiet hubs", body: "Where you rest, review, redistribute Souls, and listen to the Keeper before the next pilgrimage." },
  { term: "Bosses", trans: "trial · mastery", title: "Fluency under fire", body: "A 5-minute conversation with no hints, no pause. The mark of moving on." },
  { term: "Relics", trans: "achievement · earned", title: "Real milestones", body: "Tied to measurable thresholds — 500 words, first roleplay survived, a verb tense conquered." },
  { term: "Covenants", trans: "path · chosen", title: "Learning paths", body: "Traveler, Scholar, Merchant, Diplomat, Poet. Each shapes lessons toward a different fluency." },
  { term: "Estus", trans: "hint · 5 / day", title: "Limited aid", body: "Five hints per session. Recharges only after you finish a review. Use them when stuck — not when bored." },
  { term: "Hollows", trans: "lapse · gentle", title: "Forgotten skills", body: "Skills you've stopped practicing. The Keeper will offer to revive them before they fade entirely." },
];

const COVENANTS = [
  { tag: "I", name: "Free Wanderer", price: "0", unit: "for the curious",
    flavor: "Walk the first realm at your own pace. No hurry, no toll.",
    features: ["One realm of your choosing", "Daily Bonfire review", "Up to 3 quests / week", "The Keeper's basic counsel", "Codex of opening lore"] },
  { tag: "II", name: "Ember Scholar", price: "12", unit: "per month", featured: true,
    flavor: "For the steady learner who returns. Most who finish a kingdom carry this flame.",
    features: ["All realms unlocked", "Unlimited adaptive quests", "Daily AI roleplay encounters", "Boss trials with feedback", "Full Codex & lore access", "Pronunciation analysis"] },
  { tag: "III", name: "Lord of Tongues", price: "29", unit: "per month",
    flavor: "Hold dominion over many tongues. For the ones who never quite stop.",
    features: ["Up to 6 languages at once", "Personal Keeper memory bank", "Live tutor encounters · 4 / mo", "Cultural deep-dive lore drops", "Custom covenant paths", "Early access to new realms"] },
];

const QUEST_LANGS = ["Spanish", "Japanese", "French", "Portuguese", "German", "Mandarin"];
const QUEST_SKILLS = ["Vocabulary", "Listening", "Grammar", "Speaking", "Reading"];
const QUEST_DIFF = ["Hollow", "Tempered", "Forged", "Unyielding"];
const QUEST_SCENES = ["Market", "Tavern", "Library", "Crossroads", "Court", "Voyage"];
const QUEST_TONES = ["Solemn", "Wry", "Tender", "Cruel"];
const QUEST_TIMES = ["5 min", "15 min", "30 min"];

/* ============ NAV ============ */
function Nav() {
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <a className="brand" href="#top">
          <span className="brand-mark"><Icon.Flame/></span>
          <span>Wanderer's Tongue</span>
        </a>
        <div className="nav-links">
          <a href="#how">The Path</a>
          <a href="#keeper">The Keeper</a>
          <a href="#dashboard">Dashboard</a>
          <a href="#quest">Forge a Quest</a>
          <a href="#lesson">Sample Trial</a>
          <a href="#covenants">Covenants</a>
        </div>
        <a className="btn btn-sm btn-primary" href="#covenants">Begin</a>
      </div>
    </nav>
  );
}

/* ============ HERO ============ */
function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-bg"><HeroScenery/></div>
      <div className="fog-layer" aria-hidden="true"/>
      <Embers count={22}/>
      <div className="hero-grid">
        <div className="hero-left">
          <div className="eyebrow">An AI language-learning RPG</div>
          <h1>Learn a language<br/>like surviving a <em>cursed kingdom.</em></h1>
          <p className="hero-sub">
            Every lesson is a quest. Every mistake becomes Ash for review.
            Every skill unlocks a path deeper into a tongue you do not yet speak.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#covenants">
              <Icon.Flame style={{width:14,height:14}}/> Begin the Pilgrimage
            </a>
            <a className="btn btn-ghost" href="#lesson">
              <Icon.Sword style={{width:14,height:14}}/> Try a Trial
            </a>
          </div>
          <div className="hero-values">
            <div className="hero-value"><span className="hero-value-dot"/>Adaptive AI quests</div>
            <div className="hero-value"><span className="hero-value-dot"/>Conversation boss trials</div>
            <div className="hero-value"><span className="hero-value-dot"/>Mistake-powered review</div>
          </div>
        </div>

        <div className="quest-preview">
          <div className="qp-eyebrow">
            <span className="live-dot">Active Quest</span>
            <span className="qp-tag">A2 · Day 23</span>
          </div>
          <div className="qp-title">The Market of Hollow Tongues</div>
          <div className="qp-meta">Spanish · Tempered · 14 min</div>
          <div className="qp-row">
            <div className="qp-row-label">Objective</div>
            <div className="qp-row-val">Bargain in Spanish without <b>breaking character</b>.</div>
          </div>
          <div className="qp-row">
            <div className="qp-row-label">Boss</div>
            <div className="qp-row-val">Doña Inés, the salt merchant — five-minute haggle, no hints.</div>
          </div>
          <div className="qp-row">
            <div className="qp-row-label">Reward</div>
            <div className="qp-row-val"><b>Merchant's Relic</b> — Souls earned from haggled exchanges grow by 12 in the hundred.</div>
          </div>
          <div className="qp-foot">
            <span className="mono">Estus · 3 / 5</span>
            <a href="#lesson" className="btn btn-sm btn-primary">Enter the Trial</a>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ============ HOW IT WORKS ============ */
function HowItWorks() {
  return (
    <section className="section" id="how">
      <div className="container">
        <div className="center" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:18}}>
          <div className="eyebrow">The Path</div>
          <h2 className="section-title">Five rites, one tongue</h2>
          <p className="section-sub">A pilgrim's loop you'll repeat until the language is yours. Each step is short. Each leaves a mark.</p>
        </div>
        <div className="pillars">
          {PILLARS.map((p, i) => {
            const I = Icon[p.icon];
            return (
              <div className="pillar" key={i}>
                <I className="pillar-icon"/>
                <div className="pillar-num">{p.num}</div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============ KEEPER ============ */
function KeeperSection() {
  const [tab, setTab] = useState(0);
  const [shown, setShown] = useState("");
  const current = KEEPER_LINES[tab];
  const text = current.msg;
  useEffect(() => {
    setShown("");
    let i = 0;
    const id = setInterval(() => {
      i += 2;
      if (i >= text.length) { setShown(text); clearInterval(id); }
      else setShown(text.slice(0, i));
    }, 16);
    return () => clearInterval(id);
  }, [tab]);

  return (
    <section className="section" id="keeper" style={{background:"linear-gradient(180deg, transparent, rgba(0,0,0,0.3), transparent)"}}>
      <div className="container">
        <div className="section-divider"/>
        <div style={{marginTop:80,display:"flex",flexDirection:"column",alignItems:"center",gap:18}} className="center">
          <div className="eyebrow">The Agentic System</div>
          <h2 className="section-title">An AI mentor who remembers<br/>every faltered word</h2>
          <p className="section-sub">She is called the Keeper. She studies your sessions, names your weaknesses, and shapes the next path so you cannot avoid them — but always, gently.</p>
        </div>

        <div className="keeper-grid">
          <ul className="keeper-list">
            <li><b>Diagnoses your weaknesses</b> after each session — by tense, by domain, by phoneme.</li>
            <li><b>Builds a learner model</b> across vocabulary, listening, speaking, grammar, recall speed, and conversation survival.</li>
            <li><b>Schedules the next best action</b> — what to drill, when, and for how long.</li>
            <li><b>Adjusts difficulty mid-session</b> if you stumble — or pushes harder if you've grown bored.</li>
            <li><b>Generates roleplay encounters</b> with AI personas tuned to your level and interests.</li>
            <li><b>Maintains spaced repetition</b> across vocabulary, grammar, listening, and speaking.</li>
            <li><b>Remembers prior sessions</b> — your Ash, your relics, the phrases you almost had.</li>
          </ul>

          <div className="keeper-panel">
            <div className="keeper-head">
              <div className="keeper-sigil"><Icon.Sigil/></div>
              <div>
                <div className="keeper-name">The Keeper</div>
                <div className="keeper-role">Mentor · always watching</div>
              </div>
            </div>
            <div className="keeper-tabs-row">
              {KEEPER_LINES.map((l, i) => (
                <button key={i} className={`keeper-action ${tab===i?"active":""}`} onClick={()=>setTab(i)}>
                  {l.tab}
                </button>
              ))}
            </div>
            <div className="keeper-message" style={{minHeight:"5em"}}>
              {shown}{shown.length < text.length && <span className="keeper-typing"/>}
            </div>
            <div style={{marginTop:22,paddingTop:18,borderTop:"1px solid var(--line)"}}>
              {current.blocks.map((b, i) => (
                <div className="keeper-block" key={i}>
                  <div className="keeper-block-label">{b[0]}</div>
                  <div className="keeper-block-val">{b[1]}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ MECHANICS ============ */
function Mechanics() {
  return (
    <section className="section" id="mechanics">
      <div className="container">
        <div className="center" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:18}}>
          <div className="eyebrow">Game Mechanics</div>
          <h2 className="section-title">The kingdom's grammar of progress</h2>
          <p className="section-sub">Eight systems, each one tied to something real you're learning. None of them are streaks.</p>
        </div>
        <div className="glossary">
          {MECHANICS.map((m, i) => (
            <div className="gloss" key={i}>
              <div className="gloss-term">{m.term}</div>
              <div className="gloss-trans">{m.trans}</div>
              <h4>{m.title}</h4>
              <p>{m.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ DASHBOARD ============ */
const DASH_TABS = ["Overview", "Quests", "Arsenal", "Codex", "Bonfire"];
function Dashboard() {
  const [tab, setTab] = useState(0);
  return (
    <section className="section" id="dashboard">
      <div className="container">
        <div className="center" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:18}}>
          <div className="eyebrow">Wanderer's Dashboard</div>
          <h2 className="section-title">Your kingdom, at a glance</h2>
          <p className="section-sub">An interface for those who would rather see their progress than be congratulated about it.</p>
        </div>

        <div className="dashboard-frame">
          <div className="dash-tabs">
            {DASH_TABS.map((t, i) => (
              <button key={t} className={`dash-tab ${tab===i?"active":""}`} onClick={()=>setTab(i)}>
                {t}
              </button>
            ))}
          </div>
          <div className="dash-body">
            {tab === 0 && <DashOverview/>}
            {tab === 1 && <DashQuests/>}
            {tab === 2 && <DashArsenal/>}
            {tab === 3 && <DashCodex/>}
            {tab === 4 && <DashBonfire/>}
          </div>
        </div>
      </div>
    </section>
  );
}

function DashOverview() {
  const heatRows = [
    ["Past tense", [3,4,2,3,4,2,1]],
    ["Numbers >100",[2,3,4,4,3,2,1]],
    ["ser vs estar",[1,2,2,3,2,1,1]],
    ["Pronunciation",[2,2,1,2,2,1,1]],
    ["Listening",  [1,1,2,1,1,0,1]],
  ];
  return (
    <div className="dash-grid">
      <div className="card col-4">
        <div className="card-head"><span className="card-label">Fluency Ring</span><span className="card-tag gold">Tempered</span></div>
        <div className="fluency-ring">
          <svg viewBox="0 0 100 100">
            <circle className="fluency-ring-bg" cx="50" cy="50" r="44"/>
            <circle className="fluency-ring-fill" cx="50" cy="50" r="44"
              strokeDasharray={`${0.49 * 2 * Math.PI * 44} ${2 * Math.PI * 44}`}/>
          </svg>
          <div className="fluency-ring-inner">
            <div className="fluency-ring-num">49</div>
            <div className="fluency-ring-label">Castile · A2</div>
            <div className="fluency-ring-rank">Tempered</div>
          </div>
        </div>
        <div className="card-foot"><span>+4 this week</span><span>Boss readiness · <b>61%</b></span></div>
      </div>

      <div className="card col-5">
        <div className="card-head"><span className="card-label">Six Axes</span><span className="card-tag">live</span></div>
        {[
          ["Vocabulary retention", 62],["Listening accuracy", 48],["Speaking confidence", 31],
          ["Grammar control", 44],["Recall speed", 39],["Conversation survival", 52],
        ].map(([k, v]) => (
          <div className="bar-row" key={k}>
            <div className="bar-label"><span>{k}</span><b>{v}</b></div>
            <div className="bar"><div className="bar-fill" style={{width:`${v}%`}}/></div>
          </div>
        ))}
      </div>

      <div className="card col-3">
        <div className="card-head"><span className="card-label">Daily Burden</span><span className="card-tag">2 / 3</span></div>
        <div className="card-title" style={{fontSize:"1.15rem"}}>Bargain at the Market</div>
        <div className="card-sub">14m. Drills your weakest pattern.</div>
        <div style={{marginTop:14}}>
          <div className="bar-row"><div className="bar-label"><span>Today</span><b>67%</b></div><div className="bar"><div className="bar-fill" style={{width:"67%"}}/></div></div>
        </div>
        <div className="card-foot"><span>Estus · <b>3/5</b></span><a className="btn btn-sm btn-ghost" href="#lesson">Enter</a></div>
      </div>

      <div className="card col-7">
        <div className="card-head">
          <span className="card-label">Weakness Heatmap · last 7 days</span>
          <span className="card-tag blood">5 patterns tracked</span>
        </div>
        <div className="heatmap" style={{marginTop:14}}>
          <div/>
          {["M","T","W","T","F","S","S"].map((d,i)=> <div key={i} style={{textAlign:"center",color:"var(--bone-faint)",padding:"4px 0"}}>{d}</div>)}
          {heatRows.map(([label, vals]) => (
            <React.Fragment key={label}>
              <div className="heatmap-row-label">{label}</div>
              {vals.map((v, i) => <div key={i} className={`heatmap-cell heatmap-h${v}`} title={`${label} · ${v} misses`}/>)}
            </React.Fragment>
          ))}
        </div>
        <div className="heatmap-legend">
          <span>fewer</span>
          <span className="heatmap-legend-cell heatmap-h0"/>
          <span className="heatmap-legend-cell heatmap-h1"/>
          <span className="heatmap-legend-cell heatmap-h2"/>
          <span className="heatmap-legend-cell heatmap-h3"/>
          <span className="heatmap-legend-cell heatmap-h4"/>
          <span>more misses</span>
        </div>
      </div>

      <div className="card col-5">
        <div className="card-head"><span className="card-label">The Keeper recommends</span><span className="card-tag">3 actions</span></div>
        <div className="rec-list">
          <div className="rec-item">Review <b>preterite verbs</b> before attempting the next boss — accuracy below threshold.</div>
          <div className="rec-item">Your listening speed drops <b>38%</b> when prices and numbers appear together. Tomorrow's quest will drill this in scene.</div>
          <div className="rec-item">Three phrases have returned as <b>Ash</b> — they will appear at the next Bonfire.</div>
        </div>
      </div>

      <div className="card col-4">
        <div className="card-head"><span className="card-label">Boss Readiness</span><span className="card-tag">Trial 03</span></div>
        <div className="card-title">The Innkeeper</div>
        <div className="card-sub">A 5-minute roleplay. No hints. No pause.</div>
        <div style={{marginTop:14}}>
          <div className="bar-row"><div className="bar-label"><span>Readiness</span><b>61%</b></div><div className="bar"><div className="bar-fill" style={{width:"61%"}}/></div></div>
        </div>
        <div className="card-foot"><span>Recommended in <b>3 days</b></span></div>
      </div>

      <div className="card col-4">
        <div className="card-head"><span className="card-label">Arsenal</span><span className="card-tag gold">Forged</span></div>
        <div className="stat"><div className="stat-num">812</div><div className="stat-unit">words held</div></div>
        <div className="card-sub" style={{marginTop:6, fontSize:"0.92rem"}}>+34 this week · 12 close to mastery, 8 in Ash.</div>
      </div>

      <div className="card col-4">
        <div className="card-head"><span className="card-label">Spells Forged</span></div>
        <div className="chips" style={{marginTop:8}}>
          <span className="chip ember">Present</span>
          <span className="chip ember">Preterite</span>
          <span className="chip ember">Imperfect</span>
          <span className="chip">Subjunctive</span>
          <span className="chip">Conditional</span>
          <span className="chip">Future</span>
        </div>
        <div className="card-sub" style={{marginTop:14, fontSize:"0.92rem"}}>3 of 6 grammar spells fully forged.</div>
      </div>
    </div>
  );
}

function DashQuests() {
  const quests = [
    { name: "The Market of Hollow Tongues", scene: "Market · Spanish", diff: "Tempered", time: "14m", state: "active" },
    { name: "The Atrium of Forgotten Verbs", scene: "Library · Spanish", diff: "Forged", time: "22m", state: "next" },
    { name: "The Innkeeper's Trial", scene: "Tavern · Spanish", diff: "Unyielding", time: "5m", state: "boss" },
    { name: "The Salt Caravan", scene: "Voyage · Spanish", diff: "Tempered", time: "18m", state: "locked" },
  ];
  return (
    <div className="dash-grid">
      {quests.map((q, i) => (
        <div className={`card col-6`} key={i} style={q.state==="locked"?{opacity:0.5}:{}}>
          <div className="card-head">
            <span className="card-label">{q.scene}</span>
            <span className={`card-tag ${q.state==="boss"?"blood":q.state==="active"?"":"gold"}`}>
              {q.state==="active"?"Active":q.state==="boss"?"Boss Trial":q.state==="locked"?"Locked":"Next"}
            </span>
          </div>
          <div className="card-title">{q.name}</div>
          <div className="card-sub">Difficulty: {q.diff}.</div>
          <div className="card-foot">
            <span>~ <b>{q.time}</b></span>
            <span>{q.state==="active" ? <a className="btn btn-sm btn-primary" href="#lesson">Enter</a> : <span>—</span>}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function DashArsenal() {
  const words = [
    ["regatear","to haggle","Ash"],["el mercado","market","Forged"],["la moneda","coin","Forged"],
    ["barato/a","cheap","Tempered"],["caro/a","expensive","Tempered"],["¿cuánto cuesta?","how much?","Forged"],
    ["la ganga","bargain","Hollow"],["rebajar","to lower (price)","Tempered"],["el comerciante","merchant","Tempered"],
    ["la plata","silver / money","Tempered"],["la deuda","debt","Hollow"],["fiado","on credit","Hollow"],
  ];
  return (
    <div className="dash-grid">
      <div className="card col-12">
        <div className="card-head">
          <span className="card-label">Vocabulary Arsenal · Castile</span>
          <span className="card-tag gold">812 held · 34 this week</span>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:1,background:"var(--line)",border:"1px solid var(--line)",marginTop:14}}>
          {words.map(([w,t,s], i) => (
            <div key={i} style={{background:"var(--bg-2)",padding:"14px 16px"}}>
              <div style={{fontFamily:"var(--display)",fontSize:"1.05rem",color:"var(--bone)"}}>{w}</div>
              <div style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"0.92rem"}}>{t}</div>
              <div style={{marginTop:6,fontFamily:"var(--mono)",fontSize:"0.62rem",letterSpacing:"0.2em",textTransform:"uppercase",color: s==="Ash"?"var(--blood-bright)":s==="Hollow"?"var(--bone-faint)":s==="Forged"?"var(--gold)":"var(--ember)"}}>{s}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DashCodex() {
  const entries = [
    { title: "On the Salt Roads", sub: "How haggling shaped Castilian markets, and why prices are still negotiable in old quarters.", state: "Read" },
    { title: "Ser, Estar, and the Soul", sub: "The two verbs for 'to be' and what each one says about a Spanish-speaker's view of permanence.", state: "New" },
    { title: "The Wanderer's Greeting", sub: "Why ¿qué tal? carries more warmth than its translation suggests.", state: "Read" },
    { title: "Numbers After a Hundred", sub: "A pattern, not a list. Once seen, never forgotten.", state: "Locked" },
  ];
  return (
    <div className="dash-grid">
      {entries.map((e, i) => (
        <div className="card col-6" key={i} style={e.state==="Locked"?{opacity:0.55}:{}}>
          <div className="card-head">
            <span className="card-label">Lore Codex</span>
            <span className={`card-tag ${e.state==="New"?"":"gold"}`}>{e.state}</span>
          </div>
          <div className="card-title">{e.title}</div>
          <div className="card-sub">{e.sub}</div>
        </div>
      ))}
    </div>
  );
}

function DashBonfire() {
  return (
    <div className="dash-grid">
      <div className="card col-7">
        <div className="card-head">
          <span className="card-label">Review Bonfire</span>
          <span className="card-tag">34 in Ash</span>
        </div>
        <div className="card-title">Rest, and recover what was lost</div>
        <div className="card-sub">A spaced-repetition loop forged from your last seven mistakes. ~ 6 minutes.</div>
        <div style={{marginTop:18,display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8}}>
          {["regatear","fiado","la ganga","ser/estar","por/para","la deuda"].map(w => (
            <div key={w} style={{padding:"10px 12px",border:"1px solid var(--line)",background:"var(--bg-3)",fontFamily:"var(--serif)",fontSize:"0.95rem",color:"var(--bone-dim)"}}>{w}</div>
          ))}
        </div>
        <div className="card-foot">
          <span>Last rest · <b>2h ago</b></span>
          <a className="btn btn-sm btn-primary" href="#lesson">Rest at the Bonfire</a>
        </div>
      </div>
      <div className="card col-5">
        <div className="card-head"><span className="card-label">Conversation Arena</span><span className="card-tag">3 personas</span></div>
        <div className="card-title">Choose your sparring partner</div>
        <div style={{marginTop:14,display:"flex",flexDirection:"column",gap:8}}>
          {[
            ["The Innkeeper","Wary, terse, bargains hard"],
            ["The Scribe","Patient, formal, will correct you"],
            ["The Pilgrim","Talkative, slow, regional accent"],
          ].map(([n,d],i) => (
            <div key={i} style={{padding:"12px 14px",border:"1px solid var(--line)",background:"var(--bg-3)"}}>
              <div style={{fontFamily:"var(--display)",fontSize:"0.95rem",letterSpacing:"0.06em",color:"var(--bone)"}}>{n}</div>
              <div style={{fontFamily:"var(--serif)",fontStyle:"italic",fontSize:"0.88rem",color:"var(--bone-dim)"}}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

window.Nav = Nav;
window.Hero = Hero;
window.HowItWorks = HowItWorks;
window.KeeperSection = KeeperSection;
window.Mechanics = Mechanics;
window.Dashboard = Dashboard;
window.PILLARS = PILLARS; window.MECHANICS = MECHANICS; window.COVENANTS = COVENANTS;
window.QUEST_LANGS = QUEST_LANGS; window.QUEST_SKILLS = QUEST_SKILLS;
window.QUEST_DIFF = QUEST_DIFF; window.QUEST_SCENES = QUEST_SCENES;
window.QUEST_TONES = QUEST_TONES; window.QUEST_TIMES = QUEST_TIMES;
