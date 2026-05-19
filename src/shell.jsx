import { Icon } from './atmospherics.jsx';

export function TopBar({ realm, souls, estus, rank, onSwitchRealm }) {
  return (
    <div className="topbar">
      <div className="brand">
        <span className="brand-mark"><Icon.Flame/></span>
        <span>Wanderer's Tongue</span>
      </div>
      <div className="topbar-stats">
        <button className="stat-pill realm" onClick={onSwitchRealm} title="Switch realm">
          <Icon.Map/>
          <span>{realm.name}</span>
          <b>{realm.lang}</b>
        </button>
        <span className="stat-pill souls">
          <Icon.Sigil/>
          <span>Souls</span>
          <b>{souls.toLocaleString()}</b>
        </span>
        <span className="stat-pill">
          <Icon.Flame/>
          <span>Estus</span>
          <span className="estus-pips">
            {Array.from({length:5}).map((_,i)=> <span key={i} className={`pip ${i>=estus?"spent":""}`}/>)}
          </span>
        </span>
        <span className="stat-pill" title={`Hero rank: ${rank.name}`}>
          <Icon.Crown/>
          <span>Rank</span>
          <b>{rank.name}</b>
        </span>
        <div className="user-avatar">A</div>
      </div>
    </div>
  );
}

export const NAV = [
  { id: "hearth",   label: "Hearth",   icon: "Hearth",   group: "self" },
  { id: "worldmap", label: "World Map",icon: "Map",      group: "self" },
  { id: "bonfire",  label: "Bonfire",  icon: "Flame",    group: "self", badge: "3" },
  { id: "lesson",   label: "Quest",    icon: "Sword",    group: "act",  badge: "live", badgeKind: "ember" },
  { id: "keeper",   label: "The Keeper",icon: "Chat",    group: "act" },
  { id: "codex",    label: "Codex",    icon: "Scroll",   group: "self" },
  { id: "arsenal",  label: "Arsenal",  icon: "Sigil",    group: "self" },
  { id: "covenant", label: "Covenant", icon: "Crown",    group: "self" },
];

export function Sidebar({ active, onSelect }) {
  const groups = [
    { title: "The Kingdom", items: NAV.filter(n => n.group === "self" && ["hearth","worldmap","bonfire"].includes(n.id)) },
    { title: "The Trial",   items: NAV.filter(n => n.group === "act") },
    { title: "The Hold",    items: NAV.filter(n => ["codex","arsenal","covenant"].includes(n.id)) },
  ];
  return (
    <aside className="sidebar">
      {groups.map((g, gi) => (
        <div key={gi} className="nav-section">
          <div className="nav-section-title">{g.title}</div>
          {g.items.map(item => {
            const I = Icon[item.icon];
            return (
              <button key={item.id} className={`nav-item ${active===item.id?"active":""}`} onClick={()=>onSelect(item.id)}>
                <I/>
                <span className="label">{item.label}</span>
                {item.badge && <span className={`badge ${item.badgeKind||""}`}>{item.badge}</span>}
              </button>
            );
          })}
        </div>
      ))}
    </aside>
  );
}
