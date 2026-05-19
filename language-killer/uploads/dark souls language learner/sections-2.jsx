/* global React, Icon, BossPortrait */
const { useState, useEffect, useRef } = React;

/* ============ QUEST GENERATOR ============ */
const QUEST_TEMPLATES = {
  Market: {
    name: () => "The Market of Hollow Tongues",
    objective: (l) => `Bargain in ${l} without surrendering to English. Buy three goods below their listed price.`,
    enemies: ["A weary salt merchant who tests your numbers", "A fast-talking fruit-seller with a regional accent", "A shrine collector who only accepts polite forms"],
    rewards: ["Merchant's Relic — +12% Souls from haggled exchanges", "+45 vocabulary in trade phrasing", "Unlocks the Salt Caravan path"],
    review: ["Numbers above 100", "Polite imperative forms", "Phrases for refusal without rudeness"],
  },
  Tavern: {
    name: () => "The Innkeeper's Long Night",
    objective: (l) => `Spend an evening in ${l} at a candlelit inn. Order a meal, ask for shelter, and listen to a stranger's tale.`,
    enemies: ["A laconic innkeeper who answers in fragments", "A drunk patron who tests your listening", "A child asking riddles in dialect"],
    rewards: ["Hearth-Stone Relic — Estus regenerates faster", "+30 listening practice", "Unlocks the Crossroads encounter"],
    review: ["Past tense — yesterday's events", "Polite requests", "Numbers, time, currency"],
  },
  Library: {
    name: () => "The Atrium of Forgotten Verbs",
    objective: (l) => `Read three fragments of an old ${l} chronicle. Annotate the verbs. Survive the Scribe's questioning.`,
    enemies: ["A stern Scribe who corrects every conjugation", "A locked codex requiring three correct conjugations to open", "Marginalia in archaic forms"],
    rewards: ["Scribe's Quill — +20% reading speed", "Two grammar spells forged", "Codex entry: Salt Roads of Castile"],
    review: ["Preterite vs imperfect", "Reflexive verbs", "Subjunctive triggers"],
  },
  Crossroads: {
    name: () => "Where Three Roads Meet",
    objective: (l) => `A stranger asks the way in ${l}. Choose your direction, give it without hesitation, and survive what follows.`,
    enemies: ["A pilgrim with poor hearing — repeat without sounding rude", "A cartographer who needs precise distances", "A robber whose threat must be talked down"],
    rewards: ["Wanderer's Compass — Ash converts faster to Souls", "Conversation persona unlocked: The Pilgrim", "+50 Souls"],
    review: ["Directions and distances", "Imperative forms", "Conditional tense"],
  },
  Court: {
    name: () => "The Court of Polite Wolves",
    objective: (l) => `Address a noble in ${l} using only formal register. Make a request without offense.`,
    enemies: ["A herald who corrects familiarity", "A noble who answers only in subjunctive", "A jester who tests idioms"],
    rewards: ["Diplomat's Ring — unlocks Court covenant path", "+60 formal-register phrasing", "Codex entry: Forms of Address"],
    review: ["Usted/ustedes", "Subjunctive in polite requests", "Honorifics"],
  },
  Voyage: {
    name: () => "The Salt Caravan",
    objective: (l) => `Cross the salt flats with a caravan of ${l}-speaking traders. Carry a conversation through three days of travel.`,
    enemies: ["The wind that swallows half your words", "A caravan-master who tells a long story you must summarize", "A border guard with rapid questioning"],
    rewards: ["Caravan-Cloak Relic — boss readiness +15%", "Listening fluency forged", "Realm progression +8%"],
    review: ["Weather phrases", "Storytelling past tense", "Quick-fire questioning"],
  },
};

function QuestGenerator() {
  const { QUEST_LANGS, QUEST_SKILLS, QUEST_DIFF, QUEST_SCENES, QUEST_TONES, QUEST_TIMES } = window;
  const [lang, setLang] = useState("Spanish");
  const [skill, setSkill] = useState("Speaking");
  const [diff, setDiff] = useState("Tempered");
  const [scene, setScene] = useState("Market");
  const [tone, setTone] = useState("Wry");
  const [time, setTime] = useState("15 min");
  const [generated, setGenerated] = useState(null);
  const [generating, setGenerating] = useState(false);

  const TONE_OPENERS = {
    Solemn: "The road grows quiet here. Listen, wanderer —",
    Wry: "Pull up a stool. There is gold to be lost in this one —",
    Tender: "You have come far. Rest a moment, then —",
    Cruel: "You will fail this once before you pass it. Begin —",
  };
  const TIME_LOAD = { "5 min": 2, "15 min": 3, "30 min": 5 };

  const generate = () => {
    setGenerating(true);
    setGenerated(null);
    setTimeout(() => {
      const t = QUEST_TEMPLATES[scene];
      const load = TIME_LOAD[time];
      setGenerated({
        name: t.name(),
        opener: TONE_OPENERS[tone],
        meta: [lang, skill, diff, scene, tone, time],
        objective: t.objective(lang),
        enemies: t.enemies.slice(0, load),
        rewards: t.rewards.slice(0, Math.min(load, 3)),
        review: t.review,
      });
      setGenerating(false);
    }, 600);
  };

  useEffect(() => { generate(); /* eslint-disable-next-line */ }, [lang, skill, diff, scene, tone, time]);

  return (
    <section className="section" id="quest">
      <div className="container">
        <div className="center" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:18}}>
          <div className="eyebrow">Forge a Quest</div>
          <h2 className="section-title">Tell the Keeper your hunger.<br/>She will write your road.</h2>
          <p className="section-sub">Each combination produces a different quest — with its own objectives, encounters, rewards, and tone. Try the controls.</p>
        </div>

        <div className="generator">
          <div className="gen-form">
            <div className="field">
              <label className="field-label">Target Language</label>
              <div className="field-options">
                {QUEST_LANGS.map(l => (
                  <button key={l} className={`field-opt ${lang===l?"active":""}`} onClick={()=>setLang(l)}>{l}</button>
                ))}
              </div>
            </div>
            <div className="field">
              <label className="field-label">Skill Focus</label>
              <div className="field-options">
                {QUEST_SKILLS.map(s => (
                  <button key={s} className={`field-opt ${skill===s?"active":""}`} onClick={()=>setSkill(s)}>{s}</button>
                ))}
              </div>
            </div>
            <div className="field">
              <label className="field-label">Scenario</label>
              <div className="field-options">
                {QUEST_SCENES.map(s => (
                  <button key={s} className={`field-opt ${scene===s?"active":""}`} onClick={()=>setScene(s)}>{s}</button>
                ))}
              </div>
            </div>
            <div className="field">
              <label className="field-label">Difficulty</label>
              <div className="field-difficulty">
                {QUEST_DIFF.map(d => (
                  <button key={d} className={`field-opt ${diff===d?"active":""}`} onClick={()=>setDiff(d)}>{d}</button>
                ))}
              </div>
            </div>
            <div className="field">
              <label className="field-label">Narrative Tone</label>
              <div className="field-options">
                {QUEST_TONES.map(t => (
                  <button key={t} className={`field-opt ${tone===t?"active":""}`} onClick={()=>setTone(t)}>{t}</button>
                ))}
              </div>
            </div>
            <div className="field">
              <label className="field-label">Time</label>
              <div className="field-options">
                {QUEST_TIMES.map(t => (
                  <button key={t} className={`field-opt ${time===t?"active":""}`} onClick={()=>setTime(t)}>{t}</button>
                ))}
              </div>
            </div>
            <div style={{marginTop:32,display:"flex",gap:8}}>
              <button className="btn btn-primary" onClick={generate}>
                <Icon.Flame style={{width:14,height:14}}/> Forge Quest
              </button>
            </div>
          </div>

          <div className="gen-output">
            {generating && (
              <div className="gen-quest-empty">
                <div>
                  <div style={{fontFamily:"var(--mono)",fontSize:"0.7rem",letterSpacing:"0.22em",textTransform:"uppercase",color:"var(--ember)",marginBottom:14}}>The Keeper writes…</div>
                  <span className="keeper-typing" style={{display:"inline-block",width:6,height:18}}/>
                </div>
              </div>
            )}
            {generated && !generating && (
              <div className="scroll">
                <div className="scroll-head">
                  <div style={{fontFamily:"var(--mono)",fontSize:"0.66rem",letterSpacing:"0.22em",textTransform:"uppercase",color:"var(--bone-faint)",marginBottom:6}}>Quest Forged</div>
                  <div className="scroll-name">{generated.name}</div>
                  <div className="scroll-meta">
                    {generated.meta.map(m => <span key={m}>{m}</span>)}
                  </div>
                </div>
                <div className="scroll-block" style={{borderTop:"none",marginTop:0,paddingTop:0}}>
                  <p style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--ember)",fontSize:"0.95rem",lineHeight:1.5,paddingLeft:16,borderLeft:"1px solid var(--ember)"}}>
                    {generated.opener}
                  </p>
                </div>
                <div className="scroll-block">
                  <h5>Objective</h5>
                  <p>{generated.objective}</p>
                </div>
                <div className="scroll-block">
                  <h5>Encounters · {generated.enemies.length}</h5>
                  <ul>{generated.enemies.map((e, i) => <li key={i}>{e}</li>)}</ul>
                </div>
                <div className="scroll-block">
                  <h5>Rewards</h5>
                  <ul>{generated.rewards.map((r, i) => {
                    const m = r.match(/^([^—]+)—\s?(.+)$/);
                    return <li key={i}>{m ? <><b>{m[1].trim()}</b> — {m[2]}</> : r}</li>;
                  })}</ul>
                </div>
                <div className="scroll-block">
                  <h5>Will Review</h5>
                  <div className="chips">
                    {generated.review.map(r => <span key={r} className="chip ember">{r}</span>)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ LESSON FLOW ============ */
const LESSON_STEPS = [
  { kind: "Encounter I", name: "Match the Tongue", type: "match" },
  { kind: "Encounter II", name: "The Listener's Trial", type: "listen" },
  { kind: "Encounter III", name: "Speak with the Merchant", type: "speak" },
  { kind: "Mini-Boss", name: "Negotiate the Price", type: "boss" },
  { kind: "Reward", name: "Claim Your Relic", type: "relic" },
];

const MATCH_PAIRS = [
  { es: "regatear", pron: "rre·ga·te·ar", en: "to haggle" },
  { es: "¿cuánto cuesta?", pron: "kwan·to kwes·ta", en: "how much does it cost?" },
  { es: "demasiado caro", pron: "de·ma·sia·do ka·ro", en: "too expensive" },
  { es: "¿me da un descuento?", pron: "me da un des·kwen·to", en: "would you give me a discount?" },
];

function LessonFlow() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState([]);
  const [died, setDied] = useState(false);

  const advance = () => {
    setDone(d => [...new Set([...d, step])]);
    if (step < LESSON_STEPS.length - 1) setStep(step + 1);
  };
  const goTo = (i) => { if (done.includes(i) || i <= Math.max(...done, -1) + 1) setStep(i); };
  const restart = () => { setDied(false); };

  return (
    <section className="section" id="lesson">
      <div className="container">
        <div className="center" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:18}}>
          <div className="eyebrow">Sample Trial</div>
          <h2 className="section-title">The Market of Hollow Tongues</h2>
          <p className="section-sub">A four-encounter quest in Spanish. Try a step. Fail one if you'd like — failure is part of the road.</p>
        </div>

        <div className="lesson">
          <div className="lesson-rail">
            <div className="rail-head">
              <h4>The Market of Hollow Tongues</h4>
              <p>Spanish · Tempered · ~ 14m</p>
            </div>
            {LESSON_STEPS.map((s, i) => (
              <button
                key={i}
                className={`rail-step ${step===i?"active":""} ${done.includes(i)?"done":""}`}
                onClick={()=>goTo(i)}
              >
                <span className="step-num">{done.includes(i) ? "✓" : i+1}</span>
                <div className="step-info">
                  <div className="step-kind">{s.kind}</div>
                  <div className="step-name">{s.name}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="lesson-stage">
            {died && <DiedOverlay onContinue={restart}/>}
            <div className="lesson-stage-head">
              <div>
                <div className="stage-eyebrow">{LESSON_STEPS[step].kind}</div>
                <div className="stage-title">{LESSON_STEPS[step].name}</div>
              </div>
              <div className="stage-hp">
                <Estus left={3}/>
              </div>
            </div>

            {LESSON_STEPS[step].type === "match" && <MatchEncounter onWin={advance} onDie={()=>setDied(true)}/>}
            {LESSON_STEPS[step].type === "listen" && <ListenEncounter onWin={advance}/>}
            {LESSON_STEPS[step].type === "speak" && <SpeakEncounter onWin={advance}/>}
            {LESSON_STEPS[step].type === "boss" && <BossEncounter onWin={advance} onDie={()=>setDied(true)}/>}
            {LESSON_STEPS[step].type === "relic" && <RelicReward/>}
          </div>
        </div>
      </div>
    </section>
  );
}

function Estus({ left = 3 }) {
  return (
    <span className="estus">
      <Icon.Flame style={{width:12,height:12}}/>
      <span style={{display:"inline-flex",gap:3,marginLeft:4}}>
        {Array.from({length:5}).map((_,i)=> <span key={i} className={`pip ${i>=left?"spent":""}`}/>)}
      </span>
      <span>{left}/5</span>
    </span>
  );
}

function DiedOverlay({ onContinue }) {
  return (
    <div className="died-overlay">
      <div>
        <div className="died-text">You Faltered</div>
        <div className="died-sub">Three misses, and the merchant has turned her back. Rest at the Bonfire — what was lost will be returned.</div>
        <div className="died-actions">
          <button className="btn btn-primary" onClick={onContinue}>Rise Again</button>
        </div>
      </div>
    </div>
  );
}

function MatchEncounter({ onWin, onDie }) {
  const [picked, setPicked] = useState({ left: null, right: null });
  const [matched, setMatched] = useState([]);
  const [wrong, setWrong] = useState([]);
  const [misses, setMisses] = useState(0);
  const [status, setStatus] = useState("Match each phrase to its meaning. The Keeper is watching.");

  const lefts = MATCH_PAIRS.map((p,i) => ({...p, key: `L${i}`}));
  const rights = useRef(MATCH_PAIRS.map((p,i) => ({...p, key: `R${i}`})).slice().sort(() => Math.random()-0.5)).current;

  const onPick = (side, item) => {
    if (matched.includes(item.es)) return;
    const next = { ...picked, [side]: item };
    setPicked(next);
    if (next.left && next.right) {
      if (next.left.es === next.right.es) {
        setMatched(m => [...m, next.left.es]);
        setStatus("The phrase rings true.");
        setTimeout(()=>setPicked({left:null,right:null}), 250);
      } else {
        setWrong([next.left.key, next.right.key]);
        setStatus("Not quite. The Keeper sighs.");
        setMisses(m => {
          const n = m + 1;
          if (n >= 3) setTimeout(onDie, 600);
          return n;
        });
        setTimeout(()=>{ setWrong([]); setPicked({left:null,right:null}); }, 500);
      }
    }
  };

  useEffect(() => {
    if (matched.length === MATCH_PAIRS.length) setStatus("All matched. You may pass.");
  }, [matched]);

  const allDone = matched.length === MATCH_PAIRS.length;

  return (
    <>
      <p style={{fontFamily:"var(--serif)",color:"var(--bone-dim)",marginBottom:18,fontStyle:"italic"}}>
        Connect each Castilian phrase to its meaning. Three misses ends the run.
      </p>
      <div className="match-grid">
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {lefts.map(p => (
            <button
              key={p.key}
              className={`match-item ${picked.left?.key===p.key?"selected":""} ${matched.includes(p.es)?"matched":""} ${wrong.includes(p.key)?"wrong":""}`}
              onClick={()=>onPick("left", p)}
            >
              <div>{p.es}</div>
              <div className="gloss-pron">{p.pron}</div>
            </button>
          ))}
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {rights.map(p => (
            <button
              key={p.key}
              className={`match-item ${picked.right?.key===p.key?"selected":""} ${matched.includes(p.es)?"matched":""} ${wrong.includes(p.key)?"wrong":""}`}
              onClick={()=>onPick("right", p)}
            >
              <div>{p.en}</div>
            </button>
          ))}
        </div>
      </div>
      <div className="lesson-foot">
        <div className={`lesson-status ${allDone?"success":misses>=2?"fail":""}`}>{status}</div>
        <div style={{display:"flex",gap:10,alignItems:"center"}}>
          <span style={{fontFamily:"var(--mono)",fontSize:"0.7rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--bone-faint)"}}>
            Misses {misses} / 3
          </span>
          <button className="btn btn-sm btn-primary" disabled={!allDone} onClick={onWin} style={!allDone?{opacity:0.4,cursor:"not-allowed"}:{}}>
            Continue
          </button>
        </div>
      </div>
    </>
  );
}

function ListenEncounter({ onWin }) {
  const [playing, setPlaying] = useState(false);
  const [pick, setPick] = useState(null);
  const [revealed, setRevealed] = useState(false);

  const choices = [
    { id: "a", text: "I would like to buy three loaves of bread." },
    { id: "b", text: "How much does this loaf of bread cost?", correct: true },
    { id: "c", text: "The bread here is too expensive for me." },
    { id: "d", text: "Do you have any bread left for sale?" },
  ];

  const phrase = "¿Cuánto cuesta este pan?";
  const status = !revealed ? "Listen, then choose what was said."
    : pick === "b" ? "True. The merchant nods."
    : "Wrong. The merchant turns away.";

  return (
    <>
      <div className="listen-card">
        <div className={`play-disc ${playing?"playing":""}`} onClick={()=>{ setPlaying(true); setTimeout(()=>setPlaying(false), 1800); }}>
          <Icon.Play/>
        </div>
        <div className="listen-prompt">A merchant calls out from her stall.</div>
        {revealed && <div className="listen-phrase">{phrase}</div>}
      </div>
      <div className="choice-list">
        {choices.map(c => (
          <button
            key={c.id}
            className={`match-item ${pick===c.id?"selected":""} ${revealed && c.correct?"matched":""} ${revealed && pick===c.id && !c.correct?"wrong":""}`}
            onClick={()=>{ if(!revealed) setPick(c.id); }}
          >
            <div style={{fontSize:"1rem"}}>{c.text}</div>
          </button>
        ))}
      </div>
      <div className="lesson-foot">
        <div className={`lesson-status ${revealed && pick==="b"?"success":revealed?"fail":""}`}>{status}</div>
        <div style={{display:"flex",gap:8}}>
          {!revealed && <button className="btn btn-sm btn-ghost" onClick={()=>{ if(pick) setRevealed(true); }} disabled={!pick} style={!pick?{opacity:0.4,cursor:"not-allowed"}:{}}>Answer</button>}
          {revealed && (pick === "b"
            ? <button className="btn btn-sm btn-primary" onClick={onWin}>Continue</button>
            : <button className="btn btn-sm btn-ghost" onClick={()=>{ setRevealed(false); setPick(null); }}>Try again</button>
          )}
        </div>
      </div>
    </>
  );
}

function SpeakEncounter({ onWin }) {
  const [recording, setRecording] = useState(false);
  const [done, setDone] = useState(false);
  const [pron, setPron] = useState(null);

  const start = () => {
    setRecording(true);
    setTimeout(() => {
      setRecording(false);
      setDone(true);
      setPron({ overall: 78, weak: ["rolled R", "stress on cuesta"] });
    }, 2000);
  };

  return (
    <>
      <div style={{padding:"24px",border:"1px solid var(--line)",background:"rgba(0,0,0,0.2)",marginBottom:20}}>
        <div style={{fontFamily:"var(--mono)",fontSize:"0.66rem",letterSpacing:"0.22em",textTransform:"uppercase",color:"var(--bone-faint)",marginBottom:8}}>The Merchant offers</div>
        <div style={{fontFamily:"var(--display)",fontSize:"1.4rem",color:"var(--bone)",letterSpacing:"0.04em"}}>Buenos días, viajero. ¿Qué buscas hoy?</div>
        <div style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"0.95rem",marginTop:6}}>Good day, traveler. What are you looking for today?</div>
      </div>

      <div style={{padding:"20px 24px",border:"1px solid var(--ember-deep)",background:"rgba(217,115,52,0.05)"}}>
        <div style={{fontFamily:"var(--mono)",fontSize:"0.66rem",letterSpacing:"0.22em",textTransform:"uppercase",color:"var(--ember)",marginBottom:8}}>Speak — your turn</div>
        <div style={{fontFamily:"var(--display)",fontSize:"1.2rem",color:"var(--bone)",letterSpacing:"0.04em",marginBottom:14}}>"Busco un buen pan, ¿cuánto cuesta?"</div>
        <div className="mic-row">
          <button className={`mic-btn ${recording?"recording":""}`} onClick={start} disabled={recording||done}>
            <Icon.Mic style={{width:26,height:26}}/>
          </button>
          <span className="mic-hint">
            {recording ? "Listening…" : done ? "Recorded. The Keeper measures your tongue." : "Tap to speak. (mocked — no mic captured)"}
          </span>
        </div>
        {pron && (
          <div style={{marginTop:18,paddingTop:14,borderTop:"1px solid var(--line)"}}>
            <div className="bar-row">
              <div className="bar-label"><span>Pronunciation</span><b>{pron.overall} / 100</b></div>
              <div className="bar"><div className="bar-fill" style={{width:`${pron.overall}%`}}/></div>
            </div>
            <div style={{marginTop:14,fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"0.95rem"}}>
              The Keeper marks two scars: <b style={{color:"var(--ember)",fontStyle:"normal",fontFamily:"var(--display)"}}>{pron.weak[0]}</b> and <b style={{color:"var(--ember)",fontStyle:"normal",fontFamily:"var(--display)"}}>{pron.weak[1]}</b>. Both will return at the Bonfire.
            </div>
          </div>
        )}
      </div>
      <div className="lesson-foot">
        <div className="lesson-status">{done ? "Encounter survived." : "Speak the line aloud, or tap the orb to mock-record."}</div>
        <button className="btn btn-sm btn-primary" disabled={!done} onClick={onWin} style={!done?{opacity:0.4,cursor:"not-allowed"}:{}}>Continue</button>
      </div>
    </>
  );
}

function BossEncounter({ onWin, onDie }) {
  const [hp, setHp] = useState(100);
  const [turn, setTurn] = useState(0);
  const [picked, setPicked] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const turns = [
    {
      line: "Eso te costará treinta monedas de plata.",
      gloss: "That will cost you thirty silver coins.",
      options: [
        { es: "Es demasiado. Te doy quince.", en: "Too much. I'll give you fifteen.", weight: 35, ok: true, note: "A confident counter." },
        { es: "Sí, gracias. Aquí tienes.", en: "Yes, thank you. Here you go.", weight: 0, ok: false, note: "Surrender. The merchant smiles." },
        { es: "¿Cuánto vale el pan?", en: "How much is the bread?", weight: 5, ok: false, note: "Off-topic. Wastes a turn." },
      ],
    },
    {
      line: "Quince es un insulto, viajero. Veintidós, y ni una moneda menos.",
      gloss: "Fifteen is an insult, traveler. Twenty-two, not a coin less.",
      options: [
        { es: "Dieciocho, y nos damos la mano.", en: "Eighteen, and we shake on it.", weight: 40, ok: true, note: "Solid middle ground." },
        { es: "Veintidós está bien.", en: "Twenty-two is fine.", weight: 0, ok: false, note: "Surrender." },
        { es: "No tengo tanto dinero.", en: "I don't have that much money.", weight: 10, ok: false, note: "Weak — invites pity, not respect." },
      ],
    },
    {
      line: "Dieciocho… está bien. Trato hecho, viajero.",
      gloss: "Eighteen… all right. We have a deal, traveler.",
      options: [
        { es: "Trato hecho. Gracias por la rebaja.", en: "Deal. Thank you for the discount.", weight: 25, ok: true, note: "Closes warmly." },
        { es: "Bien.", en: "Fine.", weight: 5, ok: false, note: "Curt. The merchant frowns." },
      ],
    },
  ];

  const current = turns[turn];

  const choose = (opt) => {
    if (picked) return;
    setPicked(opt);
    setFeedback(opt.note);
    setTimeout(() => {
      const newHp = Math.max(0, hp - opt.weight);
      setHp(newHp);
      if (turn === turns.length - 1) {
        setTimeout(() => {
          if (newHp <= 30) onWin(); else onDie();
        }, 800);
      } else {
        setTimeout(() => {
          setTurn(t => t + 1);
          setPicked(null);
          setFeedback(null);
        }, 900);
      }
    }, 600);
  };

  return (
    <>
      <div className="boss-stage">
        <div className="boss-portrait"><BossPortrait/></div>
        <div className="boss-info">
          <div className="boss-name">Doña Inés, the Salt Merchant</div>
          <div className="boss-role">Mini-Boss · Bargaining</div>
          <div className="boss-hp-bar"><div className="boss-hp-fill" style={{width:`${hp}%`}}/></div>
          <div style={{fontFamily:"var(--mono)",fontSize:"0.66rem",letterSpacing:"0.16em",textTransform:"uppercase",color:"var(--bone-faint)",marginBottom:14}}>
            Resolve · {hp} / 100 · lower it to win the bargain
          </div>
          <div className="boss-dialogue">
            "{current.line}"
            <div style={{marginTop:6,fontFamily:"var(--serif)",fontStyle:"normal",fontSize:"0.88rem",color:"var(--bone-faint)"}}>{current.gloss}</div>
          </div>
        </div>
      </div>

      <div className="choice-list" style={{marginTop:8}}>
        {current.options.map((o, i) => (
          <button
            key={i}
            className={`match-item ${picked===o?"selected":""} ${picked===o && o.ok?"matched":""} ${picked===o && !o.ok?"wrong":""}`}
            onClick={()=>choose(o)}
            disabled={!!picked}
          >
            <div>{o.es}</div>
            <div className="gloss-pron">{o.en}</div>
          </button>
        ))}
      </div>

      <div className="lesson-foot">
        <div className={`lesson-status ${feedback?(picked?.ok?"success":"fail"):""}`}>
          {feedback || `Turn ${turn+1} of ${turns.length}. Lower her resolve below 30 to win.`}
        </div>
        <span style={{fontFamily:"var(--mono)",fontSize:"0.7rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--bone-faint)"}}>
          No hints · no pause
        </span>
      </div>
    </>
  );
}

function RelicReward() {
  return (
    <div style={{display:"grid",placeItems:"center",height:"100%"}}>
      <div className="relic-card" style={{maxWidth:520,width:"100%"}}>
        <div className="relic-icon"><Icon.Sigil/></div>
        <div className="relic-eyebrow">Relic Earned</div>
        <div className="relic-name">Merchant's Coin-Purse</div>
        <div className="relic-flavor">Worn smooth from a thousand bargains. Souls earned from haggled exchanges grow by twelve in the hundred.</div>
        <div className="relic-rewards">
          <div className="reward"><b>+340</b><br/>Souls</div>
          <div className="reward"><b>+45</b><br/>Vocabulary</div>
          <div className="reward"><b>+1</b><br/>Codex Entry</div>
        </div>
      </div>
    </div>
  );
}

/* ============ COVENANTS / PRICING ============ */
function Covenants() {
  const data = window.COVENANTS;
  return (
    <section className="section" id="covenants">
      <div className="container">
        <div className="center" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:18}}>
          <div className="eyebrow">Covenants</div>
          <h2 className="section-title">Choose the path you'll walk</h2>
          <p className="section-sub">Three covenants. None of them lock learning behind a streak. Cancel any time — the kingdom will be here when you return.</p>
        </div>
        <div className="covenants">
          {data.map((c, i) => (
            <div key={i} className={`covenant ${c.featured?"featured":""}`}>
              {c.featured && <div className="covenant-tag">Most chosen</div>}
              <div className="cov-eyebrow">Covenant {c.tag}</div>
              <div className="cov-name">{c.name}</div>
              <div className="cov-flavor">{c.flavor}</div>
              <div className="cov-price">
                <span style={{fontFamily:"var(--mono)",color:"var(--bone-faint)",fontSize:"0.9rem"}}>$</span>
                <span className="cov-price-num">{c.price}</span>
                <span className="cov-price-unit">/ {c.unit}</span>
              </div>
              <ul className="cov-features">
                {c.features.map((f, j) => <li key={j}>{f}</li>)}
              </ul>
              <a className={`btn ${c.featured?"btn-primary":"btn-ghost"}`} href="#top">
                {c.featured ? "Take the Ember" : c.price === "0" ? "Walk Free" : "Take the Throne"}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ FOOTER ============ */
function Footer() {
  return (
    <footer>
      <div className="foot-inner">
        <div className="foot-col">
          <div className="brand" style={{marginBottom:12}}>
            <span className="brand-mark"><Icon.Flame/></span>
            <span>Wanderer's Tongue</span>
          </div>
          <p className="foot-tagline">A language-learning RPG for the kind of mind that prefers ruins to playgrounds.</p>
        </div>
        <div className="foot-col">
          <h6>Realms</h6>
          <a>Castile (Spanish)</a>
          <a>Yamato (Japanese)</a>
          <a>Gallica (French)</a>
          <a>Lusitania (Portuguese)</a>
          <a>+ 7 more</a>
        </div>
        <div className="foot-col">
          <h6>The Codex</h6>
          <a>How it works</a>
          <a>The Keeper</a>
          <a>Boss Trials</a>
          <a>For Schools</a>
        </div>
        <div className="foot-col">
          <h6>The Hall</h6>
          <a>Sign In</a>
          <a>Press</a>
          <a>Contact</a>
          <a>Careers</a>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© Wanderer's Tongue · forged in shadow</span>
        <span>Privacy · Terms · Cookies</span>
      </div>
    </footer>
  );
}

/* ============ MOBILE STICKY CTA ============ */
function MobileCTA() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <div className="mobile-cta">
      <a className="btn btn-primary" href="#covenants">
        <Icon.Flame style={{width:14,height:14}}/> Begin the Pilgrimage
      </a>
    </div>
  );
}

/* ============ APP ROOT ============ */
function App() {
  const { Nav, Hero, HowItWorks, KeeperSection, Mechanics, Dashboard } = window;
  return (
    <div id="app">
      <Nav/>
      <Hero/>
      <HowItWorks/>
      <KeeperSection/>
      <Mechanics/>
      <Dashboard/>
      <QuestGenerator/>
      <LessonFlow/>
      <Covenants/>
      <Footer/>
      <MobileCTA/>
    </div>
  );
}

Object.assign(window, { QuestGenerator, LessonFlow, Covenants, Footer, MobileCTA, App });

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
