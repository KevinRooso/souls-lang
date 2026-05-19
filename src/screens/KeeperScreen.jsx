import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, Icon } from '../atmospherics.jsx';

const KEEPER_SCRIPTS = {
  default: [
    {
      tools: [
        { name:"read_progress", args:{ realm:"castile" }, result:"Tempered, 49% fluency, 6 words in Ash, 2 quests pending." },
        { name:"read_recent_sessions", args:{ window:"7d" }, result:"7 sessions, avg 12m, 3 boss attempts (1 win, 2 retreats), 14 mistakes (8 numbers >100, 4 past tense)." },
        { name:"compare_to_cohort", args:{ peers:"Tempered" }, result:"Pace 1.4× cohort. Vocabulary +18% over peers, listening -6%." },
      ],
      reasoning: "Numbers >100 cluster on bargaining quests — the boss block is mathematical, not lexical. Listening also lags. I'll prioritize a Market re-entry with focused number drills, then a low-stakes Atrium fragment for listening recovery.",
      reply: "You stumbled on numbers above one hundred twice this week, mostly inside bargains. Six words sit in Ash — three of them prices. I'd send you back to the Market with a small drill at the gate, then a quiet hour in the Atrium for the ear. Does that suit you, or shall I draw something else?",
    },
  ],
  diagnose: [
    {
      tools: [
        { name:"read_recent_mistakes", args:{ window:"30d", topic:"all" }, result:"42 mistakes. Top three: numbers >100 (12), preterite vs imperfect (9), polite imperative (5)." },
        { name:"diagnose_pattern", args:{ mistakes:"recent" }, result:"You hesitate on numbers when they appear with currency. Your preterite/imperfect split is correct in isolation but breaks under time pressure." },
      ],
      reasoning: "The pattern says it's not knowledge — it's recall under load. The fix is exposure to numbers + currency together, repeatedly, in short bursts. Bonfire reviews are better here than full quests.",
      reply: "It's not that you don't know your numbers — it's that you forget them when coins enter the room. We will make a small ritual of it. Ten quick exchanges at the bonfire, every dawn for three days. If that does not mend it, we'll draw a different remedy.",
    },
  ],
  why: [
    {
      tools: [
        { name:"read_user_goal", args:{}, result:"Stated goal: travel in Spain in spring; secondary: read a chronicle in original Castilian." },
        { name:"map_goal_to_quests", args:{ goal:"travel" }, result:"Market, Tavern, Crossroads, Court (formal). Skip: literary registers." },
      ],
      reasoning: "User wants travel-readiness in 12 weeks. The Market and Crossroads quests are most direct; the Atrium is supplementary, useful for grammar consolidation but not blocking the goal.",
      reply: "Because you told me, when you first sat down at this fire, that you wanted to bargain in a Sevillian market by spring. The Market is the most direct road there. The Atrium is a slower, prettier road — we'll walk it after.",
    },
  ],
  break: [
    {
      tools: [
        { name:"read_session_load", args:{ window:"24h" }, result:"3 sessions, 47 minutes total, 2 boss losses." },
        { name:"check_streak", args:{}, result:"14-day streak. Today not yet lit." },
      ],
      reasoning: "Repeated boss losses + heavy load suggests fatigue, not lack of skill. Pushing harder will entrench the wrong patterns. Better to rest or take a low-stakes review.",
      reply: "You have lost twice today and the third would teach you nothing. Rest. The hearth keeps no streaks against you. If your hands are restless, light a single Ash word at the bonfire and call the day done.",
    },
  ],
};

const SUGGESTIONS = [
  { id:"diagnose", label:"What am I weak at?" },
  { id:"why",      label:"Why this quest?" },
  { id:"break",    label:"Should I push or rest?" },
];

export function KeeperScreen({ realm, agentVerbosity = "Mentor" }) {
  const [messages, setMessages] = useState([
    {
      role: "keeper",
      script: KEEPER_SCRIPTS.default[0],
      time: "Just now",
      shown: true,
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, thinking]);

  const send = (text, scriptKey = "default") => {
    if (!text.trim()) return;
    const userMsg = { role:"user", text, time:"Just now" };
    setMessages(m => [...m, userMsg]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      const script = KEEPER_SCRIPTS[scriptKey] ? KEEPER_SCRIPTS[scriptKey][0] : KEEPER_SCRIPTS.default[0];
      setThinking(false);
      let reply = script.reply;
      if (agentVerbosity === "Terse") reply = reply.split(/[.!?]/).filter(Boolean).slice(0,1).join(".") + ".";
      setMessages(m => [...m, { role:"keeper", script: { ...script, reply }, time:"Just now", shown: true }]);
    }, 1400);
  };

  const onSuggest = (s) => send(s.label, s.id);

  return (
    <div className="keeper-page">
      <div className="keeper-chat">
        <div className="keeper-chat-head">
          <span className="keeper-sigil"><Icon.Eye/></span>
          <div>
            <h3>The Fire Keeper</h3>
            <div className="mono">She watches · {realm.lang} realm</div>
          </div>
          <div style={{marginLeft:"auto",fontFamily:"var(--mono)",fontSize:"0.62rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--bone-faint)"}}>
            Voice · {agentVerbosity}
          </div>
        </div>
        <div className="keeper-chat-body" ref={bodyRef}>
          <AnimatePresence initial={false}>
            {messages.map((m, i) => (
              <motion.div
                key={i}
                className={`msg ${m.role==="user"?"msg-user":"msg-keeper"}`}
                initial={{ opacity:0, y:14 }}
                animate={{ opacity:1, y:0 }}
                transition={{ duration: 0.4 }}
              >
                {m.role === "user" ? (
                  <>
                    <div className="msg-bubble">{m.text}</div>
                    <div className="msg-meta" style={{textAlign:"right"}}>{m.time}</div>
                  </>
                ) : (
                  <KeeperMessage script={m.script} time={m.time}/>
                )}
              </motion.div>
            ))}
            {thinking && (
              <motion.div key="thinking" className="msg msg-keeper" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}}>
                <div className="msg-bubble" style={{color:"var(--bone-faint)",fontFamily:"var(--mono)",fontSize:"0.74rem",letterSpacing:"0.18em",textTransform:"uppercase"}}>
                  The Keeper consults the records<motion.span animate={{opacity:[0.3,1,0.3]}} transition={{duration:1.4,repeat:Infinity}}>...</motion.span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="keeper-input">
          <div className="keeper-input-row">
            <input
              type="text"
              placeholder="Speak to the Keeper..."
              value={input}
              onChange={(e)=>setInput(e.target.value)}
              onKeyDown={(e)=>{ if(e.key==="Enter") send(input); }}
            />
            <button className="btn btn-sm btn-ghost" onClick={()=>send(input)} disabled={!input.trim()}>
              <Icon.Send style={{width:14,height:14}}/>
            </button>
          </div>
          <div className="keeper-suggestions">
            {SUGGESTIONS.map(s => (
              <button key={s.id} className="keeper-suggestion" onClick={()=>onSuggest(s)}>{s.label}</button>
            ))}
          </div>
        </div>
      </div>

      <aside className="keeper-side">
        <div className="kside-block">
          <div className="kside-label">Keeper Voice</div>
          <div className="kside-val"><b>{agentVerbosity}</b> — open the Tweaks panel to switch.</div>
        </div>
        <div className="kside-block">
          <div className="kside-label">She has access to</div>
          <ul style={{listStyle:"none",fontFamily:"var(--serif)",fontSize:"0.92rem",color:"var(--bone-dim)",lineHeight:1.6,marginTop:4}}>
            <li>◆ Your full session history</li>
            <li>◆ Mistake patterns by topic</li>
            <li>◆ Cohort comparisons</li>
            <li>◆ Your stated goal & timeline</li>
            <li>◆ Quest catalog & prerequisites</li>
            <li>◆ Estus & rest cadence</li>
          </ul>
        </div>
        <div className="kside-block">
          <div className="kside-label">She does not</div>
          <ul style={{listStyle:"none",fontFamily:"var(--serif)",fontStyle:"italic",fontSize:"0.92rem",color:"var(--bone-dim)",lineHeight:1.6,marginTop:4}}>
            <li>· Translate for you mid-quest</li>
            <li>· Tell you the answer to a boss</li>
            <li>· Care about streaks</li>
          </ul>
        </div>
        <div className="kside-block">
          <div className="kside-label">Keeper persona</div>
          <div className="kside-val" style={{fontStyle:"italic"}}>
            "She is patient with the wandering, severe with the proud, and always — <b>always</b> — has the records open beside her."
          </div>
        </div>
      </aside>
    </div>
  );
}

function KeeperMessage({ script, time }) {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  useEffect(() => {
    setTyped("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(script.reply.slice(0, i));
      if (i >= script.reply.length) clearInterval(id);
    }, 14);
    return () => clearInterval(id);
  }, [script.reply]);
  const isComplete = typed.length === script.reply.length;
  return (
    <>
      <div className="msg-bubble">
        {typed}{!isComplete && <span className="keeper-typing"/>}
      </div>
      <div className="tool-trace">
        <button className="tool-trace-head" onClick={()=>setOpen(o=>!o)}>
          <span>{open ? "▾" : "▸"} The Keeper's reasoning · {script.tools.length} tool calls</span>
          <span style={{color:"var(--bone-faint)"}}>{open ? "Hide" : "Show"}</span>
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              key="trace"
              className="tool-trace-body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{ overflow: "hidden" }}
            >
              {script.tools.map((t, i) => (
                <div key={i} className="tool-call">
                  <div className="tool-call-name">▸ {t.name}({Object.entries(t.args).map(([k,v])=>`${k}: "${v}"`).join(", ")})</div>
                  <div className="tool-call-result">{t.result}</div>
                </div>
              ))}
              <div className="tool-call" style={{borderLeftColor:"var(--gold)"}}>
                <div className="tool-call-name" style={{color:"var(--gold)"}}>◆ Reasoning</div>
                <div className="tool-call-result" style={{fontStyle:"italic",color:"var(--bone-dim)"}}>{script.reasoning}</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="msg-meta">{time}</div>
    </>
  );
}
