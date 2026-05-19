export const REALMS = {
  castile: {
    id: "castile", name: "Castile", lang: "Spanish", rank: "Tempered",
    progress: 49, level: "A2", days: 23,
    flag: "🜂",
  },
  yamato: {
    id: "yamato", name: "Yamato", lang: "Japanese", rank: "Hollow",
    progress: 12, level: "N5", days: 4,
    flag: "🜄",
  },
};

export const HERO_RANKS = [
  { id: 0, name: "Hollow",     desc: "Empty-eyed, barely a flicker. The road is long.", words: 0 },
  { id: 1, name: "Kindled",    desc: "First flame caught. The cloak is yours.", words: 100 },
  { id: 2, name: "Tempered",   desc: "Steel and tongue both forged. The kingdom opens.", words: 500 },
  { id: 3, name: "Forged",     desc: "Pauldrons heavy with relics. The merchants bow.", words: 1500 },
  { id: 4, name: "Unyielding", desc: "A crown of low fire. They speak your name in the markets.", words: 4000 },
  { id: 5, name: "Lord of Tongues", desc: "Many kingdoms held in one mouth.", words: 10000 },
];

// Coordinates align to the painted pin positions baked into spanishworldmap.png
// Each quest binds to a concrete Spanish learning objective (CEFR-tagged).
export const QUESTS_CASTILE = [
  { id:"q1", x: 12.5, y: 82, name:"The Hollow Hamlet",            scene:"Greetings",   diff:"Hollow",    time:"5m",  state:"completed", focus:"A1 · greetings, tú/usted, basic introductions",
    short:"You greet the woodcutter at the village gate. Choose tú or usted, give your name, ask his." },
  { id:"q2", x: 37,   y: 51, name:"The Market of Hollow Tongues", scene:"Numbers & prices", diff:"Tempered", time:"14m", state:"active",   focus:"A2 · numbers > 100, ¿cuánto cuesta?, regatear",
    short:"Bargain for bread, salt and wool without slipping into English. Three goods, all below the asking price." },
  { id:"q3", x: 58,   y: 73, name:"The Atrium of Forgotten Verbs", scene:"Past tense",  diff:"Forged",    time:"22m", state:"next",      focus:"B1 · preterite vs imperfect inside one paragraph",
    short:"Read three fragments of an old chronicle. Mark each verb's tense. The Scribe will question two." },
  { id:"q4", x: 74.5, y: 32, name:"Where Three Roads Meet",        scene:"Directions",  diff:"Tempered",  time:"18m", state:"locked",    focus:"A2 · imperative for directions, izquierda/derecha/recto",
    short:"A stranger at the crossroads asks the way to Sevilla. Give a four-step route in formal imperative." },
  { id:"qB", x: 87,   y: 14, name:"Doña Inés, Salt Merchant",      scene:"Boss · Bargaining", diff:"Unyielding", time:"5m", state:"boss", focus:"Boss · sustained haggle, polite refusal, closing the deal",
    short:"Five-minute live bargain. No hints. Lower her resolve below thirty without being rude." },
];

// Coordinates align to the painted pin positions baked into japaneseworldmap.png
// Each quest binds to a concrete Japanese learning objective (JLPT-tagged).
export const QUESTS_YAMATO = [
  { id:"y1", x: 11,   y: 82, name:"The Pilgrim's Path",            scene:"Bowing & request", diff:"Hollow", time:"5m",  state:"active",   focus:"N5 · ください, polite request, bow depth",
    short:"Bow correctly to the rice-seller. Ask for three handfuls using the polite form, refuse a fourth." },
  { id:"y2", x: 37,   y: 47, name:"The Lantern Maker's Trial",     scene:"Numbers & counters", diff:"Hollow", time:"12m", state:"next",   focus:"N5 · 一〜百, counters (個 / 本 / 枚)",
    short:"Count one hundred lanterns aloud, each with the right counter. Every miscount, one lantern goes out." },
  { id:"y3", x: 52,   y: 58, name:"The Quiet Tea House",           scene:"Polite refusal", diff:"Tempered", time:"18m", state:"locked",  focus:"N4 · keigo, indirect refusal, conditional speech",
    short:"Accept the first two cups with grace. Refuse the third without offending — no direct いいえ." },
  { id:"y4", x: 64,   y: 32, name:"The Garden of Hesitation",      scene:"Particles",   diff:"Tempered",  time:"20m", state:"locked",   focus:"N4 · は / が / を / に / で in description",
    short:"Describe six things in the garden using the right particle each time. The wind erases the wrong ones." },
  { id:"yB", x: 86,   y: 23, name:"The Wandering Ronin",           scene:"Boss · Conversation", diff:"Forged", time:"6m", state:"boss", focus:"Boss · sustain a conversation through one-word replies",
    short:"He answers in single words. Keep the talk alive six minutes by asking sharper questions each turn." },
];

export const KEEPER_LINES = {
  Diagnose: "I have watched your last seven sessions. You answer vocabulary quickly in isolation, but hesitate when prices and numbers appear together. We will mend that first.",
  Plan: "Three small quests this week. The Market for vocabulary, the Atrium for listening, then a single conversation at the gate. Small fires burn longer.",
  Adjust: "You answered the last three rounds without a hint. The road grows easy. I will lengthen it.",
  Review: "You stumbled on 'regatear' twice. I have placed it in the Ash, alongside three phrases you almost had. We revisit at first light.",
};

export const KEEPER_GREETING = {
  Hollow: "You wake. The fire is low. Do not fear the road — I have already drawn its first quarter.",
  Tempered: "You return, wanderer. The Market still owes you. Shall we begin where you faltered?",
  Forged: "Steady hand, steady tongue. You're nearly ready for the Innkeeper. Three more passes at the bonfire and we test you.",
};

export const SIX_AXES = [
  ["Vocabulary retention", 62],
  ["Listening accuracy", 48],
  ["Speaking confidence", 31],
  ["Grammar control", 44],
  ["Recall speed", 39],
  ["Conversation survival", 52],
];

export const HEAT_ROWS = [
  ["Past tense",     [3,4,2,3,4,2,1]],
  ["Numbers >100",   [2,3,4,4,3,2,1]],
  ["ser vs estar",   [1,2,2,3,2,1,1]],
  ["Pronunciation",  [2,2,1,2,2,1,1]],
  ["Listening",      [1,1,2,1,1,0,1]],
];

export const ARSENAL = [
  ["regatear","to haggle","Ash"],["el mercado","market","Forged"],["la moneda","coin","Forged"],
  ["barato/a","cheap","Tempered"],["caro/a","expensive","Tempered"],["¿cuánto cuesta?","how much?","Forged"],
  ["la ganga","bargain","Hollow"],["rebajar","to lower (price)","Tempered"],["el comerciante","merchant","Tempered"],
  ["la plata","silver / money","Tempered"],["la deuda","debt","Hollow"],["fiado","on credit","Hollow"],
  ["pagar","to pay","Forged"],["cobrar","to charge","Tempered"],["la moneda","coin","Forged"],
  ["perdonar","to forgive (a debt)","Hollow"],["el regateo","the bargaining","Tempered"],["el trato","the deal","Tempered"],
];

export const RELICS = [
  { name:"Merchant's Coin-Purse", desc:"+12% Souls from haggled exchanges.", earned:true },
  { name:"Hearth-Stone",          desc:"Estus regenerates 1 charge every two reviews.", earned:true },
  { name:"Wanderer's Compass",    desc:"Ash converts to Souls 20% faster.", earned:true },
  { name:"Scribe's Quill",        desc:"+20% reading speed in old texts.", earned:false, locked:"Defeat the Scribe" },
  { name:"Diplomat's Ring",       desc:"Unlocks the Court covenant path.", earned:false, locked:"Reach Forged" },
  { name:"Caravan-Cloak",         desc:"+15% boss readiness on long quests.", earned:false, locked:"Survive 3 Boss trials" },
];

export const CODEX_ENTRIES = [
  { num:"I",   title:"On the Salt Roads",       sub:"How haggling shaped Castilian markets, and why prices are still negotiable in old quarters.", state:"Read" },
  { num:"II",  title:"Ser, Estar, and the Soul",sub:"The two verbs for 'to be' and what each one says about a Spanish-speaker's view of permanence.", state:"New" },
  { num:"III", title:"The Wanderer's Greeting", sub:"Why ¿qué tal? carries more warmth than its translation suggests.", state:"Read" },
  { num:"IV",  title:"Numbers After a Hundred", sub:"A pattern, not a list. Once seen, never forgotten.", state:"Locked" },
  { num:"V",   title:"The Imperfect, Like Memory", sub:"A tense for what was happening when something else happened. The grammar of nostalgia.", state:"Locked" },
  { num:"VI",  title:"Por and Para",            sub:"Two prepositions, one cause-and-direction split that English never asks you to make.", state:"New" },
];

export const COVENANTS = [
  { id:"traveler", name:"Traveler",  desc:"Survive any market. The path of the curious.", active:true },
  { id:"scholar",  name:"Scholar",   desc:"Old texts and longer roads. Grammar over swagger." },
  { id:"merchant", name:"Merchant",  desc:"Numbers, prices, the music of haggling." },
  { id:"diplomat", name:"Diplomat",  desc:"Formal forms. Court without offense." },
  { id:"poet",     name:"Poet",      desc:"Idioms, rhythm, the music inside the words." },
];
