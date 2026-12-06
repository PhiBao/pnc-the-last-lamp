// The green locker by the door: padlock, vents, and the last flask of oil.
import { TAU, linear, radial } from './util.js';
import { caps, roundRect } from './art.js';

export function drawLocker(ctx, state) {
  const open = state.flags.lockerUnlocked;
  const hasOil = !state.flags.oilTaken;
  const x = 136;
  const y = 268;
  const w = 184;
  const h = 298;

  ctx.save();
  // Shadow and feet.
  ctx.fillStyle = 'rgba(6,10,10,0.45)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, 574, 108, 16, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#12100c';
  ctx.fillRect(x + 14, 558, 26, 18);
  ctx.fillRect(x + w - 40, 558, 26, 18);

  // The body, painted steel gone soft with salt air.
  const body = linear(ctx, x, y, x + w, y + h, [
    [0, '#41604f'],
    [0.4, '#33503f'],
    [1, '#22382e'],
  ]);
  ctx.fillStyle = body;
  roundRect(ctx, x, y, w, h, 6);
  ctx.fill();
  ctx.strokeStyle = 'rgba(8,14,12,0.8)';
  ctx.lineWidth = 3;
  ctx.stroke();
  // Sconce warm on the left edge, window cold on the right.
  ctx.strokeStyle = 'rgba(255,198,116,0.42)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 2, y + 16);
  ctx.lineTo(x + 2, y + h - 18);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(140,196,214,0.28)';
  ctx.beginPath();
  ctx.moveTo(x + w - 2, y + 20);
  ctx.lineTo(x + w - 2, y + h - 22);
  ctx.stroke();

  // Top lip and rivet rows.
  ctx.fillStyle = '#2a4236';
  roundRect(ctx, x - 4, y - 8, w + 8, 14, 4);
  ctx.fill();
  ctx.strokeStyle = 'rgba(190,170,120,0.22)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 6; i += 1) {
    ctx.beginPath();
    ctx.arc(x + 14 + i * 31, y + 12, 2.2, 0, TAU);
    ctx.stroke();
  }

  // Door seam and vents.
  ctx.strokeStyle = 'rgba(10,18,14,0.75)';
  ctx.lineWidth = 2;
  roundRect(ctx, x + 12, y + 26, w - 24, h - 40, 3);
  ctx.stroke();
  ctx.fillStyle = 'rgba(8,14,11,0.55)';
  for (let i = 0; i < 5; i += 1) {
    roundRect(ctx, x + 26, y + 48 + i * 12, 58, 4, 2);
    ctx.fill();
  }
  caps(ctx, 'OIL · TACKLE', x + 26, y + 128, 9, 'rgba(232,214,170,0.55)', 1.6);

  // Hinges on the left edge.
  ctx.fillStyle = '#6b5530';
  ctx.fillRect(x - 2, y + 50, 10, 22);
  ctx.fillRect(x - 2, y + h - 82, 10, 22);

  if (!open) {
    // Handle and padlock, the latch this story turns on.
    ctx.fillStyle = '#8a6a34';
    roundRect(ctx, x + w - 34, y + 150, 16, 30, 3);
    ctx.fill();
    ctx.strokeStyle = '#c9a45e';
    ctx.lineWidth = 1.4;
    roundRect(ctx, x + w - 34, y + 150, 16, 30, 3);
    ctx.stroke();
    ctx.strokeStyle = '#8f7444';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(x + w - 26, y + 142, 11, Math.PI, TAU);
    ctx.stroke();
    ctx.fillStyle = '#a88a4a';
    roundRect(ctx, x + w - 38, y + 138, 24, 22, 3);
    ctx.fill();
    ctx.strokeStyle = 'rgba(20,16,10,0.7)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(x + w - 26, y + 149, 2.6, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + w - 26, y + 151);
    ctx.lineTo(x + w - 26, y + 156);
    ctx.stroke();
  } else {
    // The door swung wide; inside, a shelf and the oil hook.
    const door = linear(ctx, x - 84, y + 18, x, y + h, [
      [0, '#3b5747'],
      [1, '#243b30'],
    ]);
    ctx.fillStyle = door;
    ctx.beginPath();
    ctx.moveTo(x + 4, y + 22);
    ctx.lineTo(x - 76, y + 40);
    ctx.lineTo(x - 70, y + h - 6);
    ctx.lineTo(x + 4, y + h - 26);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(8,14,12,0.8)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(200,180,130,0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 36, y + 34);
    ctx.lineTo(x - 32, y + h - 16);
    ctx.stroke();

    // Interior: a lit left wall, a dark back, shelves with real depth.
    const inside = linear(ctx, x + 10, y + 26, x + w - 10, y + h, [
      [0, '#33483b'],
      [0.35, '#1a2a23'],
      [1, '#080f0d'],
    ]);
    ctx.fillStyle = inside;
    ctx.fillRect(x + 10, y + 26, w - 20, h - 46);
    // The inner side walls.
    ctx.fillStyle = 'rgba(90,120,100,0.20)';
    ctx.beginPath();
    ctx.moveTo(x + 10, y + 30);
    ctx.lineTo(x + 26, y + 40);
    ctx.lineTo(x + 26, y + h - 24);
    ctx.lineTo(x + 10, y + h - 20);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.moveTo(x + w - 10, y + 30);
    ctx.lineTo(x + w - 26, y + 40);
    ctx.lineTo(x + w - 26, y + h - 24);
    ctx.lineTo(x + w - 10, y + h - 20);
    ctx.closePath();
    ctx.fill();
    // Shelves, with a shadow under each.
    for (const sy of [y + 176, y + 268]) {
      ctx.fillStyle = 'rgba(200,170,110,0.16)';
      ctx.fillRect(x + 12, sy, w - 24, 4);
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(x + 12, sy + 4, w - 24, 7);
    }
    // The open padlock, hanging from the hasp.
    ctx.strokeStyle = '#8f7444';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x + w - 26, y + 138, 8, -0.4, Math.PI * 1.15);
    ctx.stroke();
    ctx.fillStyle = '#a88a4a';
    roundRect(ctx, x + w - 36, y + 144, 20, 15, 3);
    ctx.fill();
    ctx.strokeStyle = 'rgba(20,16,10,0.7)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(x + w - 26, y + 151, 2.2, 0, TAU);
    ctx.stroke();

    // A coil of rope and the empty hook.
    ctx.strokeStyle = 'rgba(196,178,140,0.35)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.ellipse(x + 46, y + 208 + i * 7, 24 - i * 3, 9 - i * 2, 0.1, 0, TAU);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(220,200,160,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x + 128, y + 150, 7, Math.PI, TAU);
    ctx.stroke();

    if (hasOil) {
      // The whale-oil flask on the upper shelf, catching the sconce.
      const gx = x + 128;
      const gy = y + 202;
      // A soft glow so the pickup reads instantly in the dark locker.
      ctx.fillStyle = radial(ctx, gx, gy, 34, 'rgba(255,206,120,0.22)');
      ctx.beginPath();
      ctx.arc(gx, gy, 34, 0, TAU);
      ctx.fill();
      ctx.save();
      ctx.translate(gx, gy);
      ctx.scale(1.35, 1.35);
      ctx.fillStyle = 'rgba(232,170,70,0.35)';
      ctx.strokeStyle = '#f0cf88';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-4, -20);
      ctx.lineTo(4, -20);
      ctx.lineTo(4, -12);
      ctx.quadraticCurveTo(13, -2, 10, 10);
      ctx.quadraticCurveTo(5, 18, -4, 17);
      ctx.quadraticCurveTo(-13, 9, -9, -1);
      ctx.quadraticCurveTo(-5, -7, -4, -20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // The oil inside, and a bright meniscus.
      ctx.fillStyle = 'rgba(240,176,74,0.75)';
      ctx.beginPath();
      ctx.ellipse(0, 8, 7, 5.6, 0, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,236,190,0.9)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-6.5, 4.4);
      ctx.quadraticCurveTo(0, 2.2, 6.5, 4.4);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,244,210,0.95)';
      ctx.beginPath();
      ctx.arc(-3.5, -14.5, 1.4, 0, TAU);
      ctx.fill();
      ctx.restore();
      // Its little glint, so the eye finds it in the dark.
      const glint = 0.5 + Math.sin(state.time * 2.4) * 0.25;
      ctx.fillStyle = `rgba(255,232,170,${glint})`;
      ctx.beginPath();
      ctx.arc(gx + 9, gy - 12, 2.2, 0, TAU);
      ctx.fill();
    }
  }
  ctx.restore();
}
