// Ember Post — dialogue. One job: every spoken line, memory-aware variants included.
export function say(state, speaker, line) {
  state.speaker = speaker;
  state.line = line;
  state.log.push(`${speaker}: ${line}`);
}

export const LINES = {
  greetCold: 'TOMAS: "Post for the valley. It does not open for strangers — and I do not talk to cold rooms."',
  greetWarm: 'TOMAS: "You offered tea before you asked for the box. My mother ran a relay too. Ask, then."',
  teaFirst: 'MARA: "Sit by the furnace. Tea first, box second."  TOMAS: "...Nobody has said that to me in three winters."',
  teaGiven: 'TOMAS: "Warm hands, warm tongue. The box wears a wax seal — my captain melts it shut with a story, not a key."',
  doubted: 'TOMAS: "Doubt me, then. The box stays shut, and the valley waits. Your choice, clerk."',
  boxLocked: 'MARA: "Locked tight. The brass key turns, but the seal holds — a letter opener, gently, along the wax."',
  boxOpen: 'MARA: "Inside: one dispatch note, blank as snowfall. And a label: NORTH PASS — unless the ink disagrees."',
  inkHint: 'TOMAS: "Captain writes the true road in lemon ink. Heat shows it. Cold hides it. That is the whole trick."',
  furnaceCold: 'MARA: "The furnace is banked low. It needs coal and a draught before it will show any secret."',
  furnaceLit: 'MARA: "Coal catches. The iron hums. Hold the note near the heat — gently, now."',
  inkRevealed: 'NOTE (in lemon ink): "Pass shut at midnight. Send by RIVER ROAD. — C."  TOMAS: "So the label lied. Good catch."',
  routeWrong: 'TOMAS: "Not that hole. The pass is shut — the note says river. I remember what you were told."',
  routeRightRiver: 'TOMAS: "River Road. The pigeons will carry it before dawn. You listened. That is the whole job."',
  endingWarm: 'ENDING — RIVER ROAD BY DAWN: tea shared, ink read, road chosen true. Tomas leaves his scarf; the storm keeps the pass, not the post.',
  endingCold: 'ENDING — THE PASS AT MIDNIGHT: the road was right, but the welcome was cold. The letter arrives; the story does not.',
  kettle: 'MARA: "Kettle on. Snow-melt water, pine tea. It will be ready the moment someone is kind enough to pour."',
  window: 'MARA: "Snow sideways, pass invisible. Nothing crosses tonight except a pigeon — and a good decision."',
  ledger: 'LEDGER: "Winter, year three: Courier T. arrived frozen. Clerk shared tea. Letter arrived by dawn. — noted, twice."',
  map: 'MAP: red thread over the North Pass, crossed out in pencil; a fresh blue thread follows the river. The map agrees with the ink.',
  lantern: 'MARA: "Lantern lit. The archive stops being a cave and starts being a memory."',
  pigeonIdle: 'MARA: "Three holes: North Pass, River Road, Coast. The note must go in the right one — choose only when you know."',
  archiveDoor: 'MARA: "The archive keeps old ledgers and the route map. Answers live there, if the hall will not give them."',
  returnDoor: 'MARA: "Back to the hall. Tomas is still waiting, and the storm is still deciding."',
};
