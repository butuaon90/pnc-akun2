// Ember Post — input. One job: pointer + keyboard -> hotspot / inventory actions.
import { hotspotAt, STRIP_Y } from './config.js';
import { ITEMS } from './config.js';

export function canvasPos(canvas, clientX, clientY) {
  const r = canvas.getBoundingClientRect();
  return { x: (clientX - r.left) * (1280 / r.width), y: (clientY - r.top) * (720 / r.height) };
}

export function inventorySlotAt(x, y, state) {
  if (y < STRIP_Y) return null;
  const idx = Math.floor((x - 240) / 150);
  if (idx < 0 || idx >= state.inventory.length) return null;
  return state.inventory[idx];
}

export function hoverTarget(state, x, y) {
  if (y >= STRIP_Y) return inventorySlotAt(x, y, state) ? { kind: 'item', id: inventorySlotAt(x, y, state) } : null;
  const h = hotspotAt(state.room, x, y);
  return h ? { kind: 'hotspot', id: h.id, label: h.label } : null;
}

export function cursorLabel(state, target) {
  if (!target) return 'default';
  if (target.kind === 'item') return `Take ${ITEMS[target.id].name}`;
  if (state.selectedItem) return `Use ${ITEMS[state.selectedItem].name} on ${target.label}`;
  return `Look / use: ${target.label}`;
}
