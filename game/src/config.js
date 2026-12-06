// Ember Post — canvas, palette and hotspot geometry. One job: constants.
export const VIEW_W = 1280;
export const VIEW_H = 720;
export const SCENE_H = 540;
export const DIALOG_Y = 544;
export const DIALOG_H = 92;
export const STRIP_Y = 642;
export const STRIP_H = 74;

// Build flag: "c" = second room + night shift, "d" = c plus walking + audio + embers.
// Default is set from the URL (?build=c|d); the shipped default is "d".
export const BUILD_DEFAULT = 'd';

export const PALETTE = {
  wall: '#4a3226', wallDark: '#38241b', floor: '#5d4128', floorDark: '#452e1c',
  wood: '#7a5230', woodLight: '#9a6b3f', brass: '#d9a441', brassDark: '#9c6f22',
  storm: '#1c2f45', stormLight: '#33506e', snow: '#e8f2fa',
  warm: '#f5b545', warmSoft: '#e08a3c', ember: '#ff7a2a',
  ink: '#f3e9d2', paper: '#efe3c2', red: '#b3402e', teal: '#2e6b62',
};

export const ITEMS = {
  brassKey: { id: 'brassKey', name: 'Brass Key', icon: 'key' },
  letterOpener: { id: 'letterOpener', name: 'Letter Opener', icon: 'opener' },
  teaCup: { id: 'teaCup', name: 'Cup of Tea', icon: 'cup' },
  dispatchNote: { id: 'dispatchNote', name: 'Dispatch Note', icon: 'note' },
  waxSeal: { id: 'waxSeal', name: 'Wax Seal', icon: 'seal' },
};

// Hotspot rectangles per room, in scene coordinates.
export const HOTSPOTS = {
  hall: [
    { id: 'furnace', label: 'Coal Furnace', x: 62, y: 268, w: 190, h: 246 },
    { id: 'kettle', label: 'Tea Kettle', x: 246, y: 330, w: 112, h: 110 },
    { id: 'dispatchBox', label: 'Dispatch Box', x: 540, y: 372, w: 200, h: 118 },
    { id: 'tomas', label: 'Tomas the Courier', x: 828, y: 218, w: 150, h: 296 },
    { id: 'pigeonholes', label: 'Pigeonhole Wall', x: 1012, y: 118, w: 216, h: 216 },
    { id: 'window', label: 'Storm Window', x: 470, y: 84, w: 300, h: 180 },
    { id: 'backDoor', label: 'Archive Door', x: 1150, y: 356, w: 104, h: 158 },
  ],
  archive: [
    { id: 'ledger', label: 'Old Ledger', x: 150, y: 180, w: 220, h: 150 },
    { id: 'routeMap', label: 'Route Map', x: 480, y: 130, w: 320, h: 210 },
    { id: 'lantern', label: 'Storm Lantern', x: 880, y: 300, w: 130, h: 140 },
    { id: 'returnDoor', label: 'Back to Hall', x: 1080, y: 356, w: 150, h: 158 },
  ],
};

export function hotspotAt(room, x, y) {
  for (const h of HOTSPOTS[room] || []) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}
