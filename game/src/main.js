// Ember Post — main loop. One job: wire canvas, state, clicks and animation together.
import { BUILD_DEFAULT, HOTSPOTS } from './config.js';
import { freshState } from './world.js';
import { render } from './render.js';
import { canvasPos, hoverTarget, cursorLabel, inventorySlotAt } from './input.js';
import { activate, useItemOn } from './puzzles.js';
import { ensureAudio, playCue } from './audio.js';
import { applyShot } from './shots.js';
import { say } from './dialogue.js';

const params = new URLSearchParams(location.search);
const build = params.get('build') || BUILD_DEFAULT;
const state = freshState(build);
applyShot(state, params.get('shot'));
window.__emberState = state;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let hoverId = null;
let hoverItem = null;

function sfx(name) {
  if (state.build === 'd') { ensureAudio(); playCue(name); }
}

function doAction(hotspotId) {
  if (state.build === 'd' && hotspotId !== 'backDoor' && hotspotId !== 'returnDoor') {
    // Mara walks to the hotspot first, then the action answers.
    const target = (HOTSPOTS[state.room] || []).find((h) => h.id === hotspotId);
    const dest = target ? target.x + target.w / 2 : state.maraX;
    state.maraTargetX = Math.max(180, Math.min(1080, dest));
    state.walking = true;
    state.pendingAction = hotspotId;
    state.hint = 'Mara walks over…';
    return;
  }
  finishAction(hotspotId);
}

function finishAction(hotspotId) {
  if (state.selectedItem) {
    const item = state.selectedItem;
    state.selectedItem = null;
    useItemOn(state, item, hotspotId, sfx);
  } else {
    activate(state, hotspotId, sfx);
  }
  sfx('click');
}

canvas.addEventListener('pointermove', (e) => {
  const p = canvasPos(canvas, e.clientX, e.clientY);
  const t = hoverTarget(state, p.x, p.y);
  hoverId = t && t.kind === 'hotspot' ? t.id : null;
  hoverItem = t && t.kind === 'item' ? t.id : null;
  canvas.title = cursorLabel(state, t);
  canvas.style.cursor = t ? 'pointer' : 'default';
});

canvas.addEventListener('click', (e) => {
  ensureAudio();
  const p = canvasPos(canvas, e.clientX, e.clientY);
  const item = inventorySlotAt(p.x, p.y, state);
  if (item) {
    state.selectedItem = state.selectedItem === item ? null : item;
    sfx('click');
    return;
  }
  const t = hoverTarget(state, p.x, p.y);
  if (t && t.kind === 'hotspot') doAction(t.id);
});

document.addEventListener('keydown', (e) => {
  const keys = HOTSPOTS[state.room] || [];
  if (e.key >= '1' && e.key <= '7') {
    const h = keys[Number(e.key) - 1];
    if (h) doAction(h.id);
  } else if (e.key === 't' || e.key === 'T') doAction('tomas');
  else if (e.key === 'b' || e.key === 'B') doAction(state.room === 'hall' ? 'backDoor' : 'returnDoor');
  else if (e.key === 'Escape') state.selectedItem = null;
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  state.time += dt;
  if (state.walking) {
    const dx = state.maraTargetX - state.maraX;
    const step = 420 * dt;
    if (Math.abs(dx) <= step) {
      state.maraX = state.maraTargetX;
      state.walking = false;
      const pending = state.pendingAction;
      state.pendingAction = null;
      if (pending) finishAction(pending);
    } else {
      state.maraX += Math.sign(dx) * step;
    }
  }
  render(ctx, state, hoverId);
  requestAnimationFrame(frame);
}
say(state, state.speaker, state.line);
requestAnimationFrame(frame);
