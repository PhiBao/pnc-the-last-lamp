// Painting helpers: the brush, the palette and the small drawn icons.
// Everything here is plain canvas 2D, so the game runs offline with no library.
import { TAU, clamp, linear, radial, rng } from './util.js';

export const INK = '#0a1418';
export const GOLD = '#e8bf72';
export const GOLD_DIM = '#a97f3f';
export const CREAM = '#f3e6c8';

// One 256 px tile of paint grain, built once and repeated at low opacity.
let grainTile = null;
export function grain(ctx) {
  if (!grainTile) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d');
    const r = rng(9137);
    const img = g.createImageData(256, 256);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 120 + Math.floor(r() * 100);
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 14 + Math.floor(r() * 26);
    }
    g.putImageData(img, 0, 0);
    grainTile = c;
  }
  const pattern = ctx.createPattern(grainTile, 'repeat');
  if (!pattern) return;
  ctx.save();
  ctx.globalAlpha = 0.48;
  ctx.fillStyle = pattern;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.restore();
}

// Broad translucent brush strokes over the walls and floor; the "painted" surface.
export function brushWork(ctx, area, seed, color, count = 46, alpha = 0.05) {
  const r = rng(seed);
  ctx.save();
  ctx.beginPath();
  ctx.rect(area.x, area.y, area.w, area.h);
  ctx.clip();
  for (let i = 0; i < count; i += 1) {
    const x = area.x + r() * area.w;
    const y = area.y + r() * area.h;
    const len = 40 + r() * 170;
    const tilt = -0.5 + r() * 0.35;
    ctx.globalAlpha = alpha * (0.5 + r());
    ctx.strokeStyle = color;
    ctx.lineWidth = 5 + r() * 16;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.5, y + Math.sin(tilt) * 10, x + Math.cos(tilt) * len, y + Math.sin(tilt) * len * 0.18);
    ctx.stroke();
  }
  ctx.restore();
}

export function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function panel(ctx, x, y, w, h, r, fill, stroke, width = 1) {
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

export function softGlow(ctx, x, y, r, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = radial(ctx, x, y, r, color);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
  ctx.restore();
}

export function vignette(ctx) {
  const g = ctx.createRadialGradient(640, 360, 240, 640, 360, 780);
  g.addColorStop(0, 'rgba(4,10,12,0)');
  g.addColorStop(0.72, 'rgba(4,10,12,0.18)');
  g.addColorStop(1, 'rgba(4,10,12,0.62)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
}

// Letter-spaced small caps, used for the title, labels and speaker names.
export function caps(ctx, text, x, y, size, color, spacing = 2.4, align = 'left') {
  ctx.save();
  ctx.font = `600 ${size}px "Georgia", "Times New Roman", serif`;
  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  let width = 0;
  const chars = Array.from(text.toUpperCase());
  for (const ch of chars) width += ctx.measureText(ch).width + spacing;
  let cx = align === 'center' ? x - width / 2 : align === 'right' ? x - width : x;
  for (const ch of chars) {
    ctx.fillText(ch, cx, y);
    cx += ctx.measureText(ch).width + spacing;
  }
  ctx.restore();
  return width;
}

export function wrap(ctx, text, x, y, maxWidth, lineHeight, color, font) {
  ctx.save();
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  const words = String(text).split(/\s+/);
  let line = '';
  let cy = y;
  for (const word of words) {
    const trial = line ? line + ' ' + word : word;
    if (ctx.measureText(trial).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      cy += lineHeight;
      line = word;
    } else {
      line = trial;
    }
  }
  if (line) ctx.fillText(line, x, cy);
  ctx.restore();
  return cy + lineHeight;
}

// ---- item icons -----------------------------------------------------------

export function iconKey(ctx, x, y, s, tint = GOLD) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = tint;
  ctx.fillStyle = tint;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-10, -6, 6.5, 0, TAU);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-5.2, -1.4);
  ctx.lineTo(8, 12);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(4, 8);
  ctx.lineTo(0, 12);
  ctx.moveTo(7.5, 11.5);
  ctx.lineTo(3.5, 15.5);
  ctx.stroke();
  ctx.restore();
}

export function iconMatches(ctx, x, y, s, tint = GOLD) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = tint;
  ctx.lineWidth = 2.2;
  ctx.fillStyle = 'rgba(232,191,114,0.14)';
  ctx.beginPath();
  ctx.rect(-13, -8, 24, 17);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#d96b4a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-3, -8);
  ctx.lineTo(-3, -14);
  ctx.moveTo(3, -8);
  ctx.lineTo(3, -15);
  ctx.stroke();
  ctx.fillStyle = '#d96b4a';
  ctx.beginPath();
  ctx.arc(-3, -14.4, 1.8, 0, TAU);
  ctx.arc(3, -15.4, 1.8, 0, TAU);
  ctx.fill();
  ctx.restore();
}

export function iconOil(ctx, x, y, s, tint = GOLD) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = tint;
  ctx.fillStyle = 'rgba(232,191,114,0.10)';
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.moveTo(-5, -13);
  ctx.lineTo(5, -13);
  ctx.lineTo(5, -7);
  ctx.quadraticCurveTo(12, 1, 9, 10);
  ctx.quadraticCurveTo(4, 15, -4, 14);
  ctx.quadraticCurveTo(-12, 8, -8, -1);
  ctx.quadraticCurveTo(-6, -6, -5, -13);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(232,191,114,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 6, 6.5, 5, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
}

// A small lighthouse-mark used in the title and as the favicon of the scene.
export function lanternMark(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-7, -10);
  ctx.lineTo(7, -10);
  ctx.lineTo(9, 5);
  ctx.lineTo(5, 11);
  ctx.lineTo(-5, 11);
  ctx.lineTo(-9, 5);
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = 'rgba(232,191,114,0.85)';
  ctx.beginPath();
  ctx.arc(0, 0, 3.2, 0, TAU);
  ctx.fill();
  ctx.restore();
}
