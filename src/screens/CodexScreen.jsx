import { useState } from 'react';
import { motion, Icon } from '../atmospherics.jsx';
import { ARSENAL, RELICS, CODEX_ENTRIES, COVENANTS } from '../data.jsx';

export function CodexScreen({ tab = "codex" }) {
  const [t, setT] = useState(tab);
  return (
    <div className="codex-page">
      <div className="codex-tabs">
        {[["codex","Codex"],["arsenal","Arsenal"],["relics","Relics"],["covenant","Covenant"]].map(([k,l]) => (
          <button key={k} className={`codex-tab ${t===k?"active":""}`} onClick={()=>setT(k)}>{l}</button>
        ))}
      </div>
      {t === "codex" && <CodexEntries/>}
      {t === "arsenal" && <Arsenal/>}
      {t === "relics" && <RelicsView/>}
      {t === "covenant" && <CovenantView/>}
    </div>
  );
}

function CodexEntries() {
  return (
    <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>
      <p style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"1rem",marginBottom:18,maxWidth:"60ch"}}>
        Short readings the Keeper has shelved for you. Each one explains a piece of the language no flashcard ever will.
      </p>
      <div className="codex-entries">
        {CODEX_ENTRIES.map((e,i) => (
          <motion.div key={i} className="codex-entry" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.05}}>
            <div className="codex-entry-num">Entry {e.num}</div>
            <h5>{e.title}</h5>
            <p>{e.sub}</p>
            <div style={{marginTop:14,fontFamily:"var(--mono)",fontSize:"0.62rem",letterSpacing:"0.22em",textTransform:"uppercase",color:e.state==="Locked"?"var(--bone-faint)":e.state==="New"?"var(--ember)":"var(--gold)"}}>
              {e.state === "Locked" && "◆ Locked — earn from quest"}
              {e.state === "New" && "◆ New — unread"}
              {e.state === "Read" && "◆ Read"}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function Arsenal() {
  return (
    <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>
      <p style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"1rem",marginBottom:18,maxWidth:"60ch"}}>
        Every word you've met, sorted by state. <b style={{color:"var(--blood-bright)",fontStyle:"normal"}}>Ash</b> needs work soon. <b style={{color:"var(--gold)",fontStyle:"normal"}}>Forged</b> is yours for keeps — for now.
      </p>
      <div className="word-grid">
        {ARSENAL.map((w,i)=>(
          <motion.div key={i} className="word-cell" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:i*0.02}}>
            <div className="word">{w[0]}</div>
            <div className="word-trans">{w[1]}</div>
            <div className={`word-state state-${w[2]}`}>◆ {w[2]}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function RelicsView() {
  return (
    <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>
      <p style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"1rem",marginBottom:18,maxWidth:"60ch"}}>
        Relics dropped from boss trials. Each one bends a small rule of the world in your favor.
      </p>
      <div className="relic-grid">
        {RELICS.map((r,i)=>(
          <motion.div key={i} className={`relic-tile ${!r.earned?"locked":""}`} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.05}}>
            <div className="relic-tile-icon">{r.earned ? <Icon.Sigil/> : <Icon.Lock/>}</div>
            <h4>{r.name}</h4>
            <p>{r.desc}</p>
            {!r.earned && <div style={{marginTop:12,fontFamily:"var(--mono)",fontSize:"0.62rem",letterSpacing:"0.22em",textTransform:"uppercase",color:"var(--bone-faint)"}}>◆ {r.locked}</div>}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function CovenantView() {
  const [active, setActive] = useState("traveler");
  return (
    <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>
      <p style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"1rem",marginBottom:18,maxWidth:"60ch"}}>
        Covenants tilt the kingdom's emphasis. You can switch between them at any bonfire — they shape which quests the Keeper draws first, never lock content away.
      </p>
      <div className="covenant-row">
        {COVENANTS.map(c=>(
          <motion.div key={c.id} className={`covenant-mini ${active===c.id?"active":""}`} onClick={()=>setActive(c.id)} whileHover={{ y: -2 }}>
            <h6>{c.name}</h6>
            <p>{c.desc}</p>
            {active===c.id && <div style={{marginTop:10,fontFamily:"var(--mono)",fontSize:"0.6rem",letterSpacing:"0.22em",textTransform:"uppercase",color:"var(--ember)"}}>◆ Sworn</div>}
          </motion.div>
        ))}
      </div>

      <div style={{marginTop:32,padding:24,border:"1px solid var(--line)",background:"var(--bg-2)"}}>
        <div className="card-label" style={{marginBottom:8}}>Pricing — pay only for what you cast</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:14,marginTop:14}}>
          <div>
            <div className="hero-rank" style={{borderColor:"var(--bone-faint)",color:"var(--bone-dim)"}}>Hollow · Free</div>
            <div style={{fontFamily:"var(--display)",fontSize:"2rem",color:"var(--bone)",marginTop:6}}>$0</div>
            <div style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"0.92rem"}}>Two quests a day, basic Keeper, no boss replay.</div>
          </div>
          <div>
            <div className="hero-rank">Ember · Most chosen</div>
            <div style={{fontFamily:"var(--display)",fontSize:"2rem",color:"var(--ember)",marginTop:6}}>$11<span style={{fontSize:"0.9rem",color:"var(--bone-faint)"}}>/mo</span></div>
            <div style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"0.92rem"}}>Unlimited quests, full Keeper agent with reasoning, all realms.</div>
          </div>
          <div>
            <div className="hero-rank" style={{borderColor:"var(--gold)",color:"var(--gold)"}}>Lord of Tongues</div>
            <div style={{fontFamily:"var(--display)",fontSize:"2rem",color:"var(--gold)",marginTop:6}}>$29<span style={{fontSize:"0.9rem",color:"var(--bone-faint)"}}>/mo</span></div>
            <div style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"0.92rem"}}>Live boss audio, voice agent, custom realm requests, priority queue.</div>
          </div>
        </div>
        <div style={{marginTop:18,fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-faint)",fontSize:"0.88rem"}}>
          ◆ AI usage on Hollow & Ember is metered fairly · cancel any time · the kingdom remembers.
        </div>
      </div>
    </motion.div>
  );
}
