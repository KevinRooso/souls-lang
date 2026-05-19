import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { motion, AnimatePresence, Icon, Embers } from '../atmospherics.jsx';
import { QUESTS_CASTILE, QUESTS_YAMATO } from '../data.jsx';

/* === Painted realm maps ===========================================
   Each realm renders a single painted PNG as the background plus five
   numbered animated checkpoints. Pixel-space checkpoint coordinates
   are normalised to % against the image's intrinsic aspect ratio, so
   the markers stay locked to the painting regardless of canvas size. */
const REALM_MAPS = {
  yamato: {
    src: "/maps/japanese/yamato-1.png",
    alt: "Yamato — the silent kingdom",
    w: 1659,
    h: 948,
    checkpoints: [
      { id: 1, x: 313,  y: 820 },
      { id: 2, x: 333,  y: 423 },
      { id: 3, x: 959,  y: 575 },
      { id: 4, x: 1344, y: 376 },
      { id: 5, x: 1232, y: 164 },
    ],
  },
  castile: {
    src: "/maps/castile/castille-1.png",
    alt: "Castile — the ember-lit realm",
    w: 1659,
    h: 948,
    checkpoints: [
      { id: 1, x: 270,  y: 831 },
      { id: 2, x: 278,  y: 303 },
      { id: 3, x: 931,  y: 514 },
      { id: 4, x: 1368, y: 368 },
      { id: 5, x: 1272, y: 99  },
    ],
  },
};

function RealmMap({ realmId, quests, selected, onSelect, motionScale = 1 }) {
  const reduced = useReducedMotion();
  const m = reduced ? 0 : motionScale;
  const cfg = REALM_MAPS[realmId] ?? REALM_MAPS.yamato;
  const checkpoints = cfg.checkpoints.map(c => ({
    ...c,
    xPct: (c.x / cfg.w) * 100,
    yPct: (c.y / cfg.h) * 100,
  }));

  return (
    <div className="realm-map-frame">
      <div
        className="realm-map-inner"
        style={{
          aspectRatio: `${cfg.w} / ${cfg.h}`,
          '--map-w': cfg.w,
          '--map-h': cfg.h,
        }}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={cfg.src}
            src={cfg.src}
            alt={cfg.alt}
            className="realm-map-bg"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{
              opacity: 1,
              scale: [1.02, 1.04, 1.02],
              x: [0, -4 * m, 0],
              y: [0, 2 * m, 0],
            }}
            exit={{ opacity: 0, scale: 1.06 }}
            transition={{
              opacity: { duration: 1.2, ease: [0.2, 0.8, 0.2, 1] },
              scale: { duration: 32, repeat: Infinity, ease: "easeInOut" },
              x: { duration: 26, repeat: Infinity, ease: "easeInOut" },
              y: { duration: 30, repeat: Infinity, ease: "easeInOut" },
            }}
          />
        </AnimatePresence>

        {checkpoints.map((cp, i) => {
          const quest = quests[i];
          const isSelected = quest && selected?.id === quest.id;
          const state = quest?.state ?? "next";
          // Edge-aware label anchors so long names never spill off-screen.
          const hAnchor = cp.xPct < 22 ? "start" : cp.xPct > 78 ? "end" : "center";
          const vAnchor = cp.yPct > 78 ? "top" : "bottom";
          return (
            <motion.button
              key={cp.id}
              type="button"
              className={`realm-checkpoint state-${state} ${isSelected ? "is-selected" : ""}`}
              style={{ left: `${cp.xPct}%`, top: `${cp.yPct}%` }}
              data-h-anchor={hAnchor}
              data-v-anchor={vAnchor}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.12, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => quest && onSelect(quest)}
              aria-label={quest ? quest.name : `Checkpoint ${cp.id}`}
            >
              <motion.span
                className="realm-checkpoint-glow"
                animate={{ opacity: [0.35, 0.7, 0.4, 0.65, 0.35], scale: [1, 1.1, 0.96, 1.08, 1] }}
                transition={{ duration: 3.2 + (i % 3) * 0.4, repeat: Infinity, ease: "easeInOut" }}
              />
              {m > 0.3 && (
                <motion.span
                  className="realm-checkpoint-ring"
                  animate={{ scale: [1, 2.1, 1], opacity: [0.7, 0, 0.7] }}
                  transition={{ duration: 2.8, delay: i * 0.32, repeat: Infinity, ease: "easeOut" }}
                />
              )}
              <span className="realm-checkpoint-core">
                <span className="realm-checkpoint-num">{cp.id}</span>
              </span>
              {quest && (
                <motion.span
                  className="realm-checkpoint-label"
                  initial={{ opacity: 0, y: -3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + i * 0.08, duration: 0.4 }}
                >
                  {quest.name}
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export function WorldMapScreen({ realm, onSwitchRealm, onStartQuest, motionScale = 1 }) {
  const quests = realm.id === "yamato" ? QUESTS_YAMATO : QUESTS_CASTILE;
  const isYamato = realm.id === "yamato";
  const [selected, setSelected] = useState(
    quests.find(q => q.state === "active") || quests[0]
  );

  return (
    <div className="worldmap" data-realm={realm.id}>
      <Embers count={Math.round(20 * motionScale)} intensity={0.7}/>

      <div className="worldmap-canvas">
        <RealmMap
          realmId={realm.id}
          quests={quests}
          selected={selected}
          onSelect={setSelected}
          motionScale={motionScale}
        />
      </div>

      <div className="worldmap-overlay">
        <div className="realm-tabs">
          <button className={`realm-tab ${!isYamato?"active":""}`} onClick={()=>{ if(isYamato) onSwitchRealm("castile"); }}>Castile · Spanish</button>
          <button className={`realm-tab ${isYamato?"active":""}`} onClick={()=>{ if(!isYamato) onSwitchRealm("yamato"); }}>Yamato · Japanese</button>
        </div>
        <div className="realm-meta">
          <span>Progress <b>{realm.progress}%</b></span>
          <span>Level <b>{realm.level}</b></span>
          <span>Days <b>{realm.days}</b></span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {selected && (
          <motion.div
            key={selected.id}
            className="quest-panel"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.35, ease: [0.2,0.8,0.2,1] }}
          >
            <button className="quest-panel-close" onClick={()=>setSelected(null)}><Icon.Cross/></button>
            <div style={{fontFamily:"var(--mono)",fontSize:"0.62rem",letterSpacing:"0.28em",textTransform:"uppercase",color:"var(--ember)",marginBottom:6}}>
              {selected.state === "boss" ? "Boss Trial" : selected.state === "locked" ? "Locked" : selected.state === "completed" ? "Completed" : "Quest"}
            </div>
            <h3>{selected.name}</h3>
            <div className="quest-panel-meta">
              <span>{realm.lang}</span>
              <span>{selected.scene}</span>
              <span>{selected.diff}</span>
              <span>~ {selected.time}</span>
            </div>
            <div className="quest-panel-block">
              <h5>Objective</h5>
              <p>{selected.short}</p>
            </div>
            {selected.state !== "locked" && selected.state !== "completed" && (
              <>
                <div className="quest-panel-block">
                  <h5>The Keeper says</h5>
                  <p style={{fontStyle:"italic",color:"var(--bone)",borderLeft:"1px solid var(--ember)",paddingLeft:12,marginTop:4}}>
                    {selected.state === "boss"
                      ? "You are not ready, but waiting will not make you so. Go."
                      : "You'll need numbers above one hundred and the polite imperative. I've placed both in your Arsenal for review at the gate."}
                  </p>
                </div>
                <div className="quest-panel-block">
                  <h5>Will Review</h5>
                  <div className="chips">
                    <span className="chip ember">Numbers &gt; 100</span>
                    <span className="chip ember">Polite imperative</span>
                    <span className="chip">Refusal forms</span>
                  </div>
                </div>
              </>
            )}
            {selected.state === "completed" && (
              <div className="quest-panel-block">
                <h5>Reward Earned</h5>
                <p><b>Merchant's Coin-Purse</b> — +12% Souls from haggled exchanges.</p>
              </div>
            )}
            <div className="quest-panel-foot">
              {selected.state === "locked" ? (
                <button className="btn btn-ghost btn-sm" disabled><Icon.Lock style={{width:12,height:12}}/> Locked</button>
              ) : selected.state === "completed" ? (
                <button className="btn btn-ghost btn-sm" onClick={onStartQuest}>Replay</button>
              ) : (
                <button className="btn btn-primary btn-sm" onClick={onStartQuest}>
                  <Icon.Flame style={{width:12,height:12}}/> {selected.state === "boss" ? "Enter Boss Trial" : "Begin"}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
