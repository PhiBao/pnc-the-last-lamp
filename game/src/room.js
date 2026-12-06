// The lamp room itself: plaster, planks, the storm in the window, the little sconce.
import { TAU, linear, radial, rng } from './util.js';
import { brushWork, caps, roundRect } from './art.js';

export function drawRoom(ctx, state, t) {
  drawWall(ctx, t);
  drawWindow(ctx, state, t);
  drawFloor(ctx, t);
  drawRug(ctx, t);
  drawSconce(ctx, t);
  drawChart(ctx);
  drawDust(ctx, t);
}

function drawWall(ctx, t) {
  const wall = linear(ctx, 0, 0, 0, 560, [
    [0, '#0e2027'],
    [0.45, '#1a3841'],
    [1, '#22454b'],
  ]);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 1280, 560);
  brushWork(ctx, { x: 0, y: 0, w: 1280, h: 560 }, 331, '#8fc0b6', 54, 0.045);
  // A faint damp bloom high on the wall, the way old lighthouse rooms wear.
  ctx.save();
  ctx.globalAlpha = 0.1;
  ctx.fillStyle = radial(ctx, 430, 120, 260, 'rgba(120,160,150,0.7)');
  ctx.fillRect(0, 0, 900, 400);
  ctx.restore();

  // Wainscot and its panels.
  const wain = linear(ctx, 0, 500, 0, 560, [
    [0, '#2a201a'],
    [1, '#191310'],
  ]);
  ctx.fillStyle = wain;
  ctx.fillRect(0, 500, 1280, 60);
  ctx.strokeStyle = 'rgba(232,191,114,0.10)';
  ctx.lineWidth = 1.5;
  for (let x = 30; x < 1280; x += 118) {
    roundRect(ctx, x, 512, 96, 36, 3);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.moveTo(0, 501);
  ctx.lineTo(1280, 501);
  ctx.stroke();

  // A brass rail for the oil hook and the old barometer.
  ctx.strokeStyle = 'rgba(200,160,90,0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(70, 236);
  ctx.quadraticCurveTo(150, 228, 236, 236);
  ctx.stroke();
  ctx.fillStyle = 'rgba(20,15,12,0.9)';
  ctx.beginPath();
  ctx.arc(152, 300, 26, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(232,191,114,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(152, 300, 26, 0, TAU);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(152, 300, 18, 0.6, 4.4);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(232,191,114,0.75)';
  ctx.beginPath();
  ctx.moveTo(152, 300);
  ctx.lineTo(162, 288);
  ctx.stroke();
}

function drawFloor(ctx, t) {
  const floor = linear(ctx, 0, 540, 0, 720, [
    [0, '#463123'],
    [0.5, '#553b2b'],
    [1, '#2b1d15'],
  ]);
  ctx.fillStyle = floor;
  ctx.fillRect(0, 540, 1280, 180);
  // Planks running to the vanishing point.
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 540, 1280, 180);
  ctx.clip();
  const vp = { x: 640, y: 512 };
  ctx.strokeStyle = 'rgba(12,8,6,0.5)';
  ctx.lineWidth = 2;
  for (let i = -9; i <= 9; i += 1) {
    const bx = 640 + i * 92;
    ctx.beginPath();
    ctx.moveTo(vp.x, vp.y);
    ctx.lineTo(bx + i * 30, 760);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,210,150,0.06)';
  ctx.lineWidth = 6;
  for (let i = -8; i <= 8; i += 1) {
    const bx = 640 + i * 92;
    ctx.beginPath();
    ctx.moveTo(vp.x, vp.y);
    ctx.lineTo(bx + i * 30 + 4, 760);
    ctx.stroke();
  }
  // Cross seams catch the window light.
  for (let y = 566; y < 740; y += 34) {
    const k = (y - 540) / 180;
    ctx.strokeStyle = 'rgba(10,7,5,0.35)';
    ctx.lineWidth = 1 + k * 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  brushWork(ctx, { x: 0, y: 540, w: 1280, h: 180 }, 778, '#d09a5c', 26, 0.04);
  // Wet sheen: the window's cold reflection and the sconce's warm pool.
  ctx.fillStyle = linear(ctx, 0, 540, 0, 720, [
    [0, 'rgba(150,205,215,0.10)'],
    [1, 'rgba(150,205,215,0)'],
  ]);
  ctx.beginPath();
  ctx.moveTo(830, 540);
  ctx.lineTo(1190, 540);
  ctx.lineTo(1130, 720);
  ctx.lineTo(690, 720);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = radial(ctx, 250, 640, 190, 'rgba(255,186,96,0.10)');
  ctx.beginPath();
  ctx.ellipse(250, 650, 210, 54, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawRug(ctx, t) {
  ctx.save();
  ctx.translate(560, 642);
  const colors = ['#5f3a32', '#8a5442', '#3f5651', '#8a5442', '#5f3a32'];
  for (let i = colors.length - 1; i >= 0; i -= 1) {
    ctx.fillStyle = colors[i];
    ctx.beginPath();
    ctx.ellipse(0, 0, 270 - i * 36, 60 - i * 7.4, 0, 0, TAU);
    ctx.fill();
  }
  // Braided dashes around the outer ring.
  ctx.strokeStyle = 'rgba(232,208,160,0.18)';
  ctx.lineWidth = 1.4;
  for (let k = 0; k < 46; k += 1) {
    const a = (k / 46) * TAU;
    ctx.beginPath();
    ctx.ellipse(Math.cos(a) * 240, Math.sin(a) * 52, 8, 3.4, a, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(8,10,10,0.18)';
  ctx.beginPath();
  ctx.ellipse(0, 12, 236, 40, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawWindow(ctx, state, t) {
  const lit = state.flags.lampLit;
  // The arch, cut into the plaster.
  const arch = new Path2D();
  arch.moveTo(812, 512);
  arch.lineTo(812, 206);
  arch.quadraticCurveTo(812, 112, 1000, 96);
  arch.quadraticCurveTo(1188, 112, 1188, 206);
  arch.lineTo(1188, 512);
  arch.closePath();

  ctx.save();
  ctx.fillStyle = '#0a1519';
  ctx.fill(arch);
  ctx.clip(arch);
  // Storm sky.
  const sky = linear(ctx, 0, 96, 0, 420, [
    [0, '#152c3a'],
    [0.45, '#2d5566'],
    [0.72, '#5d8695'],
    [0.8, '#7b9aa0'],
    [1, '#16313a'],
  ]);
  ctx.fillStyle = sky;
  ctx.fillRect(812, 96, 380, 420);
  // A faint break in the weather behind the ship, the only warm note in the sky.
  ctx.fillStyle = radial(ctx, 1110, 300, 220, 'rgba(190,210,200,0.20)');
  ctx.fillRect(812, 96, 380, 420);
  // Clouds: layered storm masses with dark underbellies and pale torn edges.
  const r = rng(20261206);
  for (let m = 0; m < 7; m += 1) {
    const bx = 700 + r() * 520;
    const by = 120 + r() * 180;
    const scale = 0.7 + r() * 0.9;
    for (let i = 0; i < 5; i += 1) {
      const cx = bx + (i - 2) * 44 * scale + Math.sin(t * 0.03 + m) * 5;
      const cy = by + Math.sin(i * 1.7 + m) * 12;
      const rw = (70 + r() * 90) * scale;
      const rh = (26 + r() * 34) * scale;
      const g = ctx.createLinearGradient(0, cy - rh, 0, cy + rh);
      g.addColorStop(0, `rgba(${86 + Math.floor(r() * 30)},${112 + Math.floor(r() * 24)},${124 + Math.floor(r() * 18)},0.30)`);
      g.addColorStop(0.55, `rgba(26,44,55,0.55)`);
      g.addColorStop(1, `rgba(8,18,24,0.65)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rw, rh, -0.05 + r() * 0.1, 0, TAU);
      ctx.fill();
    }
    // A thin pale rim on the top of each mass.
    ctx.strokeStyle = 'rgba(170,200,205,0.10)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(bx, by - 22 * scale, 120 * scale, 30 * scale, 0, Math.PI * 1.05, Math.PI * 1.9);
    ctx.stroke();
  }
  // Sea: choppy bands, whitecaps and the lamps' reflections running toward us.
  const horizon = 392;
  const sea = linear(ctx, 0, horizon, 0, 512, [
    [0, '#5b8b93'],
    [0.25, '#33606c'],
    [1, '#102830'],
  ]);
  ctx.fillStyle = sea;
  ctx.fillRect(812, horizon, 380, 120);
  ctx.strokeStyle = 'rgba(214,238,236,0.45)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(812, horizon + 0.5);
  ctx.lineTo(1188, horizon + 0.5);
  ctx.stroke();
  // A low band of spray hanging over the water.
  ctx.fillStyle = 'rgba(180,205,205,0.10)';
  ctx.fillRect(812, horizon + 2, 380, 16);
  const seaR = rng(4477);
  for (let i = 0; i < 40; i += 1) {
    const y = horizon + 8 + seaR() * 100;
    const x = 816 + seaR() * 360;
    const w = 12 + seaR() * 46;
    const k = (y - horizon) / 110;
    ctx.strokeStyle = `rgba(190,225,225,${0.06 + k * 0.18})`;
    ctx.lineWidth = 0.8 + k * 2.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w * 0.35, y - 2 - k * 3, x + w * 0.7, y + 1);
    ctx.quadraticCurveTo(x + w * 0.85, y - 1, x + w, y + 0.5);
    ctx.stroke();
    if (k > 0.45 && seaR() > 0.55) {
      ctx.fillStyle = `rgba(225,240,238,${0.10 + k * 0.16})`;
      ctx.beginPath();
      ctx.ellipse(x + w * 0.5, y - 1, w * 0.22, 1.2 + k * 1.2, 0, 0, TAU);
      ctx.fill();
    }
  }
  // Reflections: a long pale ladder under the far lighthouse, a warm shiver under the ship.
  ctx.strokeStyle = 'rgba(240,230,190,0.20)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i += 1) {
    const y = horizon + 8 + i * 8;
    const w = 14 - i * 1.2;
    ctx.beginPath();
    ctx.moveTo(886 - w / 2, y);
    ctx.lineTo(886 + w / 2, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,196,110,0.24)';
  for (let i = 0; i < 5; i += 1) {
    const y = horizon + 10 + i * 9;
    const w = 8 - i * 0.8;
    ctx.beginPath();
    ctx.moveTo(1086 - w / 2, y);
    ctx.lineTo(1086 + w / 2, y);
    ctx.stroke();
  }
  // Cliffs and the far lighthouse, a sister light across the water.
  ctx.fillStyle = '#0b1f26';
  ctx.beginPath();
  ctx.moveTo(812, 398);
  ctx.lineTo(838, 384);
  ctx.lineTo(852, 388);
  ctx.lineTo(872, 370);
  ctx.lineTo(896, 378);
  ctx.lineTo(912, 392);
  ctx.lineTo(934, 398);
  ctx.lineTo(946, 414);
  ctx.lineTo(930, 422);
  ctx.lineTo(812, 440);
  ctx.closePath();
  ctx.fill();
  // Spray breaking at the foot of the rock.
  ctx.fillStyle = 'rgba(210,230,228,0.18)';
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.ellipse(866 + i * 10, 414 + (i % 2) * 3, 12 - i, 3, 0.1, 0, TAU);
    ctx.fill();
  }
  // The tower: white bands, a red cap, one warm eye.
  ctx.fillStyle = '#c3d1cc';
  ctx.fillRect(878, 350, 9, 26);
  ctx.fillStyle = '#8a4a3c';
  ctx.fillRect(878, 356, 9, 4);
  ctx.fillRect(878, 364, 9, 4);
  ctx.fillStyle = '#1d2a2c';
  ctx.fillRect(876, 344, 13, 7);
  ctx.fillStyle = '#ffe1a0';
  ctx.beginPath();
  ctx.arc(882.5, 348, 2.4, 0, TAU);
  ctx.fill();
  // Its glow and slow sweep across the water.
  ctx.fillStyle = 'rgba(255,214,140,0.14)';
  ctx.beginPath();
  ctx.arc(882.5, 348, 18, 0, TAU);
  ctx.fill();
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = 'rgba(255,220,150,0.06)';
  ctx.beginPath();
  ctx.moveTo(882, 348);
  ctx.lineTo(760, 330 + Math.sin(t * 0.3) * 30);
  ctx.lineTo(760, 366 + Math.sin(t * 0.3) * 30);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // The Gray Heron: a small coaster, mast and one warm lamp, rolling with the swell.
  const shipX = 1084 + Math.sin(t * 0.18) * 4;
  const shipY = 398 + Math.sin(t * 0.6) * 2.5;
  const tilt = Math.sin(t * 0.6) * 0.05 + 0.04;
  ctx.save();
  ctx.translate(shipX, shipY);
  ctx.rotate(tilt);
  if (lit) {
    // Seen from the lit tower, the coaster is closer and wears a warm rim.
    ctx.scale(1.14, 1.14);
    ctx.strokeStyle = 'rgba(255,206,132,0.40)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-40, -1);
    ctx.lineTo(39, -1);
    ctx.stroke();
    // A wake trailing to the right: she is coming about for harbour.
    ctx.strokeStyle = 'rgba(220,238,236,0.30)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(30, 12);
    ctx.quadraticCurveTo(64, 16, 96, 10);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(220,238,236,0.16)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(34, 17);
    ctx.quadraticCurveTo(66, 21, 104, 15);
    ctx.stroke();
  }
  ctx.fillStyle = '#08171c';
  ctx.beginPath();
  ctx.moveTo(-38, 0);
  ctx.lineTo(38, 0);
  ctx.lineTo(30, 13);
  ctx.lineTo(20, 15);
  ctx.lineTo(-24, 15);
  ctx.lineTo(-31, 11);
  ctx.closePath();
  ctx.fill();
  // Cabin and gunwale highlight.
  ctx.fillStyle = '#122a31';
  ctx.fillRect(-10, -7, 22, 8);
  ctx.strokeStyle = 'rgba(190,220,220,0.30)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-36, 0.5);
  ctx.lineTo(36, 0.5);
  ctx.stroke();
  // Mast, boom and a scrap of sail.
  ctx.strokeStyle = '#0a1a20';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(4, -6);
  ctx.lineTo(4, -42);
  ctx.moveTo(4, -32);
  ctx.lineTo(-18, -20);
  ctx.stroke();
  ctx.fillStyle = 'rgba(180,196,190,0.16)';
  ctx.beginPath();
  ctx.moveTo(4, -38);
  ctx.lineTo(4, -14);
  ctx.quadraticCurveTo(-12, -22, 4, -38);
  ctx.fill();
  // The lamp at the masthead, and its halo in the rain.
  const blink = 0.35 + 0.65 * Math.max(0, Math.sin(t * 1.9 + 1.2));
  ctx.fillStyle = `rgba(255,196,110,${0.35 + blink * 0.65})`;
  ctx.beginPath();
  ctx.arc(4, -44, 2.8, 0, TAU);
  ctx.fill();
  ctx.fillStyle = `rgba(255,196,110,${0.10 * blink})`;
  ctx.beginPath();
  ctx.arc(4, -44, 16, 0, TAU);
  ctx.fill();
  ctx.restore();

  // Rain: wind-blown threads in three depths, then beads and runnels on the glass.
  const rainR = rng(5511);
  ctx.save();
  ctx.lineCap = 'round';
  for (let band = 0; band < 3; band += 1) {
    const count = band === 0 ? 60 : band === 1 ? 42 : 22;
    const speedBase = 90 + band * 60;
    ctx.lineWidth = 0.6 + band * 0.8;
    for (let i = 0; i < count; i += 1) {
      const x = 800 + rainR() * 400;
      const speed = speedBase + rainR() * 120;
      const y = 90 + ((rainR() * 430 + t * speed) % 430);
      const len = 7 + band * 7 + rainR() * (10 + band * 8);
      ctx.strokeStyle = `rgba(196,228,238,${0.10 + band * 0.10 + rainR() * 0.12})`;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - len * 0.28, y + len);
      ctx.stroke();
    }
  }
  // Two heavier threads that catch the eye, close to the glass.
  ctx.strokeStyle = 'rgba(220,238,242,0.30)';
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 6; i += 1) {
    const x = 820 + rainR() * 360;
    const y = 120 + ((rainR() * 380 + t * 260) % 380);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 8, y + 34);
    ctx.stroke();
  }
  ctx.restore();
  ctx.globalAlpha = 1;
  for (let i = 0; i < 34; i += 1) {
    const x = 816 + rainR() * 372;
    const y = 120 + rainR() * 380;
    const rr = 1 + rainR() * 3.4;
    ctx.fillStyle = `rgba(210,236,240,${0.08 + rainR() * 0.12})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rr, rr * 1.3, 0, 0, TAU);
    ctx.fill();
  }
  // Condensation runnels down the inside of the panes.
  for (let i = 0; i < 7; i += 1) {
    const x = 822 + rainR() * 356;
    const y = 150 + rainR() * 260;
    const len = 26 + rainR() * 70;
    const g = ctx.createLinearGradient(0, y, 0, y + len);
    g.addColorStop(0, 'rgba(210,235,238,0.16)');
    g.addColorStop(1, 'rgba(210,235,238,0)');
    ctx.strokeStyle = g;
    ctx.lineWidth = 1.2 + rainR() * 1.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 2, y + len * 0.5, x + 1, y + len);
    ctx.stroke();
    ctx.fillStyle = 'rgba(220,240,242,0.20)';
    ctx.beginPath();
    ctx.ellipse(x + 1, y + len, 2.2, 3.2, 0, 0, TAU);
    ctx.fill();
  }
  // Glass reflection of the warm room, a soft diagonal sheen.
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = linear(ctx, 820, 120, 1010, 500, [
    [0, 'rgba(255,220,170,0.9)'],
    [0.5, 'rgba(255,220,170,0.1)'],
    [1, 'rgba(255,220,170,0)'],
  ]);
  ctx.beginPath();
  ctx.moveTo(830, 96);
  ctx.lineTo(920, 96);
  ctx.lineTo(860, 512);
  ctx.lineTo(820, 512);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;

  // When the lamp is lit, the glass warms and the sea outside takes the beam.
  if (lit) {
    ctx.fillStyle = radial(ctx, 1000, 330, 260, 'rgba(255,190,100,0.34)');
    ctx.fillRect(812, 96, 380, 420);
    ctx.strokeStyle = 'rgba(255,208,140,0.55)';
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(1188, 300 + Math.sin(t * 0.5) * 30);
    ctx.lineTo(812, 350 + Math.sin(t * 0.5) * 10);
    ctx.stroke();
  }
  ctx.restore();

  // The window's own timber: heavy, dark, a little wet.
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 22;
  ctx.stroke(arch);
  ctx.strokeStyle = '#241a14';
  ctx.lineWidth = 16;
  ctx.stroke(arch);
  ctx.strokeStyle = 'rgba(214,170,110,0.30)';
  ctx.lineWidth = 2;
  ctx.stroke(arch);
  ctx.strokeStyle = '#2c2019';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(1000, 100);
  ctx.lineTo(1000, 512);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(812, 300);
  ctx.lineTo(1188, 300);
  ctx.moveTo(812, 414);
  ctx.lineTo(1188, 414);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(214,170,110,0.22)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(996, 100);
  ctx.lineTo(996, 512);
  ctx.moveTo(812, 296);
  ctx.lineTo(1188, 296);
  ctx.stroke();

  // Sill, and a brass spyglass left on it.
  ctx.fillStyle = '#2b1f18';
  ctx.fillRect(800, 512, 400, 20);
  ctx.strokeStyle = 'rgba(232,191,114,0.25)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(802, 514);
  ctx.lineTo(1198, 514);
  ctx.stroke();
  ctx.save();
  ctx.translate(1084, 506);
  ctx.rotate(-0.08);
  ctx.fillStyle = '#8a6a34';
  roundRect(ctx, -34, -5, 68, 10, 4);
  ctx.fill();
  ctx.fillStyle = '#c9a45e';
  roundRect(ctx, 18, -7, 14, 14, 3);
  ctx.fill();
  ctx.restore();

  caps(ctx, 'N  ·  W', 1148, 548, 11, 'rgba(232,191,114,0.55)', 2);
}

function drawSconce(ctx, t) {
  const x = 92;
  const y = 300;
  const flicker = 0.86 + Math.sin(t * 7.3) * 0.06 + Math.sin(t * 11.1) * 0.04;
  ctx.save();
  // Bracket.
  ctx.strokeStyle = '#3a2a1c';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x, y + 26);
  ctx.lineTo(x + 20, y + 6);
  ctx.stroke();
  ctx.fillStyle = '#7b5c30';
  ctx.beginPath();
  ctx.ellipse(x + 24, y + 2, 16, 7, -0.3, 0, TAU);
  ctx.fill();
  // Flame.
  const g = ctx.createRadialGradient(x + 24, y - 4, 1, x + 24, y - 4, 48 * flicker);
  g.addColorStop(0, 'rgba(255,240,200,0.95)');
  g.addColorStop(0.28, 'rgba(255,186,92,0.55)');
  g.addColorStop(1, 'rgba(255,150,60,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x + 24, y - 4, 48 * flicker, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#ffe9b0';
  ctx.beginPath();
  ctx.moveTo(x + 24, y - 22 * flicker);
  ctx.quadraticCurveTo(x + 32, y - 4, x + 24, y + 2);
  ctx.quadraticCurveTo(x + 16, y - 4, x + 24, y - 22 * flicker);
  ctx.fill();
  // The pool it throws on the wall and locker.
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = radial(ctx, x + 60, y + 30, 230, 'rgba(255,180,90,0.30)');
  ctx.fillRect(0, 60, 380, 520);
  ctx.restore();
}

function drawChart(ctx) {
  ctx.save();
  ctx.translate(180, 120);
  ctx.fillStyle = '#2b2018';
  roundRect(ctx, 0, 0, 140, 96, 3);
  ctx.fill();
  ctx.strokeStyle = 'rgba(232,191,114,0.35)';
  ctx.lineWidth = 2;
  roundRect(ctx, 4, 4, 132, 88, 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(214,198,162,0.38)';
  roundRect(ctx, 10, 10, 120, 76, 1);
  ctx.fill();
  // A faint sea wash over the chart.
  ctx.fillStyle = 'rgba(110,140,132,0.16)';
  ctx.fillRect(10, 40, 120, 46);
  // Coastline, soundings and a compass rose.
  ctx.strokeStyle = 'rgba(42,64,58,0.85)';
  ctx.lineWidth = 1.6;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(16, 62);
  ctx.quadraticCurveTo(44, 40, 62, 46);
  ctx.quadraticCurveTo(82, 54, 96, 30);
  ctx.quadraticCurveTo(108, 16, 126, 22);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(100, 64, 12, 0, TAU);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(100, 52);
  ctx.lineTo(104, 64);
  ctx.lineTo(100, 76);
  ctx.lineTo(96, 64);
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = 'rgba(42,64,58,0.7)';
  for (let i = 0; i < 12; i += 1) {
    ctx.fillRect(20 + i * 9, 70 + (i % 3) * 4, 2, 1.4);
  }
  // A tiny outbound ship and its dotted course.
  ctx.fillStyle = 'rgba(42,64,58,0.9)';
  ctx.beginPath();
  ctx.moveTo(30, 34);
  ctx.lineTo(38, 34);
  ctx.lineTo(36, 38);
  ctx.lineTo(32, 38);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(42,64,58,0.5)';
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 3]);
  ctx.beginPath();
  ctx.moveTo(34, 33);
  ctx.quadraticCurveTo(54, 24, 92, 28);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

export function drawDust(ctx, t) {
  const r = rng(8821);
  ctx.save();
  for (let i = 0; i < 54; i += 1) {
    const baseX = 760 + r() * 420;
    const baseY = 150 + r() * 380;
    const drift = Math.sin(t * (0.2 + r() * 0.3) + i) * 14;
    const rise = (t * (3 + r() * 6)) % 60;
    const x = baseX + drift;
    const y = baseY - rise;
    const a = 0.05 + r() * 0.12;
    ctx.fillStyle = `rgba(255,226,180,${a})`;
    ctx.beginPath();
    ctx.arc(x, y, 0.7 + r() * 1.5, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}
