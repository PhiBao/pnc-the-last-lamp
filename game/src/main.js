// Boot, input and the frame loop. The game is one canvas at a fixed 1280x720 design size.
import { clickScene, clickSatchel, createState, step, HOTSPOTS, inventorySlots, ITEMS } from './state.js';
import { drawScene } from './scene.js';
import { drawUI } from './ui.js';
import { applyShot } from './shots.js';
import { clamp } from './util.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const state = createState();
const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');
if (shotName) applyShot(state, shotName);

const view = { scale: 1, ox: 0, oy: 0, dpr: 1 };

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  const scale = Math.min(w / 1280, h / 720);
  view.dpr = dpr;
  view.scale = scale;
  view.ox = (w - 1280 * scale) / 2;
  view.oy = (h - 720 * scale) / 2;
}
resize();
window.addEventListener('resize', resize);

function toScene(px, py) {
  return { x: (px - view.ox) / view.scale, y: (py - view.oy) / view.scale };
}

function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h.id;
  }
  return null;
}

function satchelHit(x, y) {
  return inventorySlots(state).some((s) => x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h);
}

canvas.addEventListener('pointermove', (e) => {
  const p = toScene(e.clientX, e.clientY);
  state.pointer = { x: p.x, y: p.y, inside: p.x >= 0 && p.x <= 1280 && p.y >= 0 && p.y <= 720 };
  state.hover = hotspotAt(p.x, p.y);
});

canvas.addEventListener('pointerleave', () => {
  state.pointer.inside = false;
  state.hover = null;
});

canvas.addEventListener('pointerdown', (e) => {
  const p = toScene(e.clientX, e.clientY);
  if (state.flags.won && state.glow > 0.55) {
    if (p.x > 515 && p.x < 765 && p.y > 596 && p.y < 642) reset();
    return;
  }
  if (clickSatchel(state, p.x, p.y)) {
    announce();
    return;
  }
  clickScene(state, p.x, p.y);
  announce();
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'h' || e.key === 'H') state.flags.hints = !state.flags.hints;
  if (e.key === 'r' || e.key === 'R') reset();
  if (e.key === 'Escape') state.selected = null;
  const n = Number(e.key);
  if (Number.isInteger(n) && n >= 1 && n <= state.inventory.length) {
    state.selected = state.inventory[n - 1];
    announce();
  }
});

function reset() {
  const fresh = createState();
  Object.assign(state, fresh);
  state.pointer = { x: 640, y: 360, inside: true };
  state.hover = null;
  announce();
}

let lastAnnounce = '';
function announce() {
  const line = state.dialogue.speaker + ': ' + state.dialogue.text;
  if (line !== lastAnnounce) {
    lastAnnounce = line;
    if (status) status.textContent = line;
  }
}

function frame(now) {
  const t = state.frozen ? state.shotTime : state.time;
  if (!state.frozen) step(state, Math.min(0.05, (now - (frame.prev || now)) / 1000));
  frame.prev = now;

  const dpr = view.dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = '#060d10';
  ctx.fillRect(0, 0, canvas.width / dpr, canvas.height / dpr);
  ctx.save();
  ctx.translate(view.ox, view.oy);
  ctx.scale(view.scale, view.scale);
  ctx.beginPath();
  ctx.rect(0, 0, 1280, 720);
  ctx.clip();
  drawScene(ctx, state, t);
  drawUI(ctx, state, t);
  ctx.restore();

  announce();
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);

// A tiny hook for the screenshot pass: freeze a named scene from the console.
window.__lastLamp = {
  state,
  show(name) {
    applyShot(state, name);
  },
  goto(x) {
    state.walk.x = clamp(x, 120, 1150);
  },
};
