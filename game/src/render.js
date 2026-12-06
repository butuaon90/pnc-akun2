// Ember Post — render. One job: paint the scene, characters, dialogue and inventory.
import { VIEW_W, VIEW_H, SCENE_H, DIALOG_Y, DIALOG_H, STRIP_Y, STRIP_H, PALETTE, HOTSPOTS, ITEMS } from './config.js';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function tag(ctx, x, y, text, active) {
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(text).width + 18;
  ctx.fillStyle = active ? '#f5c65c' : 'rgba(20,12,6,0.78)';
  rr(ctx, x - w / 2, y, w, 24, 12); ctx.fill();
  ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = active ? '#241304' : '#f3e9d2';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 13);
  ctx.textAlign = 'left';
}

function person(ctx, x, baseY, h, coat, scarf, hood, bob) {
  const y = baseY + Math.sin(bob) * 2;
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(x, baseY + 4, 52, 10, 0, 0, Math.PI * 2); ctx.fill();
  // Cloak: readable silhouette.
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(x - 44, baseY);
  ctx.quadraticCurveTo(x - 50, baseY - h * 0.62, x - 18, baseY - h * 0.78);
  ctx.lineTo(x + 18, baseY - h * 0.78);
  ctx.quadraticCurveTo(x + 50, baseY - h * 0.62, x + 44, baseY);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.beginPath(); ctx.moveTo(x - 30, baseY - 8); ctx.lineTo(x - 12, baseY - h * 0.72); ctx.lineTo(x - 2, baseY - 8); ctx.closePath(); ctx.fill();
  // Head + hood.
  ctx.fillStyle = hood;
  ctx.beginPath(); ctx.arc(x, baseY - h * 0.82, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath(); ctx.arc(x + 3, baseY - h * 0.80, 17, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#22201e';
  ctx.fillRect(x + 8, baseY - h * 0.82, 4, 4);
  // Scarf.
  ctx.fillStyle = scarf;
  rr(ctx, x - 24, baseY - h * 0.72, 48, 14, 7); ctx.fill();
  ctx.fillRect(x + 12, baseY - h * 0.70, 12, 34);
  ctx.restore();
}

function drawIcon(ctx, kind, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = PALETTE.brass; ctx.fillStyle = PALETTE.brass; ctx.lineWidth = 3;
  if (kind === 'key') {
    ctx.beginPath(); ctx.arc(-8, -4, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(20, 14); ctx.moveTo(12, 8); ctx.lineTo(16, 2); ctx.moveTo(17, 12); ctx.lineTo(21, 6); ctx.stroke();
  } else if (kind === 'opener') {
    ctx.beginPath(); ctx.moveTo(-18, 14); ctx.quadraticCurveTo(0, -18, 20, -12); ctx.quadraticCurveTo(4, 2, -18, 14); ctx.fill();
  } else if (kind === 'cup') {
    ctx.fillStyle = '#f3e9d2'; rr(ctx, -12, -8, 24, 18, 4); ctx.fill();
    ctx.strokeStyle = '#f3e9d2'; ctx.beginPath(); ctx.arc(14, 0, 7, -1.2, 1.2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-4, -14); ctx.quadraticCurveTo(-8, -20, -4, -26); ctx.stroke();
  } else if (kind === 'note') {
    ctx.fillStyle = PALETTE.paper; ctx.fillRect(-13, -16, 26, 32);
    ctx.strokeStyle = '#7a6a4a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-8, -6); ctx.lineTo(8, -6); ctx.moveTo(-8, 2); ctx.lineTo(8, 2); ctx.moveTo(-8, 10); ctx.lineTo(2, 10); ctx.stroke();
  } else {
    ctx.fillStyle = PALETTE.red; ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7e2318'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function snow(ctx, t, night) {
  ctx.fillStyle = 'rgba(232,242,250,0.9)';
  for (let i = 0; i < 46; i++) {
    const sx = (i * 173 + t * (18 + (i % 5) * 6)) % VIEW_W;
    const sy = (i * 97 + t * (26 + (i % 4) * 9)) % SCENE_H;
    ctx.beginPath(); ctx.arc(sx, sy, 2 + (i % 3), 0, Math.PI * 2); ctx.fill();
  }
  if (night) { ctx.fillStyle = 'rgba(10,16,30,0.18)'; ctx.fillRect(0, 0, VIEW_W, SCENE_H); }
}

export function drawHotspotFrames(ctx, state, hoverId) {
  for (const h of HOTSPOTS[state.room]) {
    const active = hoverId === h.id;
    ctx.strokeStyle = active ? '#ffe08a' : 'rgba(245,198,92,0.55)';
    ctx.lineWidth = active ? 3 : 1.5;
    ctx.setLineDash([7, 6]);
    rr(ctx, h.x, h.y, h.w, h.h, 10); ctx.stroke();
    ctx.setLineDash([]);
    tag(ctx, h.x + h.w / 2, h.y - 30 < 4 ? h.y + h.h + 6 : h.y - 30, h.label.toUpperCase(), active);
  }
}

function drawHall(ctx, state, t) {
  const night = state.flags.furnaceLit ? 0.35 : 0;
  const g = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  g.addColorStop(0, '#3a271d'); g.addColorStop(1, PALETTE.wall);
  ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, SCENE_H);
  // Planks.
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  for (let y = 60; y < SCENE_H; y += 62) ctx.fillRect(0, y, VIEW_W, 3);
  // Window + storm.
  const wg = ctx.createLinearGradient(470, 84, 770, 264);
  wg.addColorStop(0, PALETTE.stormLight); wg.addColorStop(1, PALETTE.storm);
  ctx.fillStyle = wg; rr(ctx, 470, 84, 300, 180, 8); ctx.fill();
  ctx.strokeStyle = PALETTE.woodLight; ctx.lineWidth = 8; ctx.stroke();
  ctx.strokeStyle = 'rgba(154,107,63,0.9)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(620, 84); ctx.lineTo(620, 264); ctx.moveTo(470, 174); ctx.lineTo(770, 174); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(470, 84, 300, 180); ctx.clip(); snow(ctx, t, false); ctx.restore();
  ctx.fillStyle = '#dfeaf2'; ctx.font = 'italic 16px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('— the pass, lost in snow —', 620, 292);
  ctx.textAlign = 'left';
  // Floor.
  ctx.fillStyle = PALETTE.floor; ctx.fillRect(0, 470, VIEW_W, 70);
  ctx.fillStyle = PALETTE.floorDark;
  for (let x = 0; x < VIEW_W; x += 90) ctx.fillRect(x, 470, 3, 70);
  // Furnace.
  const fg = ctx.createRadialGradient(157, 400, 10, 157, 400, 130);
  const glow = state.flags.furnaceLit ? 1 : 0.25;
  fg.addColorStop(0, `rgba(255,122,42,${0.55 * glow})`); fg.addColorStop(1, 'rgba(255,122,42,0)');
  ctx.fillStyle = fg; ctx.fillRect(20, 250, 230, 280);
  ctx.fillStyle = '#2b2b2e'; rr(ctx, 62, 268, 190, 246, 14); ctx.fill();
  ctx.fillStyle = '#1a1a1c'; rr(ctx, 96, 360, 122, 88, 10); ctx.fill();
  if (state.flags.furnaceLit) {
    ctx.fillStyle = '#ff7a2a';
    ctx.beginPath(); ctx.moveTo(110, 440); ctx.quadraticCurveTo(130, 380 + Math.sin(t * 6) * 8, 150, 440); ctx.quadraticCurveTo(170, 390, 190, 440); ctx.quadraticCurveTo(205, 400, 214, 440); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd23e'; ctx.beginPath(); ctx.arc(157, 428, 16 + Math.sin(t * 7) * 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#4a4a4e'; ctx.fillRect(140, 240, 34, 34);
  // Kettle on side stove.
  ctx.fillStyle = '#3c3c40'; ctx.fillRect(248, 430, 110, 84);
  ctx.fillStyle = '#8f9296'; ctx.beginPath(); ctx.arc(303, 356, 34, Math.PI, 0); ctx.fill(); ctx.fillRect(269, 356, 68, 26);
  ctx.strokeStyle = '#6f7276'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(338, 356, 14, -1.2, 1.2); ctx.stroke();
  if (state.flags.kettleHot) { ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(303, 314); ctx.quadraticCurveTo(296, 296, 303, 282); ctx.stroke(); }
  // Counter + dispatch box.
  ctx.fillStyle = PALETTE.wood; ctx.fillRect(400, 452, 460, 62);
  ctx.fillStyle = PALETTE.woodLight; ctx.fillRect(400, 452, 460, 10);
  ctx.fillStyle = state.flags.boxOpen ? '#8a5a28' : '#6e4520';
  rr(ctx, 540, 372, 200, 86, 8); ctx.fill();
  ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = PALETTE.brass; ctx.fillRect(628, 404, 24, 18);
  if (state.flags.boxOpen) {
    ctx.fillStyle = PALETTE.paper; ctx.fillRect(560, 352, 70, 30);
    ctx.fillStyle = '#5a4a30'; ctx.font = '11px Georgia, serif'; ctx.fillText('NORTH PASS?', 566, 371);
    ctx.fillStyle = PALETTE.paper; ctx.fillRect(648, 350, 62, 28);
  }
  ctx.fillStyle = '#c9a86a'; ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('EMBER POST  ·  RELAY STATION', 630, 500);
  ctx.textAlign = 'left';
  // Pigeonhole wall.
  ctx.fillStyle = '#5d3d22'; ctx.fillRect(1012, 118, 216, 216);
  const holes = [['NORTH', 'PASS'], ['RIVER', 'ROAD'], ['COAST', 'LINE']];
  holes.forEach(([a, b], i) => {
    const y = 132 + i * 66;
    ctx.fillStyle = '#241407'; ctx.fillRect(1024, y, 192, 52);
    ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 2; ctx.strokeRect(1024, y, 192, 52);
    ctx.fillStyle = state.flags.routeChosen === 'river' && i === 1 ? '#ffe08a' : '#e8dcc0';
    ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(`${a} ${b}`, 1120, y + 32);
    ctx.textAlign = 'left';
  });
  if (state.flags.inkRevealed) { ctx.fillStyle = '#7fd4a8'; ctx.font = 'bold 14px Georgia, serif'; ctx.fillText('✓ ink says RIVER', 1030, 356); }
  // Archive door.
  ctx.fillStyle = '#4c2f1a'; ctx.fillRect(1150, 356, 104, 158);
  ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 2; ctx.strokeRect(1150, 356, 104, 158);
  ctx.fillStyle = PALETTE.brass; ctx.beginPath(); ctx.arc(1162, 440, 5, 0, Math.PI * 2); ctx.fill();
  // Characters: Mara walks, Tomas waits by the wall.
  person(ctx, state.maraX, 514, 300, '#2e6b62', PALETTE.red, '#234f49', t * 2);
  person(ctx, 903, 514, 296, '#5a3a4a', '#d9a441', '#3d2536', t * 1.4 + 2);
  if (night) { ctx.fillStyle = `rgba(20,10,40,${night * 0.35})`; ctx.fillRect(0, 0, VIEW_W, SCENE_H); }
}

function drawArchive(ctx, state, t) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  g.addColorStop(0, '#2e2018'); g.addColorStop(1, '#4a3226');
  ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, SCENE_H);
  ctx.fillStyle = PALETTE.floor; ctx.fillRect(0, 470, VIEW_W, 70);
  ctx.fillStyle = '#6e4520'; ctx.fillRect(120, 150, 280, 210);
  ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 2; ctx.strokeRect(120, 150, 280, 210);
  for (let r = 0; r < 3; r++) {
    ctx.fillStyle = '#3a2412'; ctx.fillRect(136, 168 + r * 62, 248, 46);
    for (let b = 0; b < 6; b++) {
      ctx.fillStyle = ['#7a3b2e', '#2e6b62', '#9a6b3f', '#4a5a7a', '#7a5230', '#b3402e'][b];
      ctx.fillRect(144 + b * 40, 174 + r * 62, 30, 34);
    }
  }
  ctx.fillStyle = '#efe3c2'; ctx.fillRect(480, 130, 320, 210);
  ctx.strokeStyle = '#8a6b3f'; ctx.lineWidth = 4; ctx.strokeRect(480, 130, 320, 210);
  ctx.strokeStyle = '#b3402e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(510, 300); ctx.quadraticCurveTo(600, 220, 700, 260); ctx.lineTo(760, 180); ctx.stroke();
  ctx.strokeStyle = '#2e6b62'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(510, 310); ctx.quadraticCurveTo(620, 320, 700, 300); ctx.lineTo(770, 310); ctx.stroke();
  ctx.fillStyle = '#4a3226'; ctx.font = 'bold 16px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('THE VALLEY — TWO ROADS', 640, 160);
  ctx.fillText('red: pass (shut)   blue: river', 640, 326);
  ctx.textAlign = 'left';
  // Lantern.
  ctx.fillStyle = '#222'; rr(ctx, 880, 300, 130, 140, 10); ctx.fill();
  if (state.flags.lanternLit) {
    const lg = ctx.createRadialGradient(945, 370, 8, 945, 370, 150);
    lg.addColorStop(0, 'rgba(255,210,62,0.7)'); lg.addColorStop(1, 'rgba(255,210,62,0)');
    ctx.fillStyle = lg; ctx.fillRect(780, 220, 330, 300);
    ctx.fillStyle = '#ffd23e'; ctx.beginPath(); ctx.arc(945, 368, 20, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#4c2f1a'; ctx.fillRect(1080, 356, 150, 158);
  ctx.strokeStyle = PALETTE.brass; ctx.strokeRect(1080, 356, 150, 158);
  person(ctx, state.maraX, 514, 300, '#2e6b62', PALETTE.red, '#234f49', t * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, 0, VIEW_W, SCENE_H);
  ctx.fillStyle = '#f3e9d2'; ctx.font = 'italic 17px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('The archive — where old relays are remembered.', 640, 60);
  ctx.textAlign = 'left';
}

export function render(ctx, state, hoverId) {
  const t = state.time;
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  if (state.room === 'hall') drawHall(ctx, state, t); else drawArchive(ctx, state, t);
  drawHotspotFrames(ctx, state, hoverId);
  // Title + progress.
  ctx.fillStyle = 'rgba(12,7,4,0.85)'; ctx.fillRect(0, 0, 250, 34);
  ctx.fillStyle = '#f5c65c'; ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText(`EMBER POST  ·  ${state.room === 'hall' ? 'HALL' : 'ARCHIVE'}`, 14, 22);
  ctx.fillStyle = '#f3e9d2'; ctx.font = '14px Georgia, serif'; ctx.textAlign = 'right';
  ctx.fillText(state.flags.ending ? 'DELIVERED ✓' : `clues ${state.solvedCount}/2`, VIEW_W - 16, 22);
  ctx.textAlign = 'left';
  // Dialogue box.
  ctx.fillStyle = '#14100c'; rr(ctx, 12, DIALOG_Y, VIEW_W - 24, DIALOG_H, 12); ctx.fill();
  ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#f5c65c'; ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText(state.speaker, 30, DIALOG_Y + 24);
  ctx.fillStyle = '#f3e9d2'; ctx.font = '19px Georgia, serif';
  wrapText(ctx, state.line, 30, DIALOG_Y + 52, VIEW_W - 60, 24);
  ctx.fillStyle = '#c9a86a'; ctx.font = 'italic 14px Georgia, serif'; ctx.textAlign = 'right';
  ctx.fillText(state.hint, VIEW_W - 30, DIALOG_Y + 78);
  ctx.textAlign = 'left';
  // Inventory strip.
  ctx.fillStyle = '#241407'; ctx.fillRect(0, STRIP_Y, VIEW_W, STRIP_H);
  ctx.fillStyle = '#f5c65c'; ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('INVENTORY', 16, STRIP_Y + 30);
  ctx.fillStyle = '#c9a86a'; ctx.font = '13px Georgia, serif';
  ctx.fillText('click an object, then a hotspot', 16, STRIP_Y + 52);
  state.inventory.forEach((id, i) => {
    const x = 240 + i * 150, y = STRIP_Y + 8, w = 138, h = 58;
    const sel = state.selectedItem === id;
    ctx.fillStyle = sel ? '#f5c65c' : '#3a2412';
    rr(ctx, x, y, w, h, 10); ctx.fill();
    ctx.strokeStyle = sel ? '#fff2c0' : PALETTE.brass; ctx.lineWidth = sel ? 3 : 1.5; ctx.stroke();
    drawIcon(ctx, ITEMS[id].icon, x + 30, y + 30);
    ctx.fillStyle = sel ? '#241304' : '#f3e9d2'; ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText(ITEMS[id].name, x + 52, y + 35);
  });
  for (let i = state.inventory.length; i < 4; i++) {
    ctx.strokeStyle = 'rgba(245,198,92,0.35)'; ctx.setLineDash([4, 4]);
    rr(ctx, 240 + i * 150, STRIP_Y + 8, 138, 58, 10); ctx.stroke(); ctx.setLineDash([]);
  }
  ctx.fillStyle = '#c9a86a'; ctx.font = 'italic 14px Georgia, serif'; ctx.textAlign = 'right';
  ctx.fillText('keys 1-7: hotspots · T: talk · B: archive', VIEW_W - 16, STRIP_Y + 46);
  ctx.textAlign = 'left';
}

function wrapText(ctx, text, x, y, maxW, lh) {
  const words = text.split(' ');
  let line = '', yy = y;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, yy); line = w; yy += lh; }
    else line = test;
  }
  ctx.fillText(line, x, yy);
}
