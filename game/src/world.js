// Ember Post — world state. One job: the starting state and memory flags.
export function freshState(build) {
  return {
    build: build || 'd',
    room: 'hall',
    // Story memory: the NPC remembers what the player did.
    memory: { teaOffered: false, doubted: false, trusted: false, routeHint: false, ledgerRead: false },
    flags: {
      metTomas: false, boxOpen: false, noteTaken: false, furnaceLit: false,
      inkRevealed: false, kettleHot: false, routeChosen: null, ending: null,
      mapSeen: false, lanternLit: false,
    },
    inventory: ['brassKey', 'letterOpener'],
    selectedItem: null,
    speaker: 'MARA',
    line: 'The storm owns the pass tonight. Then the door bangs — a courier, half-frozen, clutching a locked box.',
    hint: 'Click a brass-tagged hotspot. Click Tomas to talk. Number keys 1-7 do the same.',
    maraX: 445,
    maraTargetX: 445,
    walking: false,
    pendingAction: null,
    time: 0,
    solvedCount: 0,
    log: [],
  };
}

export function addItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((i) => i !== id);
}

export function remember(state, key) {
  state.memory[key] = true;
}
