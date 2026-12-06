// The composition: paint the room back to front, then the hotspot hints.
import { TAU } from './util.js';
import { drawRoom } from './room.js';
import { drawLocker } from './locker.js';
import { drawLamp } from './lamp.js';
import { drawPip } from './pip.js';
import { drawWren } from './wren.js';
import { caps, panel } from './art.js';
import { HOTSPOTS } from './state.js';

export function drawScene(ctx, state, t) {
  ctx.save();
  drawRoom(ctx, state, t);
  drawLocker(ctx, state);
  drawLamp(ctx, state, t);
  drawPip(ctx, state, t);
  drawWren(ctx, state, t);
  drawGrade(ctx, state);
  if (state.flags.hints) drawHints(ctx, state, t);
  ctx.restore();
}

// A warm/cool grade that ties the props to the two light sources.
function drawGrade(ctx, state) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = 'rgba(255,150,60,0.05)';
  ctx.beginPath();
  ctx.arc(120, 320, 380, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(90,150,190,0.05)';
  ctx.beginPath();
  ctx.arc(1050, 300, 420, 0, TAU);
  ctx.fill();

  // The window's cold shaft falling across the floor, and the sconce's warm cone.
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(120,190,205,0.05)';
  ctx.beginPath();
  ctx.moveTo(830, 300);
  ctx.lineTo(1190, 300);
  ctx.lineTo(1010, 700);
  ctx.lineTo(560, 700);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,176,90,0.045)';
  ctx.beginPath();
  ctx.moveTo(92, 300);
  ctx.lineTo(130, 300);
  ctx.lineTo(520, 700);
  ctx.lineTo(180, 700);
  ctx.closePath();
  ctx.fill();

  if (state.flags.lampLit) {
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = 'rgba(255,180,90,0.08)';
    ctx.beginPath();
    ctx.arc(640, 340, 520, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

// Three usable hotspots, shown as a warm focus glow with their names.
function drawHints(ctx, state, t) {
  const pulse = 0.55 + Math.sin(t * 1.6) * 0.12;
  for (const h of HOTSPOTS) {
    if (h.id === 'bird') continue;
    const pad = 10;
    const x = h.x - pad;
    const y = h.y - pad;
    const w = h.w + pad * 2;
    let hh = h.h + pad * 2;
    // Never let a halo run under the bottom panels: it would look cut off.
    if (y + hh > 588) hh = 588 - y;
    ctx.save();
    // A soft halo that hugs the object, then a single fine contour.
    ctx.globalAlpha = pulse;
    for (let i = 4; i >= 1; i -= 1) {
      panel(ctx, x - i * 4, y - i * 4, w + i * 8, hh + i * 8, 18 + i * 4, 'rgba(0,0,0,0)', `rgba(232,191,114,${0.05 + i * 0.012})`, 3);
    }
    panel(ctx, x, y, w, hh, 18, 'rgba(255,214,150,0.02)', 'rgba(232,191,114,0.55)', 1.4);
    ctx.restore();

    // The label floats over the object, on a dark chip so it reads anywhere.
    const label = h.label;
    ctx.save();
    ctx.font = '600 12px Georgia, serif';
    let tw = 0;
    for (const ch of label) tw += ctx.measureText(ch).width + 2.2;
    const chipW = tw + 24;
    const inWindow = h.id === 'window';
    const cx = inWindow ? x + 20 : x + w / 2 - chipW / 2;
    const below = y < 120 && !inWindow;
    const cy = inWindow ? y + 16 : below ? y + hh + 10 : y - 16;
    panel(ctx, cx, cy, chipW, 22, 11, 'rgba(8,16,18,0.90)', 'rgba(232,191,114,0.60)', 1);
    caps(ctx, label, inWindow ? cx + chipW / 2 : x + w / 2, cy + 15, 12, 'rgba(248,230,188,0.98)', 2.2, 'center');
    // A tiny diamond tick pointing back at the object.
    ctx.fillStyle = 'rgba(232,191,114,0.85)';
    ctx.beginPath();
    if (inWindow) {
      const mx = cx + chipW / 2;
      ctx.moveTo(mx, cy + 22);
      ctx.lineTo(mx + 4, cy + 27);
      ctx.lineTo(mx, cy + 32);
      ctx.lineTo(mx - 4, cy + 27);
    } else if (below) {
      ctx.moveTo(x + w / 2, cy);
      ctx.lineTo(x + w / 2 + 4, cy - 5);
      ctx.lineTo(x + w / 2, cy - 10);
      ctx.lineTo(x + w / 2 - 4, cy - 5);
    } else {
      ctx.moveTo(x + w / 2, cy + 22);
      ctx.lineTo(x + w / 2 + 4, cy + 27);
      ctx.lineTo(x + w / 2, cy + 32);
      ctx.lineTo(x + w / 2 - 4, cy + 27);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}
