import { useState, useRef } from 'react';
import { motion, AnimatePresence, LoadingScreen } from './atmospherics.jsx';
import { TopBar, Sidebar } from './shell.jsx';
import { REALMS, HERO_RANKS } from './data.jsx';
import { HearthScreen } from './screens/HearthScreen.jsx';
import { WorldMapScreen } from './screens/WorldMapScreen.jsx';
import { BonfireDashboard } from './screens/BonfireDashboard.jsx';
import { LessonScreen } from './screens/LessonScreen.jsx';
import { KeeperScreen } from './screens/KeeperScreen.jsx';
import { CodexScreen } from './screens/CodexScreen.jsx';

const TWEAKS = { verbosity: "Mentor", motion: 1, difficulty: "Tempered" };

export default function App() {
  const [realmId, setRealmId] = useState("castile");
  const realm = REALMS[realmId];
  const rank = HERO_RANKS[realmId === "yamato" ? 0 : 2];

  const [active, setActive] = useState("hearth");
  const [loadingZone, setLoadingZone] = useState(null);

  const navigateTo = (id, zone, sub) => {
    if (id === active) return;
    setLoadingZone({ zone: zone || zoneNameFor(id, realm), sub: sub || zoneSubFor(id) });
    setTimeout(() => setActive(id), 140);
  };

  const onSwitchRealm = (newId) => {
    const target = newId || (realmId === "castile" ? "yamato" : "castile");
    if (target === realmId) return;
    const r = REALMS[target];
    setLoadingZone({ zone: r.name, sub: r.lang + " · " + (target === "yamato" ? "the silent kingdom" : "the kingdom of salt and bargains") });
    setTimeout(() => { setRealmId(target); setActive("worldmap"); }, 140);
  };

  return (
    <div className="app" data-realm={realmId}>
      <TopBar realm={realm} souls={3420} estus={3} rank={rank} onSwitchRealm={()=>onSwitchRealm()}/>
      <Sidebar active={active} onSelect={(id)=>navigateTo(id)}/>
      <main className="stage">
        <div className="stage-inner">
          <AnimatePresence mode="wait">
            {(() => {
              const k = active + "-" + realmId;
              let inner = null;
              if (active === "hearth") inner = <HearthScreen realm={realm} rank={rank} motionScale={TWEAKS.motion} agentVerbosity={TWEAKS.verbosity} onGoQuest={()=>navigateTo("lesson","Market of Hollow Tongues","Spanish · Tempered · ~14m")} onGoMap={()=>navigateTo("worldmap")} onGoKeeper={()=>navigateTo("keeper","The Keeper","She has been waiting")}/>;
              else if (active === "worldmap") inner = <WorldMapScreen realm={realm} motionScale={TWEAKS.motion} onSwitchRealm={onSwitchRealm} onStartQuest={()=>navigateTo("lesson","Market of Hollow Tongues","Spanish · Tempered · ~14m")}/>;
              else if (active === "bonfire") inner = <BonfireDashboard realm={realm} rank={rank} onGoQuest={()=>navigateTo("lesson","Market of Hollow Tongues","Spanish · Tempered · ~14m")} onGoKeeper={()=>navigateTo("keeper","The Keeper","She has been waiting")}/>;
              else if (active === "lesson") inner = <LessonScreen motionScale={TWEAKS.motion} difficulty={TWEAKS.difficulty} onExit={()=>navigateTo("worldmap")} onComplete={()=>navigateTo("hearth","The Hearth","Return, weary one")}/>;
              else if (active === "keeper") inner = <KeeperScreen realm={realm} agentVerbosity={TWEAKS.verbosity}/>;
              else if (active === "codex") inner = <CodexScreen tab="codex"/>;
              else if (active === "arsenal") inner = <CodexScreen tab="arsenal"/>;
              else if (active === "covenant") inner = <CodexScreen tab="covenant"/>;
              return (
                <motion.div key={k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} style={{height:"100%",minHeight:"100%"}}>
                  {inner}
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {loadingZone && (
            <LoadingScreen
              key="loading"
              zone={loadingZone.zone}
              sub={loadingZone.sub}
              duration={900}
              onDone={()=>setLoadingZone(null)}
            />
          )}
        </AnimatePresence>
      </main>

      <div className="grain"/>
      <div className="vignette"/>
    </div>
  );
}

function zoneNameFor(id, realm) {
  switch (id) {
    case "hearth": return "The Hearth";
    case "worldmap": return realm ? realm.name : "The Kingdom";
    case "bonfire": return "Bonfire";
    case "lesson": return "The Market of Hollow Tongues";
    case "keeper": return "The Keeper";
    case "codex": return "The Codex";
    case "arsenal": return "Your Arsenal";
    case "covenant": return "The Covenant";
    default: return "";
  }
}
function zoneSubFor(id) {
  switch (id) {
    case "hearth": return "Sit by the fire";
    case "worldmap": return "All roads, traced";
    case "bonfire": return "What the fire sees in you";
    case "lesson": return "Spanish · Tempered · ~14m";
    case "keeper": return "She has been waiting";
    case "codex": return "Short readings, kept";
    case "arsenal": return "Every word you've met";
    case "covenant": return "Choose the road's emphasis";
    default: return "";
  }
}
