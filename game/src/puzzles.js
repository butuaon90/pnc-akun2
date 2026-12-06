// Ember Post — puzzles. One job: the story-gated chain tea -> box -> ink -> route.
import { LINES, say } from './dialogue.js';
import { addItem, remember } from './world.js';

export function useItemOn(state, itemId, hotspotId, sfx) {
  if (itemId === 'teaCup' && hotspotId === 'tomas') return offerTea(state, sfx);
  if (itemId === 'brassKey' && hotspotId === 'dispatchBox') return openBox(state, sfx);
  if (itemId === 'letterOpener' && hotspotId === 'dispatchBox' && state.flags.boxOpen) {
    say(state, 'MARA', LINES.boxOpen); return true;
  }
  if (itemId === 'dispatchNote' && hotspotId === 'furnace') return revealInk(state, sfx);
  if (itemId === 'dispatchNote' && hotspotId === 'pigeonholes') return chooseRoute(state, 'river', sfx);
  say(state, 'MARA', 'That does nothing here. The story wants a different pairing — try talking first.');
  return false;
}

export function offerTea(state, sfx) {
  if (state.memory.teaOffered) { say(state, 'TOMAS', LINES.teaGiven); return true; }
  remember(state, 'teaOffered');
  remember(state, 'trusted');
  state.flags.kettleHot = true;
  removeTeaCup(state);
  say(state, 'MARA', LINES.teaFirst);
  if (sfx) sfx('chime');
  return true;
}

function removeTeaCup(state) {
  state.inventory = state.inventory.filter((i) => i !== 'teaCup');
}

export function openBox(state, sfx) {
  if (!state.flags.boxOpen) {
    state.flags.boxOpen = true;
    addItem(state, 'dispatchNote');
    addItem(state, 'waxSeal');
    say(state, 'MARA', LINES.boxOpen);
    if (sfx) sfx('unlock');
    return true;
  }
  say(state, 'MARA', LINES.boxOpen);
  return true;
}

export function revealInk(state, sfx) {
  if (!state.flags.furnaceLit) { say(state, 'MARA', LINES.furnaceCold); return false; }
  if (state.flags.inkRevealed) { say(state, 'NOTE', LINES.inkRevealed); return true; }
  state.flags.inkRevealed = true;
  remember(state, 'routeHint');
  state.solvedCount += 1;
  say(state, 'NOTE', LINES.inkRevealed);
  if (sfx) sfx('chime');
  return true;
}

export function chooseRoute(state, route, sfx) {
  if (!state.flags.inkRevealed && !state.memory.routeHint) {
    say(state, 'MARA', LINES.pigeonIdle);
    return false;
  }
  if (route !== 'river') {
    say(state, 'TOMAS', LINES.routeWrong);
    return false;
  }
  state.flags.routeChosen = 'river';
  state.flags.ending = state.memory.teaOffered ? 'warm' : 'cold';
  say(state, 'TOMAS', LINES.routeRightRiver);
  state.line = state.flags.ending === 'warm' ? LINES.endingWarm : LINES.endingCold;
  state.speaker = 'ENDING';
  if (sfx) sfx('fanfare');
  return true;
}

export function activate(state, hotspotId, sfx) {
  state.selectedItem = null;
  switch (hotspotId) {
    case 'tomas': {
      state.flags.metTomas = true;
      if (state.memory.doubted && !state.memory.teaOffered) { say(state, 'TOMAS', LINES.doubted); break; }
      say(state, 'TOMAS', state.memory.teaOffered ? LINES.greetWarm : LINES.greetCold);
      break;
    }
    case 'kettle': {
      addItem(state, 'teaCup');
      state.flags.kettleHot = true;
      say(state, 'MARA', LINES.kettle);
      if (sfx) sfx('pour');
      break;
    }
    case 'dispatchBox': {
      if (!state.flags.boxOpen) { say(state, 'MARA', LINES.boxLocked); break; }
      say(state, 'MARA', LINES.boxOpen);
      break;
    }
    case 'furnace': {
      if (!state.flags.furnaceLit) {
        state.flags.furnaceLit = true;
        state.solvedCount += 1;
        say(state, 'MARA', LINES.furnaceLit);
        if (sfx) sfx('fire');
        break;
      }
      if (state.flags.noteTaken || state.inventory.includes('dispatchNote')) { revealInk(state, sfx); break; }
      say(state, 'MARA', 'The furnace hums, ready. The note only needs heat — and a reader.');
      break;
    }
    case 'pigeonholes': {
      if (state.flags.ending) { say(state, 'ENDING', state.line); break; }
      if (state.flags.inkRevealed) { chooseRoute(state, 'river', sfx); break; }
      say(state, 'MARA', LINES.pigeonIdle);
      break;
    }
    case 'window': say(state, 'MARA', LINES.window); break;
    case 'backDoor': state.room = 'archive'; say(state, 'MARA', LINES.archiveDoor); break;
    case 'returnDoor': state.room = 'hall'; say(state, 'MARA', LINES.returnDoor); break;
    case 'ledger': {
      remember(state, 'ledgerRead');
      say(state, 'LEDGER', LINES.ledger);
      break;
    }
    case 'routeMap': {
      state.flags.mapSeen = true;
      remember(state, 'routeHint');
      say(state, 'MAP', LINES.map);
      break;
    }
    case 'lantern': {
      state.flags.lanternLit = true;
      say(state, 'MARA', LINES.lantern);
      if (sfx) sfx('chime');
      break;
    }
    default: say(state, 'MARA', 'Nothing answers yet.');
  }
  return true;
}
