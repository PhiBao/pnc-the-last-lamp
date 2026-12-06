// Pip, the storm petrel on the brass perch: the voice that remembers what Wren did.
import { TAU, linear, radial } from './util.js';
import { roundRect } from './art.js';

export function drawPip(ctx, state, t) {
  const px = 402;
  const headTilt = Math.sin(t * 0.8) * 0.08;
  const blink = (Math.sin(t * 1.7) > 0.985 ? 0.15 : 1);

  ctx.save();
  // A slim post and its brass T-bar.
  ctx.fillStyle = '#33251b';
  roundRect(ctx, px - 9, 412, 18, 240, 4);
  ctx.fill();
  ctx.fillStyle = 'rgba(120,90,50,0.5)';
  roundRect(ctx, px - 6, 418, 5, 228, 2);
  ctx.fill();
  const bar = linear(ctx, px - 34, 0, px + 34, 0, [
    [0, '#6b4c22'],
    [0.5, '#d8b878'],
    [1, '#6b4c22'],
  ]);
  ctx.fillStyle = bar;
  roundRect(ctx, px - 36, 402, 72, 8, 4);
  ctx.fill();
  ctx.fillStyle = '#8a6a34';
  ctx.beginPath();
  ctx.arc(px, 402, 5, 0, TAU);
  ctx.fill();

  // Feet.
  ctx.strokeStyle = '#c98a4a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(px - 8, 400);
  ctx.lineTo(px - 8, 392);
  ctx.moveTo(px + 8, 400);
  ctx.lineTo(px + 8, 392);
  ctx.stroke();

  // Tail feathers, long and pointed, hanging past the perch.
  ctx.fillStyle = '#1b2129';
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(px - 12 + i * 4, 392);
    ctx.quadraticCurveTo(px - 34 - i * 6, 424 + i * 3, px - 40 - i * 5, 440 + i * 4);
    ctx.quadraticCurveTo(px - 22 - i * 3, 420, px - 4 + i * 3, 388);
    ctx.fill();
  }

  // Body.
  const body = linear(ctx, px - 28, 360, px + 26, 404, [
    [0, '#3a4550'],
    [0.55, '#252c35'],
    [1, '#151a21'],
  ]);
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(px - 2, 380, 27, 20, -0.16, 0, TAU);
  ctx.fill();

  // Pale belly, folded wing, white rump.
  ctx.fillStyle = 'rgba(222,212,190,0.75)';
  ctx.beginPath();
  ctx.ellipse(px + 2, 390, 16, 9, -0.1, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(20,25,31,0.9)';
  ctx.beginPath();
  ctx.ellipse(px - 8, 379, 19, 10, -0.32, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(234,228,210,0.55)';
  ctx.beginPath();
  ctx.ellipse(px - 26, 373, 8, 6, 0.2, 0, TAU);
  ctx.fill();

  // Head, on its little neck.
  ctx.save();
  ctx.translate(px + 18, 362);
  ctx.rotate(headTilt);
  ctx.fillStyle = '#2b333d';
  ctx.beginPath();
  ctx.arc(0, 0, 13.5, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(230,222,200,0.5)';
  ctx.beginPath();
  ctx.arc(-3, -4, 8, 3.4, 5.6);
  ctx.fill();
  // Beak, a stubby dark-tipped tube.
  ctx.fillStyle = '#d98a44';
  ctx.beginPath();
  ctx.moveTo(11, -3);
  ctx.lineTo(24, 0);
  ctx.lineTo(11, 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4a3424';
  ctx.beginPath();
  ctx.arc(22, 0, 1.7, 0, TAU);
  ctx.fill();
  // Eye with a wet glint, and the blink.
  ctx.fillStyle = '#f6efdc';
  ctx.beginPath();
  ctx.arc(8, -3, 4.2, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#101418';
  ctx.beginPath();
  ctx.arc(8.6, -3, 2.5 * blink + 0.4, 0, TAU);
  ctx.fill();
  if (blink > 0.5) {
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath();
    ctx.arc(9.6, -4, 0.9, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // Warm rim from the sconce.
  ctx.strokeStyle = 'rgba(255,196,120,0.5)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(px - 2, 380, 27, 2.0, 4.0);
  ctx.stroke();

  // speech tick: a small warm mote when Pip has just spoken
  const speak = Math.max(0, Math.sin(t * 2.2)) * (state.dialogue.speaker === 'PIP' ? 0.5 : 0);
  if (speak > 0.05) {
    ctx.fillStyle = `rgba(255,214,150,${speak * 0.5})`;
    ctx.beginPath();
    ctx.arc(px + 40, 344, 3 + speak * 3, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}
