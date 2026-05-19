import { useState, useEffect } from 'react';
import { motion, Icon, Embers, HeroBonfireScene } from '../atmospherics.jsx';
import { HERO_RANKS, KEEPER_GREETING } from '../data.jsx';

export function HearthScreen({ realm, rank, onGoQuest, onGoMap, onGoKeeper, motionScale = 1, agentVerbosity = "Mentor" }) {
  const [fullLine] = useState(() => {
    const base = KEEPER_GREETING[rank.name] || KEEPER_GREETING.Tempered;
    if (agentVerbosity === "Terse") return "Welcome back. Pick up where you fell.";
    if (agentVerbosity === "Lorekeeper") return base + " The kingdom remembers what you forgot. Listen at the bonfire — I'll tell you what the road has learned about you while you slept.";
    return base;
  });

  const [typed, setTyped] = useState("");
  useEffect(() => {
    setTyped("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(fullLine.slice(0, i));
      if (i >= fullLine.length) clearInterval(id);
    }, 22);
    return () => clearInterval(id);
  }, [fullLine]);

  const [streak] = useState(() => {
    const days = [];
    for (let i = 13; i >= 0; i--) {
      days.push({ day: i, lit: i <= 12 && Math.random() > (i > 8 ? 0.3 : 0.15) });
    }
    days[0].lit = false;
    return days;
  });

  return (
    <div className="hearth">
      <div className="hearth-scene">
        <Embers count={Math.round(34 * motionScale)} intensity={1}/>

        <div className="hearth-scene-inner">
          <motion.div
            className="hearth-greeting"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.2,0.8,0.2,1] }}
          >
            <div className="eyebrow">Hearth · {realm.name}</div>
            <h1>The fire still answers, <em>wanderer</em>.</h1>
            <p>You left mid-bargain in the Market of Hollow Tongues. Doña Inés has her thirty silver, but her resolve has waned three ticks since you were last at the bonfire.</p>
            <div className="hearth-actions">
              <motion.button
                className="btn btn-primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onGoQuest}
              >
                <Icon.Flame style={{width:14,height:14}}/> Resume the Quest
              </motion.button>
              <motion.button className="btn btn-ghost" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={onGoMap}>
                <Icon.Map style={{width:14,height:14}}/> View the Kingdom
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            className="hearth-bonfire"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.3 }}
          >
            <div className="bonfire-stage">
              <HeroBonfireScene rank={rank.id} realm={realm.id}/>
            </div>
          </motion.div>
        </div>
      </div>

      <aside className="hearth-side">
        <motion.div
          className="keeper-greet"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.2,0.8,0.2,1] }}
        >
          <div className="keeper-greet-head">
            <span className="keeper-sigil"><Icon.Eye/></span>
            <div>
              <h4>Fire Keeper</h4>
              <div className="mono">She watches</div>
            </div>
          </div>
          <p>"{typed}<span className="keeper-typing"/>"</p>
          <div style={{display:"flex",gap:8,marginTop:18}}>
            <button className="btn btn-sm btn-ghost" onClick={onGoKeeper}>
              <Icon.Chat style={{width:12,height:12}}/> Speak to her
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="kside-block" style={{paddingBottom:18}}>
            <div className="kside-label">Hero Rank</div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginTop:6}}>
              <div>
                <div className="hero-rank">{rank.name} · Tier {rank.id}</div>
                <div style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"0.92rem",marginTop:6,maxWidth:"30ch"}}>{rank.desc}</div>
              </div>
            </div>
            <div style={{marginTop:14}}>
              <RankProgress rank={rank}/>
            </div>
          </div>

          <div className="kside-block" style={{paddingBottom:18,paddingTop:18}}>
            <div className="kside-label">Bonfire Streak · 14 days</div>
            <div className="streak-grid" style={{marginTop:8}}>
              {streak.map((d,i) => (
                <div key={i} className={`streak-cell ${d.lit?"lit":""}`} title={d.lit?"Lit":"Cold"}/>
              ))}
            </div>
            <div style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"0.88rem",marginTop:10}}>
              The hearth is cold today. Light it before nightfall — there is no penalty, only the warmer return.
            </div>
          </div>

          <div className="kside-block" style={{paddingTop:18}}>
            <div className="kside-label">Today's Path</div>
            <div className="rec-list">
              <div className="rec-item" onClick={onGoQuest}>
                <b>Finish the Market.</b> You're three turns from a relic.
              </div>
              <div className="rec-item" onClick={onGoQuest}>
                <b>Six words sit in Ash.</b> Two minutes at the bonfire restores them.
              </div>
            </div>
          </div>
        </motion.div>
      </aside>
    </div>
  );
}

function RankProgress({ rank }) {
  const next = HERO_RANKS[Math.min(rank.id + 1, HERO_RANKS.length - 1)];
  const progress = rank.id === HERO_RANKS.length - 1 ? 1 : 0.62;
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",fontFamily:"var(--mono)",fontSize:"0.62rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--bone-faint)",marginBottom:6}}>
        <span>{rank.name}</span>
        <span>{next.name}</span>
      </div>
      <div className="bar"><motion.div className="bar-fill" initial={{width:0}} animate={{width:`${progress*100}%`}} transition={{duration:1.2, delay:0.4, ease:"easeOut"}}/></div>
      <div style={{fontFamily:"var(--mono)",fontSize:"0.62rem",letterSpacing:"0.16em",textTransform:"uppercase",color:"var(--bone-faint)",marginTop:6}}>
        310 / 500 vocabulary forged
      </div>
    </div>
  );
}
