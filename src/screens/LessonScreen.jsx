import { useState, useRef } from 'react';
import { motion, AnimatePresence, Icon, Embers, BossPortrait } from '../atmospherics.jsx';

const LESSON_STEPS = [
  { kind: "Encounter I",  name: "Match the Tongue",         type: "match" },
  { kind: "Encounter II", name: "The Listener's Trial",     type: "listen" },
  { kind: "Encounter III",name: "Speak with the Merchant",  type: "speak" },
  { kind: "Mini-Boss",    name: "Negotiate the Price",      type: "boss" },
  { kind: "Reward",       name: "Claim Your Relic",         type: "relic" },
];

export function LessonScreen({ onExit, onComplete, motionScale = 1, difficulty = "Tempered" }) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState([]);
  const [estus, setEstus] = useState(3);
  const [died, setDied] = useState(false);

  const advance = () => {
    setDone(d => [...new Set([...d, step])]);
    if (step < LESSON_STEPS.length - 1) setStep(step + 1);
  };
  const die = () => setDied(true);
  const restart = () => { setDied(false); setEstus(3); };

  return (
    <div className="lesson-page">
      <Embers count={Math.round(14 * motionScale)} intensity={0.5}/>

      <div className="lesson-head">
        <div className="lesson-head-info">
          <button className="btn btn-ghost btn-sm" onClick={onExit}>← Map</button>
          <div>
            <div style={{fontFamily:"var(--mono)",fontSize:"0.62rem",letterSpacing:"0.22em",textTransform:"uppercase",color:"var(--ember)",marginBottom:2}}>Quest in progress</div>
            <h2>The Market of Hollow Tongues</h2>
          </div>
          <div className="lesson-progress">
            {LESSON_STEPS.map((_, i) => (
              <span key={i} className={`pip ${done.includes(i)?"done":(i===step?"active":"")}`}/>
            ))}
          </div>
        </div>
        <div style={{display:"flex",gap:14,alignItems:"center"}}>
          <span className="estus">
            <Icon.Flame style={{width:12,height:12}}/>
            <span style={{display:"inline-flex",gap:3,marginLeft:4}}>
              {Array.from({length:5}).map((_,i)=>(
                <span key={i} style={{width:5,height:9,background:i>=estus?"transparent":"var(--ember)",boxShadow:i>=estus?"none":"0 0 4px var(--ember)",border:i>=estus?"1px solid var(--ember-deep)":"none"}}/>
              ))}
            </span>
            <span>{estus}/5</span>
          </span>
          <span style={{fontFamily:"var(--mono)",fontSize:"0.62rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--bone-faint)"}}>{difficulty}</span>
        </div>
      </div>

      <div className="lesson-stage" style={{position:"relative"}}>
        <AnimatePresence>
          {died && (
            <motion.div
              key="died"
              className="you-died"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <motion.div
                style={{textAlign:"center"}}
                initial={{ scale: 0.6, y: -20 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.2,0.8,0.2,1] }}
              >
                <div className="you-died-text">You Faltered</div>
                <div className="you-died-sub">Three misses, and the merchant has turned her back. Rest at the bonfire — what was lost will be returned.</div>
                <div className="you-died-actions">
                  <button className="btn btn-primary btn-sm" onClick={restart}>Rise Again</button>
                  <button className="btn btn-ghost btn-sm" onClick={onExit}>Return to Map</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35 }}
            style={{display:"flex",flexDirection:"column",flex:1,minHeight:480}}
          >
            <div className="lesson-prompt">{LESSON_STEPS[step].kind}</div>
            <h3 style={{fontFamily:"var(--display)",fontSize:"1.6rem",letterSpacing:"0.04em",color:"var(--bone)",fontWeight:500,marginBottom:6}}>
              {LESSON_STEPS[step].name}
            </h3>
            {LESSON_STEPS[step].type === "match" && <MatchEnc onWin={advance} onMiss={() => setEstus(e => Math.max(0, e-1))} onDie={die}/>}
            {LESSON_STEPS[step].type === "listen" && <ListenEnc onWin={advance}/>}
            {LESSON_STEPS[step].type === "speak" && <SpeakEnc onWin={advance}/>}
            {LESSON_STEPS[step].type === "boss" && <BossEnc onWin={advance} onDie={die}/>}
            {LESSON_STEPS[step].type === "relic" && <RelicReward onClaim={onComplete}/>}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const MATCH_PAIRS = [
  { es: "regatear", pron: "rre·ga·te·ar", en: "to haggle" },
  { es: "¿cuánto cuesta?", pron: "kwan·to kwes·ta", en: "how much does it cost?" },
  { es: "demasiado caro", pron: "de·ma·sia·do ka·ro", en: "too expensive" },
  { es: "el descuento", pron: "el des·kwen·to", en: "the discount" },
];

function MatchEnc({ onWin, onMiss, onDie }) {
  const [picked, setPicked] = useState({left:null,right:null});
  const [matched, setMatched] = useState([]);
  const [wrong, setWrong] = useState([]);
  const [misses, setMisses] = useState(0);
  const lefts = MATCH_PAIRS.map((p,i)=>({...p,key:`L${i}`}));
  const rights = useRef(MATCH_PAIRS.map((p,i)=>({...p,key:`R${i}`})).slice().sort(()=>Math.random()-0.5)).current;

  const pick = (side, item) => {
    if (matched.includes(item.es)) return;
    const next = { ...picked, [side]: item };
    setPicked(next);
    if (next.left && next.right) {
      if (next.left.es === next.right.es) {
        setMatched(m => [...m, next.left.es]);
        setTimeout(()=>setPicked({left:null,right:null}), 250);
      } else {
        setWrong([next.left.key, next.right.key]);
        const nm = misses + 1;
        setMisses(nm);
        onMiss && onMiss();
        if (nm >= 3) setTimeout(onDie, 600);
        setTimeout(()=>{ setWrong([]); setPicked({left:null,right:null}); }, 500);
      }
    }
  };

  const allDone = matched.length === MATCH_PAIRS.length;
  const status = allDone ? "All matched. You may pass." : misses >= 2 ? "One more miss and the merchant turns her back." : "The Keeper is watching.";

  return (
    <>
      <p className="lesson-instruction">Connect each Castilian phrase to its meaning. Three misses ends the run.</p>
      <div className="match-grid">
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {lefts.map(p => (
            <motion.button
              key={p.key}
              className={`match-item ${picked.left?.key===p.key?"selected":""} ${matched.includes(p.es)?"matched":""} ${wrong.includes(p.key)?"wrong":""}`}
              onClick={()=>pick("left",p)}
              whileHover={{ x: 2 }}
              animate={wrong.includes(p.key) ? { x: [0,-6,6,-4,4,0] } : {}}
              transition={{ duration: 0.4 }}
            >
              <div>{p.es}</div>
              <div className="gloss-pron">{p.pron}</div>
            </motion.button>
          ))}
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {rights.map(p => (
            <motion.button
              key={p.key}
              className={`match-item ${picked.right?.key===p.key?"selected":""} ${matched.includes(p.es)?"matched":""} ${wrong.includes(p.key)?"wrong":""}`}
              onClick={()=>pick("right",p)}
              whileHover={{ x: 2 }}
              animate={wrong.includes(p.key) ? { x: [0,-6,6,-4,4,0] } : {}}
              transition={{ duration: 0.4 }}
            >
              <div>{p.en}</div>
            </motion.button>
          ))}
        </div>
      </div>
      <div className="lesson-foot">
        <div className={`lesson-status ${allDone?"success":misses>=2?"fail":""}`}>{status}</div>
        <div style={{display:"flex",gap:10,alignItems:"center"}}>
          <span style={{fontFamily:"var(--mono)",fontSize:"0.66rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--bone-faint)"}}>Misses {misses} / 3</span>
          <button className="btn btn-sm btn-primary" disabled={!allDone} onClick={onWin}>Continue</button>
        </div>
      </div>
    </>
  );
}

function ListenEnc({ onWin }) {
  const [pick, setPick] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [playing, setPlaying] = useState(false);

  const choices = [
    { id:"a", text:"I would like to buy three loaves of bread." },
    { id:"b", text:"How much does this loaf of bread cost?", correct:true },
    { id:"c", text:"The bread here is too expensive for me." },
    { id:"d", text:"Do you have any bread left for sale?" },
  ];
  const phrase = "¿Cuánto cuesta este pan?";
  const status = !revealed ? "Listen, then choose what was said." : pick === "b" ? "True. The merchant nods." : "Wrong. The merchant turns away.";

  return (
    <>
      <p className="lesson-instruction">A merchant calls out from her stall. What did she say?</p>

      <div style={{padding:32,border:"1px solid var(--line-strong)",background:"radial-gradient(ellipse at center, rgba(217,115,52,0.08), transparent 70%), var(--bg-3)",marginBottom:18,textAlign:"center"}}>
        <motion.button
          onClick={()=>{setPlaying(true);setTimeout(()=>setPlaying(false),1800);}}
          style={{width:64,height:64,borderRadius:"50%",border:"1px solid var(--ember)",background:"radial-gradient(circle, rgba(217,115,52,0.3), transparent 70%)",display:"grid",placeItems:"center",margin:"0 auto",cursor:"pointer"}}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={playing ? { boxShadow: ["0 0 0 0 rgba(217,115,52,0.5)","0 0 0 30px rgba(217,115,52,0)"] } : {}}
          transition={playing ? { duration: 1.2, repeat: 1 } : {}}
        >
          <Icon.Play style={{width:22,height:22,color:"var(--ember)",marginLeft:3}}/>
        </motion.button>
        <div style={{fontFamily:"var(--mono)",fontSize:"0.66rem",letterSpacing:"0.22em",textTransform:"uppercase",color:"var(--bone-faint)",marginTop:14}}>{playing ? "Speaking…" : "Tap to hear"}</div>
        {revealed && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} style={{fontFamily:"var(--display)",fontSize:"1.4rem",color:"var(--bone)",letterSpacing:"0.04em",marginTop:14}}>
            {phrase}
          </motion.div>
        )}
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {choices.map(c => (
          <motion.button
            key={c.id}
            className={`match-item ${pick===c.id?"selected":""} ${revealed && c.correct?"matched":""} ${revealed && pick===c.id && !c.correct?"wrong":""}`}
            whileHover={{ x: 2 }}
            onClick={()=>{ if(!revealed) setPick(c.id); }}
          >
            <div>{c.text}</div>
          </motion.button>
        ))}
      </div>
      <div className="lesson-foot">
        <div className={`lesson-status ${revealed && pick==="b"?"success":revealed?"fail":""}`}>{status}</div>
        <div style={{display:"flex",gap:8}}>
          {!revealed && <button className="btn btn-sm btn-ghost" onClick={()=>{ if(pick) setRevealed(true); }} disabled={!pick}>Answer</button>}
          {revealed && (pick==="b"
            ? <button className="btn btn-sm btn-primary" onClick={onWin}>Continue</button>
            : <button className="btn btn-sm btn-ghost" onClick={()=>{setRevealed(false);setPick(null);}}>Try again</button>)}
        </div>
      </div>
    </>
  );
}

function SpeakEnc({ onWin }) {
  const [recording, setRecording] = useState(false);
  const [done, setDone] = useState(false);
  const [pron, setPron] = useState(null);
  const start = () => {
    setRecording(true);
    setTimeout(() => { setRecording(false); setDone(true); setPron({ overall: 78, weak:["rolled R","stress on cuesta"] }); }, 2000);
  };
  return (
    <>
      <p className="lesson-instruction">The merchant offers her opening. Reply in Spanish. Speak it aloud.</p>
      <div style={{padding:24,border:"1px solid var(--line)",background:"rgba(0,0,0,0.2)",marginBottom:14}}>
        <div className="mono" style={{marginBottom:6}}>The merchant offers</div>
        <div style={{fontFamily:"var(--display)",fontSize:"1.3rem",color:"var(--bone)",letterSpacing:"0.04em"}}>Buenos días, viajero. ¿Qué buscas hoy?</div>
        <div style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"0.95rem",marginTop:6}}>Good day, traveler. What are you looking for today?</div>
      </div>
      <div style={{padding:"22px 24px",border:"1px solid var(--ember-deep)",background:"rgba(217,115,52,0.05)"}}>
        <div className="mono" style={{color:"var(--ember)",marginBottom:6}}>Speak — your turn</div>
        <div style={{fontFamily:"var(--display)",fontSize:"1.2rem",color:"var(--bone)",letterSpacing:"0.04em",marginBottom:14}}>"Busco un buen pan, ¿cuánto cuesta?"</div>
        <div style={{display:"flex",alignItems:"center",gap:18}}>
          <motion.button
            onClick={start}
            disabled={recording||done}
            style={{width:64,height:64,borderRadius:"50%",border:"1px solid var(--ember)",background:recording?"radial-gradient(circle, rgba(217,115,52,0.45), transparent 70%)":"radial-gradient(circle, rgba(217,115,52,0.2), transparent 70%)",display:"grid",placeItems:"center",cursor:done?"default":"pointer",color:"var(--ember)"}}
            whileHover={done?{}:{ scale: 1.04 }}
            whileTap={done?{}:{ scale: 0.95 }}
            animate={recording ? { boxShadow:["0 0 0 0 rgba(217,115,52,0.5)","0 0 0 30px rgba(217,115,52,0)"] } : {}}
            transition={recording ? { duration: 1, repeat: Infinity } : {}}
          >
            <Icon.Mic style={{width:24,height:24}}/>
          </motion.button>
          <span style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)"}}>
            {recording ? "Listening…" : done ? "Recorded. The Keeper measures your tongue." : "Tap to speak."}
          </span>
        </div>
        <AnimatePresence>
          {pron && (
            <motion.div key="pron" initial={{opacity:0,height:0}} animate={{opacity:1,height:"auto"}} style={{marginTop:18,paddingTop:14,borderTop:"1px solid var(--line)",overflow:"hidden"}}>
              <div className="bar-row">
                <div className="bar-label"><span>Pronunciation</span><b>{pron.overall} / 100</b></div>
                <div className="bar"><motion.div className="bar-fill" initial={{width:0}} animate={{width:`${pron.overall}%`}} transition={{duration:1}}/></div>
              </div>
              <div style={{marginTop:14,fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"0.95rem"}}>
                The Keeper marks two scars: <b style={{color:"var(--ember)",fontStyle:"normal",fontFamily:"var(--display)"}}>{pron.weak[0]}</b> and <b style={{color:"var(--ember)",fontStyle:"normal",fontFamily:"var(--display)"}}>{pron.weak[1]}</b>. Both will return at the bonfire.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="lesson-foot">
        <div className="lesson-status">{done ? "Encounter survived." : "Speak the line aloud, or tap the orb to mock-record."}</div>
        <button className="btn btn-sm btn-primary" disabled={!done} onClick={onWin}>Continue</button>
      </div>
    </>
  );
}

function BossEnc({ onWin, onDie }) {
  const [hp, setHp] = useState(100);
  const [turn, setTurn] = useState(0);
  const [picked, setPicked] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [shake, setShake] = useState(false);

  const turns = [
    {
      line: "Eso te costará treinta monedas de plata.",
      gloss: "That will cost you thirty silver coins.",
      options: [
        { es:"Es demasiado. Te doy quince.", en:"Too much. I'll give you fifteen.", weight:35, ok:true, note:"A confident counter." },
        { es:"Sí, gracias. Aquí tienes.", en:"Yes, thank you. Here you go.", weight:0, ok:false, note:"Surrender. The merchant smiles." },
        { es:"¿Cuánto vale el pan?", en:"How much is the bread?", weight:5, ok:false, note:"Off-topic. Wastes a turn." },
      ],
    },
    {
      line: "Quince es un insulto, viajero. Veintidós, y ni una moneda menos.",
      gloss: "Fifteen is an insult, traveler. Twenty-two, not a coin less.",
      options: [
        { es:"Dieciocho, y nos damos la mano.", en:"Eighteen, and we shake on it.", weight:40, ok:true, note:"Solid middle ground." },
        { es:"Veintidós está bien.", en:"Twenty-two is fine.", weight:0, ok:false, note:"Surrender." },
        { es:"No tengo tanto dinero.", en:"I don't have that much money.", weight:10, ok:false, note:"Weak — invites pity, not respect." },
      ],
    },
    {
      line: "Dieciocho… está bien. Trato hecho, viajero.",
      gloss: "Eighteen… all right. We have a deal, traveler.",
      options: [
        { es:"Trato hecho. Gracias por la rebaja.", en:"Deal. Thank you for the discount.", weight:25, ok:true, note:"Closes warmly." },
        { es:"Bien.", en:"Fine.", weight:5, ok:false, note:"Curt. The merchant frowns." },
      ],
    },
  ];

  const current = turns[turn];

  const choose = (opt) => {
    if (picked) return;
    setPicked(opt);
    setFeedback(opt.note);
    if (opt.ok) setShake(true);
    setTimeout(() => {
      const newHp = Math.max(0, hp - opt.weight);
      setHp(newHp);
      setShake(false);
      if (turn === turns.length - 1) {
        setTimeout(() => { newHp <= 30 ? onWin() : onDie(); }, 800);
      } else {
        setTimeout(() => { setTurn(t => t + 1); setPicked(null); setFeedback(null); }, 900);
      }
    }, 600);
  };

  return (
    <>
      <p className="lesson-instruction">Lower her resolve below 30 to win the bargain. No hints. No pause.</p>
      <motion.div className="boss-stage" animate={shake ? { x: [0,-4,4,-3,3,0] } : {}} transition={{ duration: 0.4 }}>
        <div className="boss-portrait"><BossPortrait/></div>
        <div>
          <div className="boss-name">Doña Inés, the Salt Merchant</div>
          <div className="boss-role">Mini-Boss · Bargaining</div>
          <div className="boss-hp-bar"><motion.div className="boss-hp-fill" animate={{width:`${hp}%`}} transition={{duration:0.6,ease:"easeOut"}}/></div>
          <div style={{fontFamily:"var(--mono)",fontSize:"0.62rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--bone-faint)",marginBottom:14}}>
            Resolve · {hp} / 100
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={turn} className="boss-dialogue"
              initial={{opacity:0,x:-8}} animate={{opacity:1,x:0}} exit={{opacity:0}} transition={{duration:0.35}}
            >
              "{current.line}"
              <div style={{marginTop:6,fontFamily:"var(--serif)",fontStyle:"normal",fontSize:"0.88rem",color:"var(--bone-faint)"}}>{current.gloss}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {current.options.map((o,i) => (
          <motion.button key={i}
            className={`match-item ${picked===o?"selected":""} ${picked===o&&o.ok?"matched":""} ${picked===o&&!o.ok?"wrong":""}`}
            onClick={()=>choose(o)} disabled={!!picked}
            whileHover={{ x: 2 }}
          >
            <div>{o.es}</div>
            <div className="gloss-pron">{o.en}</div>
          </motion.button>
        ))}
      </div>

      <div className="lesson-foot">
        <div className={`lesson-status ${feedback?(picked?.ok?"success":"fail"):""}`}>
          {feedback || `Turn ${turn+1} of ${turns.length}.`}
        </div>
        <span style={{fontFamily:"var(--mono)",fontSize:"0.66rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--bone-faint)"}}>No hints</span>
      </div>
    </>
  );
}

function RelicReward({ onClaim }) {
  return (
    <motion.div initial={{opacity:0,scale:0.92}} animate={{opacity:1,scale:1}} transition={{duration:0.7,ease:"backOut"}}
      style={{display:"grid",placeItems:"center",height:"100%",minHeight:400,padding:"40px 0"}}
    >
      <div className="relic-card">
        <motion.div className="relic-icon"
          initial={{rotate:-180,scale:0}} animate={{rotate:0,scale:1}} transition={{duration:0.8,delay:0.2,ease:"backOut"}}
        >
          <Icon.Sigil/>
        </motion.div>
        <div className="relic-eyebrow">Relic Earned</div>
        <div className="relic-name">Merchant's Coin-Purse</div>
        <div className="relic-flavor">Worn smooth from a thousand bargains. Souls earned from haggled exchanges grow by twelve in the hundred.</div>
        <div className="relic-rewards">
          <div className="reward"><b>+340</b><br/>Souls</div>
          <div className="reward"><b>+45</b><br/>Vocabulary</div>
          <div className="reward"><b>+1</b><br/>Codex</div>
        </div>
        <div style={{marginTop:24,display:"flex",gap:10,justifyContent:"center"}}>
          <button className="btn btn-primary btn-sm" onClick={onClaim}>Return to Hearth</button>
        </div>
      </div>
    </motion.div>
  );
}
