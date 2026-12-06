// The great lamp: a Fresnel lens on its pedestal, cold until the story lights it.
import { TAU, clamp, linear, radial } from './util.js';
import { caps, roundRect } from './art.js';

const CX = 640;

export function drawLamp(ctx, state, t) {
  const lit = state.flags.lampLit;
  const poured = state.flags.oilPoured;
  const bob = Math.sin(t * 0.9) * 0.6;

  ctx.save();
  // Pedestal shadow and plinth.
  ctx.fillStyle = 'rgba(5,9,10,0.5)';
  ctx.beginPath();
  ctx.ellipse(CX, 612, 96, 18, 0, 0, TAU);
  ctx.fill();
  const brass = linear(ctx, CX - 70, 0, CX + 70, 0, [
    [0, '#6b4c22'],
    [0.35, '#c9a45e'],
    [0.6, '#8a6a34'],
    [1, '#4a3418'],
  ]);
  ctx.fillStyle = brass;
  ctx.beginPath();
  ctx.moveTo(CX - 66, 606);
  ctx.lineTo(CX + 66, 606);
  ctx.lineTo(CX + 52, 580);
  ctx.lineTo(CX - 52, 580);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7b5c30';
  roundRect(ctx, CX - 58, 570, 116, 14, 5);
  ctx.fill();
  ctx.fillStyle = brass;
  roundRect(ctx, CX - 22, 512, 44, 62, 4);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,222,160,0.20)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(CX - 14, 518);
  ctx.lineTo(CX - 14, 566);
  ctx.stroke();

  // The oil reservoir: glass, a brass collar, and a gauge that tells the truth.
  const resX = CX - 36;
  const resY = 466;
  const resW = 72;
  const resH = 50;
  ctx.fillStyle = 'rgba(180,220,220,0.10)';
  roundRect(ctx, resX, resY, resW, resH, 8);
  ctx.fill();
  const level = poured ? 0.86 : 0.1;
  const fillH = (resH - 8) * level;
  if (poured) {
    ctx.fillStyle = radial(ctx, CX, resY + resH - fillH / 2, 60, 'rgba(255,190,90,0.22)');
    ctx.beginPath();
    ctx.arc(CX, resY + resH - fillH / 2, 60, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(232,158,58,0.80)';
  roundRect(ctx, resX + 5, resY + resH - 4 - fillH, resW - 10, fillH, 5);
  ctx.fill();
  // The oil line, bright enough to read at a glance.
  ctx.strokeStyle = 'rgba(255,236,190,0.95)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(resX + 6, resY + resH - 4 - fillH);
  ctx.lineTo(resX + resW - 6, resY + resH - 4 - fillH);
  ctx.stroke();
  // The gauge tube at the right, with its float at the same height.
  ctx.strokeStyle = 'rgba(220,240,240,0.45)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(resX + resW - 3, resY + 8);
  ctx.lineTo(resX + resW - 3, resY + resH - 8);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(232,158,58,0.9)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(resX + resW - 3, resY + resH - 8 - fillH * 0.8);
  ctx.lineTo(resX + resW - 3, resY + resH - 8);
  ctx.stroke();
  ctx.fillStyle = '#ffe6b0';
  ctx.beginPath();
  ctx.arc(resX + resW - 3, resY + resH - 8 - fillH * 0.8, 2.2, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(220,240,240,0.5)';
  ctx.lineWidth = 1.8;
  roundRect(ctx, resX, resY, resW, resH, 8);
  ctx.stroke();
  ctx.fillStyle = '#8a6a34';
  roundRect(ctx, resX - 4, resY - 6, resW + 8, 8, 3);
  ctx.fill();
  roundRect(ctx, resX - 4, resY + resH - 2, resW + 8, 8, 3);
  ctx.fill();
  // Gauge marks.
  ctx.strokeStyle = 'rgba(255,240,210,0.42)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(resX + resW - 12, resY + 10 + i * 10);
    ctx.lineTo(resX + resW - 5, resY + 10 + i * 10);
    ctx.stroke();
  }

  // Burner collar.
  ctx.fillStyle = brass;
  roundRect(ctx, CX - 30, 452, 60, 16, 4);
  ctx.fill();
  ctx.fillStyle = '#4c3618';
  ctx.beginPath();
  ctx.ellipse(CX, 456, 18, 5, 0, 0, TAU);
  ctx.fill();

  // The Fresnel lens: five tiers of prism glass in a brass cage.
  const lensTop = 244;
  const lensBottom = 450;
  const tiers = 5;
  const glass = linear(ctx, CX - 80, 0, CX + 80, 0, [
    [0, 'rgba(206,232,232,0.30)'],
    [0.35, 'rgba(236,248,246,0.55)'],
    [0.62, 'rgba(178,210,214,0.28)'],
    [1, 'rgba(206,232,232,0.20)'],
  ]);
  for (let i = 0; i < tiers; i += 1) {
    const y0 = lensBottom - ((i + 1) / tiers) * (lensBottom - lensTop);
    const y1 = lensBottom - (i / tiers) * (lensBottom - lensTop);
    const half = 78 - i * 6;
    ctx.fillStyle = glass;
    ctx.beginPath();
    ctx.moveTo(CX - half, y0 + 2);
    ctx.lineTo(CX + half, y0 + 2);
    ctx.lineTo(CX + half - 5, y1 - 2);
    ctx.lineTo(CX - half + 5, y1 - 2);
    ctx.closePath();
    ctx.fill();
    // Vertical facets, the ridges that throw the light.
    for (let k = -3; k <= 3; k += 1) {
      const fx = CX + (k / 3.4) * half;
      ctx.strokeStyle = k === 0 ? 'rgba(255,255,250,0.42)' : 'rgba(190,222,226,0.20)';
      ctx.lineWidth = k === 0 ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(fx, y0 + 4);
      ctx.lineTo(fx + (k === 0 ? 0 : k * 0.5), y1 - 4);
      ctx.stroke();
    }
    // Brass band at each tier.
    ctx.fillStyle = brass;
    ctx.fillRect(CX - half - 2, y0 - 2, half * 2 + 4, 4);
  }
  // Corner posts and crown.
  ctx.fillStyle = '#b08c4c';
  ctx.fillRect(CX - 84, lensTop, 7, lensBottom - lensTop + 4);
  ctx.fillRect(CX + 77, lensTop, 7, lensBottom - lensTop + 4);
  ctx.fillStyle = brass;
  ctx.beginPath();
  ctx.moveTo(CX - 84, lensTop + 2);
  ctx.lineTo(CX + 84, lensTop + 2);
  ctx.lineTo(CX + 60, lensTop - 26);
  ctx.lineTo(CX - 60, lensTop - 26);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a6a34';
  ctx.beginPath();
  ctx.ellipse(CX, lensTop - 30, 34, 9, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#c9a45e';
  ctx.beginPath();
  ctx.arc(CX, lensTop - 38, 6, 0, TAU);
  ctx.fill();

  // A hairline of warm light in the glass when it is lit.
  if (lit) {
    const glow = 0.55 + Math.sin(t * 3.1) * 0.05;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = radial(ctx, CX, 340, 210, `rgba(255,196,110,${0.42 * glow})`);
    ctx.beginPath();
    ctx.arc(CX, 340, 210, 0, TAU);
    ctx.fill();
    ctx.fillStyle = radial(ctx, CX, 340, 70, `rgba(255,244,210,${0.85 * glow})`);
    ctx.beginPath();
    ctx.arc(CX, 340, 70, 0, TAU);
    ctx.fill();
    ctx.restore();
    // The flame itself, behind the glass.
    ctx.fillStyle = 'rgba(255,240,196,0.95)';
    ctx.beginPath();
    ctx.ellipse(CX, 448, 8, 15 + Math.sin(t * 6) * 2, 0, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  if (lit) drawBeam(ctx, t);
}

function drawBeam(ctx, t) {
  const sweep = Math.sin(t * 0.55) * 0.06;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  // A long wedge from the lens through the window and out over the water.
  ctx.translate(CX, 336);
  ctx.rotate(sweep);
  const beam = ctx.createLinearGradient(0, 0, 660, 0);
  beam.addColorStop(0, 'rgba(255,218,146,0.46)');
  beam.addColorStop(0.45, 'rgba(255,208,126,0.24)');
  beam.addColorStop(1, 'rgba(255,200,110,0.04)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -30);
  ctx.lineTo(690, -110);
  ctx.lineTo(690, 132);
  ctx.lineTo(0, 34);
  ctx.closePath();
  ctx.fill();
  // A soft outer cone, and a bright spine along its centre.
  ctx.fillStyle = 'rgba(255,214,140,0.10)';
  ctx.beginPath();
  ctx.moveTo(0, -46);
  ctx.lineTo(700, -160);
  ctx.lineTo(700, 186);
  ctx.lineTo(0, 50);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,248,220,0.34)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 2);
  ctx.lineTo(690, 10);
  ctx.stroke();
  // A little of the light goes the other way, off the reflector.
  ctx.fillStyle = 'rgba(255,206,130,0.06)';
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.lineTo(-260, -84);
  ctx.lineTo(-260, 96);
  ctx.lineTo(0, 24);
  ctx.closePath();
  ctx.fill();
  // Its reflection on the floorboards.
  const floor = ctx.createLinearGradient(0, 0, 380, 80);
  floor.addColorStop(0, 'rgba(255,196,104,0.20)');
  floor.addColorStop(1, 'rgba(255,196,104,0)');
  ctx.fillStyle = floor;
  ctx.beginPath();
  ctx.moveTo(-10, 240);
  ctx.lineTo(360, 300);
  ctx.lineTo(300, 360);
  ctx.lineTo(-30, 300);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // The lamp's name plate, readable when the light is on.
  caps(ctx, 'GRAY HERON  ·  No. 7', CX - 76, 552, 8.5, 'rgba(255,232,190,0.55)', 1.4);
  // A small maker's mark.
  ctx.strokeStyle = 'rgba(232,191,114,0.4)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(CX + 52, 588, 6, 0, TAU);
  ctx.stroke();
  ctx.fillStyle = 'rgba(232,191,114,0.45)';
  ctx.beginPath();
  ctx.arc(CX + 52, 588, 2, 0, TAU);
  ctx.fill();
}

export function lampCone(ctx, state) {
  // Reserved for the hint layer: where the lens sits.
  return { x: CX - 92, y: 226, w: 184, h: 236 };
}
