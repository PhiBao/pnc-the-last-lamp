// Everything the player reads: title, objective, dialogue, the satchel and the cursor.
import { TAU, clamp, wrapLines } from './util.js';
import { CREAM, GOLD, caps, iconKey, iconMatches, iconOil, lanternMark, panel, roundRect, wrap } from './art.js';
import { HOTSPOTS, ITEMS, inventorySlots } from './state.js';

export function drawUI(ctx, state, t) {
  const ending = state.flags.won && state.glow > 0.3;
  drawTitle(ctx);
  if (!ending) {
    drawObjective(ctx, state);
    drawDialogue(ctx, state);
    drawSatchel(ctx, state);
    drawTooltip(ctx, state);
  }
  if (state.flags.won && state.glow > 0.55) drawWin(ctx, state);
  if (!ending) drawCursor(ctx, state);
}

function drawTitle(ctx) {
  ctx.save();
  lanternMark(ctx, 56, 54, 1.1);
  caps(ctx, 'THE LAST LAMP', 78, 50, 21, CREAM, 3.2);
  caps(ctx, 'a point & click story', 79, 68, 10, 'rgba(232,191,114,0.75)', 2.4);
  ctx.strokeStyle = 'rgba(232,191,114,0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(78, 78);
  ctx.lineTo(268, 78);
  ctx.stroke();
  ctx.restore();
}

function drawObjective(ctx, state) {
  const lit = state.flags.lampLit;
  const text = lit ? 'Beacon lit — bring the Gray Heron home' : 'Light the beacon before midnight';
  ctx.save();
  ctx.font = '600 14px Georgia, serif';
  const w = ctx.measureText(text).width + 62;
  const x = 1244 - w;
  panel(ctx, x, 28, w, 36, 18, 'rgba(8,16,18,0.72)', 'rgba(232,191,114,0.30)', 1);
  ctx.fillStyle = lit ? 'rgba(255,214,140,0.95)' : 'rgba(232,191,114,0.55)';
  ctx.beginPath();
  ctx.arc(x + 23, 46, 4, 0, TAU);
  ctx.fill();
  if (!lit) {
    ctx.strokeStyle = 'rgba(232,191,114,0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x + 23, 46, 8, 0, TAU);
    ctx.stroke();
  }
  ctx.fillStyle = lit ? 'rgba(255,232,186,0.95)' : 'rgba(230,219,190,0.85)';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + 38, 47);
  ctx.restore();
}

function drawDialogue(ctx, state) {
  const x = 376;
  const y = 596;
  const w = 868;
  const h = 110;
  ctx.save();
  panel(ctx, x, y, w, h, 12, 'rgba(7,14,17,0.90)', 'rgba(232,191,114,0.42)', 1.4);
  // A faint warm edge, like light falling on paper.
  ctx.strokeStyle = 'rgba(255,220,160,0.10)';
  ctx.lineWidth = 1;
  panel(ctx, x + 5, y + 5, w - 10, h - 10, 9, 'rgba(0,0,0,0)', 'rgba(255,220,160,0.10)', 1);

  const speaker = state.dialogue.speaker || 'WREN';
  drawSpeakerMedallion(ctx, state, x + 46, y + 54);
  caps(ctx, speaker, x + 88, y + 28, 12.5, GOLD, 2.6);
  ctx.strokeStyle = 'rgba(232,191,114,0.30)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 88, y + 37);
  ctx.lineTo(x + 90 + ctx.measureText(speaker).width * 1.2, y + 37);
  ctx.stroke();

  ctx.font = '21px Georgia, "Times New Roman", serif';
  const lines = wrapLines(ctx, state.dialogue.text, w - 150);
  const shown = lines.slice(0, 2);
  ctx.fillStyle = 'rgba(244,236,216,0.95)';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  let ty = y + 48;
  for (const line of shown) {
    ctx.fillText(line, x + 88, ty);
    ty += 27;
  }
  // Continue glyph.
  ctx.fillStyle = 'rgba(232,191,114,0.65)';
  const bob = Math.sin(state.time * 2.4) * 2;
  ctx.beginPath();
  ctx.moveTo(x + w - 30, y + h - 30 + bob);
  ctx.lineTo(x + w - 20, y + h - 30 + bob);
  ctx.lineTo(x + w - 25, y + h - 22 + bob);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSpeakerMedallion(ctx, state, x, y) {
  const pip = state.dialogue.speaker === 'PIP';
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, 25, 0, TAU);
  ctx.fillStyle = 'rgba(18,31,34,0.95)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(232,191,114,0.55)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 21, 0, TAU);
  ctx.strokeStyle = 'rgba(232,191,114,0.18)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.translate(x, y);
  if (pip) {
    // A tiny storm petrel: body, tail, head, beak, eye.
    ctx.fillStyle = '#cfd6cd';
    ctx.beginPath();
    ctx.ellipse(-2, 4, 11, 7, -0.2, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#3a444e';
    ctx.beginPath();
    ctx.ellipse(-2, 2, 9, 6, -0.2, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#3a444e';
    ctx.beginPath();
    ctx.arc(7, -5, 5.4, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#d98a44';
    ctx.beginPath();
    ctx.moveTo(12, -6);
    ctx.lineTo(18, -4);
    ctx.lineTo(12, -2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#0d1216';
    ctx.beginPath();
    ctx.arc(8, -6, 1.2, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#3a444e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-8, 8);
    ctx.lineTo(-15, 13);
    ctx.stroke();
  } else {
    // A small lantern for Wren's own lines.
    ctx.strokeStyle = '#e8bf72';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-5, -9);
    ctx.lineTo(5, -9);
    ctx.lineTo(7, 4);
    ctx.lineTo(4, 9);
    ctx.lineTo(-4, 9);
    ctx.lineTo(-7, 4);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = 'rgba(232,191,114,0.8)';
    ctx.beginPath();
    ctx.arc(0, 0, 2.6, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

function drawSatchel(ctx, state) {
  const x = 40;
  const y = 596;
  const w = 322;
  const h = 110;
  ctx.save();
  panel(ctx, x, y, w, h, 12, 'rgba(7,14,17,0.90)', 'rgba(232,191,114,0.42)', 1.4);
  caps(ctx, 'SATCHEL', x + 18, y + 24, 10.5, 'rgba(232,191,114,0.8)', 2.4);

  const slots = inventorySlots(state);
  for (const slot of slots) {
    const item = ITEMS[slot.id];
    const isSel = state.selected === slot.id;
    const hovered = state.pointer.inside && state.pointer.x >= slot.x && state.pointer.x <= slot.x + slot.w && state.pointer.y >= slot.y && state.pointer.y <= slot.y + slot.h;
    panel(ctx, slot.x, slot.y, slot.w, slot.h, 9, isSel ? 'rgba(232,191,114,0.22)' : hovered ? 'rgba(232,191,114,0.10)' : 'rgba(14,24,27,0.8)', isSel ? 'rgba(255,220,150,0.95)' : 'rgba(232,191,114,0.30)', isSel ? 2.2 : 1);
    ctx.save();
    ctx.translate(slot.x + slot.w / 2, slot.y + 29);
    if (slot.id === 'key') iconKey(ctx, 0, 0, 1.15);
    else if (slot.id === 'matches') iconMatches(ctx, 0, 0, 1.05);
    else iconOil(ctx, 0, 0, 1.0);
    ctx.restore();
    ctx.font = '12px Georgia, serif';
    ctx.fillStyle = isSel ? 'rgba(255,236,190,0.98)' : 'rgba(226,216,190,0.75)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(item ? item.name : slot.id, slot.x + slot.w / 2, slot.y + slot.h - 8);
    if (isSel) {
      ctx.strokeStyle = 'rgba(255,225,160,0.9)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(slot.x + slot.w / 2 - 5, slot.y - 3);
      ctx.lineTo(slot.x + slot.w / 2 + 5, slot.y - 3);
      ctx.lineTo(slot.x + slot.w / 2, slot.y + 2);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255,225,160,0.9)';
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawTooltip(ctx, state) {
  if (!state.pointer.inside) return;
  if (state.flags.won && state.glow > 0.55) return;
  let text = null;
  if (state.hover) {
    const h = HOTSPOTS.find((it) => it.id === state.hover);
    if (h) {
      if (state.selected && state.selected !== 'matches') {
        const item = ITEMS[state.selected];
        text = `Use the ${item ? item.name : 'item'} on the ${h.label.toLowerCase()}`;
      } else if (state.selected === 'matches') {
        text = `Use the matches on the ${h.label.toLowerCase()}`;
      } else {
        text = h.hint;
      }
    }
  }
  if (!text) return;
  ctx.save();
  ctx.font = '14px Georgia, serif';
  const tw = ctx.measureText(text).width;
  const bx = clamp(state.pointer.x + 18, 12, 1268 - tw - 32);
  const by = state.pointer.y - 44;
  panel(ctx, bx, by, tw + 28, 28, 7, 'rgba(9,17,20,0.94)', 'rgba(232,191,114,0.55)', 1);
  ctx.fillStyle = 'rgba(246,232,200,0.95)';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + 14, by + 15);
  ctx.restore();
}

function drawCursor(ctx, state) {
  if (!state.pointer.inside) return;
  const x = state.pointer.x;
  const y = state.pointer.y;
  const hot = !!state.hover;
  ctx.save();
  ctx.globalAlpha = 0.95;
  ctx.strokeStyle = hot ? 'rgba(255,222,160,0.95)' : 'rgba(240,226,196,0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y, hot ? 10 : 7, 0, TAU);
  ctx.stroke();
  ctx.fillStyle = hot ? 'rgba(255,222,160,0.95)' : 'rgba(240,226,196,0.85)';
  ctx.beginPath();
  ctx.arc(x, y, 2, 0, TAU);
  ctx.fill();
  if (state.selected) {
    ctx.globalAlpha = 0.65;
    ctx.strokeStyle = 'rgba(232,191,114,0.7)';
    ctx.beginPath();
    ctx.arc(x, y, 16, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();
}

function drawWin(ctx, state) {
  const alpha = clamp((state.glow - 0.55) / 0.45, 0, 1);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = 'rgba(4,9,11,0.38)';
  ctx.fillRect(0, 0, 1280, 720);
  const w = 760;
  const h = 190;
  const x = 640 - w / 2;
  const y = 476;
  panel(ctx, x, y, w, h, 18, 'rgba(10,18,21,0.94)', 'rgba(232,191,114,0.65)', 1.6);
  ctx.strokeStyle = 'rgba(255,220,160,0.16)';
  ctx.lineWidth = 1;
  panel(ctx, x + 7, y + 7, w - 14, h - 14, 13, 'rgba(0,0,0,0)', 'rgba(255,220,160,0.16)', 1);
  caps(ctx, 'THE GRAY HERON COMES HOME', 640, y + 46, 26, CREAM, 3.2, 'center');
  ctx.strokeStyle = 'rgba(232,191,114,0.5)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(640 - 90, y + 60);
  ctx.lineTo(640 + 90, y + 60);
  ctx.stroke();
  // Two centred lines of body text, kept short so the card stays calm.
  ctx.save();
  ctx.font = '17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(232,224,204,0.9)';
  ctx.fillText('Wren lit the beacon before midnight.', 640, y + 84);
  ctx.fillText('Out past the point, a small ship turns for harbour.', 640, y + 106);
  ctx.restore();
  const bw = 210;
  panel(ctx, 640 - bw / 2, y + 124, bw, 38, 19, 'rgba(232,191,114,0.12)', 'rgba(232,191,114,0.75)', 1.4);
  caps(ctx, 'PLAY AGAIN', 640, y + 148, 12.5, GOLD, 2.6, 'center');
  ctx.restore();
}
