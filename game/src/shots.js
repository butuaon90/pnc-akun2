// Ember Post — staged shots. One job: URL presets that stage a scene for screenshots.
import { LINES, say } from './dialogue.js';
import { addItem, remember } from './world.js';

export function applyShot(state, shot) {
  if (!shot) return;
  if (shot === 'dialogue') {
    remember(state, 'teaOffered');
    remember(state, 'trusted');
    addItem(state, 'teaCup');
    state.flags.kettleHot = true;
    say(state, 'TOMAS', LINES.teaGiven);
    state.inventory = ['brassKey', 'letterOpener', 'teaCup'];
  } else if (shot === 'puzzle') {
    state.flags.boxOpen = true;
    state.flags.furnaceLit = true;
    state.flags.inkRevealed = true;
    remember(state, 'teaOffered');
    remember(state, 'routeHint');
    state.solvedCount = 2;
    addItem(state, 'dispatchNote');
    addItem(state, 'waxSeal');
    say(state, 'NOTE', LINES.inkRevealed);
  } else if (shot === 'finale') {
    state.flags.boxOpen = true;
    state.flags.furnaceLit = true;
    state.flags.inkRevealed = true;
    state.flags.routeChosen = 'river';
    state.flags.ending = 'warm';
    remember(state, 'teaOffered');
    remember(state, 'trusted');
    state.solvedCount = 2;
    addItem(state, 'dispatchNote');
    addItem(state, 'waxSeal');
    say(state, 'ENDING', LINES.endingWarm);
  } else if (shot === 'archive') {
    state.room = 'archive';
    state.flags.lanternLit = true;
    state.flags.mapSeen = true;
    say(state, 'MAP', LINES.map);
  }
  // Cover keeps the fresh state: storm, both characters, all hotspots, first line.
}
