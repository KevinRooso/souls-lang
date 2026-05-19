import { motion, Icon } from '../atmospherics.jsx';
import { SIX_AXES, HEAT_ROWS } from '../data.jsx';
import React from 'react';

export function BonfireDashboard({ realm, rank, onGoQuest, onGoKeeper }) {
  const fluency = realm.progress;

  return (
    <div className="bonfire-dash">
      <motion.div
        className="bonfire-dash-head"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <div className="eyebrow">Bonfire · Tuesday, low embers</div>
          <h2>Where you are, <em>truly.</em></h2>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button className="btn btn-ghost btn-sm" onClick={onGoKeeper}><Icon.Chat style={{width:12,height:12}}/> Ask the Keeper</button>
          <button className="btn btn-primary btn-sm" onClick={onGoQuest}><Icon.Flame style={{width:12,height:12}}/> Resume Quest</button>
        </div>
      </motion.div>

      <div className="dash-grid">
        <motion.div className="card col-3"
          initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:0.5,delay:0.05}}
        >
          <div className="card-head">
            <span className="card-label">Fluency</span>
            <span className="card-tag">{realm.lang}</span>
          </div>
          <FluencyRing pct={fluency} level={realm.level} rank={rank.name}/>
          <div style={{display:"flex",justifyContent:"space-between",fontFamily:"var(--mono)",fontSize:"0.62rem",letterSpacing:"0.16em",textTransform:"uppercase",color:"var(--bone-faint)",marginTop:4}}>
            <span>Last week</span>
            <span style={{color:"var(--ember)"}}>+ 4 pts</span>
          </div>
        </motion.div>

        <motion.div className="card col-5"
          initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:0.5,delay:0.1}}
        >
          <div className="card-head">
            <span className="card-label">Six Axes</span>
            <span className="card-tag bone">Per dimension</span>
          </div>
          {SIX_AXES.map(([name,val], i) => (
            <div key={i} className="bar-row">
              <div className="bar-label"><span>{name}</span><b>{val}</b></div>
              <div className="bar"><motion.div className="bar-fill" initial={{width:0}} animate={{width:`${val}%`}} transition={{duration:1, delay:0.2+i*0.08, ease:"easeOut"}}/></div>
            </div>
          ))}
        </motion.div>

        <motion.div className="col-4" style={{display:"flex",flexDirection:"column",gap:14}}
          initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:0.5,delay:0.15}}
        >
          <div className="card">
            <div className="card-label">Souls earned · 7d</div>
            <div className="stat" style={{marginTop:8}}>
              <span className="stat-num">+1,840</span>
              <span className="stat-unit">Souls</span>
            </div>
            <div style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"0.92rem",marginTop:8}}>
              Ten times what the average wanderer earns. Most of it from the Market.
            </div>
          </div>
          <div className="card">
            <div className="card-label">Words by state</div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:10,gap:8,flexWrap:"wrap"}}>
              <WordPie label="Forged" value={186} color="var(--gold)"/>
              <WordPie label="Tempered" value={94} color="var(--ember)"/>
              <WordPie label="Hollow" value={42} color="var(--bone-faint)"/>
              <WordPie label="Ash" value={6} color="var(--blood-bright)"/>
            </div>
          </div>
        </motion.div>

        <motion.div className="card col-7"
          initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:0.5,delay:0.22}}
        >
          <div className="card-head">
            <div>
              <span className="card-label">Where the road wounds you · last 7 days</span>
              <div className="card-title" style={{marginTop:4,fontSize:"1rem"}}>Scars by topic</div>
            </div>
            <span className="card-tag blood">Heat = mistakes</span>
          </div>
          <div className="heatmap" style={{marginTop:8}}>
            <div className="heatmap-row-label"></div>
            {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d => (
              <div key={d} className="heatmap-row-label" style={{textAlign:"center"}}>{d}</div>
            ))}
            {HEAT_ROWS.map(([row, vals], i) => (
              <React.Fragment key={i}>
                <div className="heatmap-row-label">{row}</div>
                {vals.map((v, j) => (
                  <motion.div key={j} className={`heatmap-cell heatmap-h${v}`} title={`${row} · ${v} mistakes`}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.4 + (i*7 + j)*0.015, ease: "easeOut" }}
                  />
                ))}
              </React.Fragment>
            ))}
          </div>
          <div style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"0.92rem",marginTop:14}}>
            Past tense and numbers above one hundred have bled the most this week. The Keeper has folded them into your next two quests.
          </div>
        </motion.div>

        <motion.div className="card col-5" style={{borderColor:"var(--ember-deep)"}}
          initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:0.5,delay:0.28}}
        >
          <div className="card-head">
            <span className="card-label" style={{color:"var(--ember)"}}>The Keeper recommends</span>
            <span className="card-tag">Today</span>
          </div>
          <div className="rec-list">
            <div className="rec-item" onClick={onGoQuest}><b>Re-enter the Market.</b> You're three turns from a relic and the boss has weakened.</div>
            <div className="rec-item" onClick={onGoQuest}><b>Six words sit in Ash.</b> A two-minute review at the bonfire restores them — no quest needed.</div>
            <div className="rec-item" onClick={onGoKeeper}><b>Have me read with you.</b> Atrium fragments — short, lower stakes, fixes your past tense.</div>
          </div>
          <div className="divider"/>
          <div style={{display:"flex",alignItems:"center",gap:10,fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"0.92rem"}}>
            <span style={{width:32,height:32,border:"1px solid var(--gold-dim)",display:"grid",placeItems:"center",color:"var(--ember)",flex:"0 0 32px"}}><Icon.Eye style={{width:16,height:16}}/></span>
            <span>"You stumbled on <b style={{color:"var(--ember)",fontStyle:"normal"}}>regatear</b> twice this week. I've placed it in the Ash with three near-misses. We revisit at first light."</span>
          </div>
        </motion.div>

        <motion.div className="card col-7"
          initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:0.5,delay:0.34}}
        >
          <div className="card-head">
            <div>
              <span className="card-label">The contract you signed at the bonfire</span>
              <div className="card-title" style={{marginTop:4,fontSize:"1rem"}}>This week's pace</div>
            </div>
            <span className="card-tag gold">3 / 5 quests</span>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:6,marginTop:10}}>
            {["M","T","W","T","F","S","S"].map((d,i) => {
              const filled = i < 4;
              const today = i === 1;
              return (
                <motion.div key={i} style={{
                  textAlign:"center",
                  padding:"14px 0",
                  border:`1px solid ${today?"var(--ember)":"var(--line)"}`,
                  background: filled ? "rgba(217,115,52,0.08)" : "var(--bg-1)",
                  fontFamily:"var(--mono)",
                  fontSize:"0.66rem",
                  color: today ? "var(--ember)" : (filled ? "var(--bone)" : "var(--bone-faint)"),
                  letterSpacing:"0.18em",
                  textTransform:"uppercase",
                  position:"relative",
                }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 + i*0.06 }}
                >
                  {d}
                  {filled && <div style={{position:"absolute",top:4,right:4,width:6,height:6,background:"var(--ember)",boxShadow:"0 0 6px var(--ember)"}}/>}
                </motion.div>
              );
            })}
          </div>
          <div style={{fontFamily:"var(--serif)",fontStyle:"italic",color:"var(--bone-dim)",fontSize:"0.92rem",marginTop:14}}>
            Two more sessions of any length keep the contract whole. There is no streak to lose — only the warmer return.
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function FluencyRing({ pct, level, rank }) {
  const r = 64;
  const c = 2 * Math.PI * r;
  const offset = c - (pct/100) * c;
  return (
    <div className="fluency-ring">
      <svg viewBox="0 0 160 160">
        <circle className="fluency-ring-bg" cx="80" cy="80" r={r}/>
        <motion.circle className="fluency-ring-fill" cx="80" cy="80" r={r}
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
        />
      </svg>
      <div className="fluency-ring-inner">
        <div className="fluency-ring-num">{pct}</div>
        <div className="fluency-ring-label">{level} · Tempered</div>
        <div className="fluency-ring-rank">{rank}</div>
      </div>
    </div>
  );
}

function WordPie({ label, value, color }) {
  return (
    <motion.div style={{textAlign:"center",flex:"1 1 60px"}}
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.3, ease: "backOut" }}
    >
      <div style={{fontFamily:"var(--display)",fontSize:"1.4rem",color,letterSpacing:"0.04em"}}>{value}</div>
      <div style={{fontFamily:"var(--mono)",fontSize:"0.6rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--bone-faint)",marginTop:2}}>{label}</div>
    </motion.div>
  );
}
