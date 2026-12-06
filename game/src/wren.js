// Wren, the lamplighter: a silhouette in an oilskin coat, walking the room.
import { TAU, clamp, linear, radial } from './util.js';
import { roundRect } from './art.js';

export function drawWren(ctx, state, t) {
  const x = state.walk.x;
  const feet = 604;
  const phase = state.walk.phase;
  const stride = state.walk.moving ? Math.sin(phase) * 7 : 0;
  const bob = state.walk.moving ? Math.abs(Math.sin(phase)) * 3 : Math.sin(t * 1.1) * 0.8;

  ctx.save();
  // Shadow, always under her.
  ctx.fillStyle = 'rgba(4,8,8,0.48)';
  ctx.beginPath();
  ctx.ellipse(x, feet, 52, 10, 0, 0, TAU);
  ctx.fill();

  // Boots, with a stride when she walks.
  ctx.fillStyle = '#201812';
  roundRect(ctx, x - 30 + stride, feet - 30, 24, 30, 5);
  ctx.fill();
  roundRect(ctx, x + 6 - stride, feet - 30, 24, 30, 5);
  ctx.fill();
  ctx.fillStyle = 'rgba(232,191,114,0.14)';
  ctx.fillRect(x - 28 + stride, feet - 28, 3, 22);

  // The oilskin coat.
  const coat = linear(ctx, x - 50, feet - 170, x + 48, feet - 20, [
    [0, '#f0bc56'],
    [0.5, '#d99b34'],
    [1, '#8f5a1c'],
  ]);
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(x - 30, feet - 172 + bob);
  ctx.quadraticCurveTo(x - 46, feet - 120, x - 50, feet - 62 + bob);
  ctx.quadraticCurveTo(x - 24, feet - 54, x, feet - 56 + bob);
  ctx.quadraticCurveTo(x + 26, feet - 54, x + 50, feet - 62 + bob);
  ctx.quadraticCurveTo(x + 46, feet - 120, x + 30, feet - 172 + bob);
  ctx.closePath();
  ctx.fill();

  // Wet-oilskin sheen down the lit side of the coat.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 30, feet - 172 + bob);
  ctx.quadraticCurveTo(x - 46, feet - 120, x - 50, feet - 62 + bob);
  ctx.quadraticCurveTo(x - 30, feet - 58, x - 20, feet - 58 + bob);
  ctx.quadraticCurveTo(x - 26, feet - 118, x - 12, feet - 168 + bob);
  ctx.closePath();
  const sheen = ctx.createLinearGradient(x - 46, feet - 160, x - 16, feet - 80);
  sheen.addColorStop(0, 'rgba(255,238,190,0.34)');
  sheen.addColorStop(1, 'rgba(255,238,190,0)');
  ctx.fillStyle = sheen;
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(96,52,16,0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 18, feet - 150 + bob);
  ctx.quadraticCurveTo(x - 26, feet - 110, x - 28, feet - 70 + bob);
  ctx.moveTo(x + 18, feet - 150 + bob);
  ctx.quadraticCurveTo(x + 26, feet - 110, x + 28, feet - 70 + bob);
  ctx.stroke();
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(x - 42, feet - 104 + bob, 84, 9);
  ctx.fillStyle = '#c9a45e';
  roundRect(ctx, x - 5, feet - 105 + bob, 12, 11, 2);
  ctx.fill();

  // The satchel, slung across her back.
  ctx.strokeStyle = '#59371f';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x - 22, feet - 168 + bob);
  ctx.lineTo(x + 24, feet - 84 + bob);
  ctx.stroke();
  ctx.fillStyle = '#4b2f1b';
  roundRect(ctx, x + 18, feet - 92 + bob, 30, 26, 5);
  ctx.fill();
  ctx.strokeStyle = 'rgba(232,191,114,0.35)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x + 22, feet - 86 + bob);
  ctx.lineTo(x + 44, feet - 86 + bob);
  ctx.stroke();

  // Collar and head.
  ctx.fillStyle = '#b47a28';
  ctx.beginPath();
  ctx.ellipse(x, feet - 176 + bob, 33, 13, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#e8b48e';
  ctx.beginPath();
  ctx.ellipse(x + 2, feet - 202 + bob, 24, 25, 0, 0, TAU);
  ctx.fill();
  // Hair, tied back: dark curls against the warm light.
  ctx.fillStyle = '#2a1a14';
  ctx.beginPath();
  ctx.arc(x - 3, feet - 208 + bob, 25, Math.PI * 0.62, Math.PI * 2.12);
  ctx.quadraticCurveTo(x - 22, feet - 186 + bob, x - 18, feet - 172 + bob);
  ctx.quadraticCurveTo(x - 10, feet - 184 + bob, x - 6, feet - 190 + bob);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x - 20, feet - 210 + bob, 8, 0, TAU);
  ctx.fill();
  // A few loose curls.
  ctx.strokeStyle = '#2a1a14';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 22, feet - 196 + bob);
  ctx.quadraticCurveTo(x - 30, feet - 188 + bob, x - 24, feet - 180 + bob);
  ctx.moveTo(x + 14, feet - 220 + bob);
  ctx.quadraticCurveTo(x + 24, feet - 212 + bob, x + 20, feet - 202 + bob);
  ctx.stroke();
  // Profile: a small nose and chin, facing the lamp.
  ctx.fillStyle = '#e8b48e';
  ctx.beginPath();
  ctx.moveTo(x + 23, feet - 206 + bob);
  ctx.quadraticCurveTo(x + 31, feet - 202 + bob, x + 23, feet - 197 + bob);
  ctx.quadraticCurveTo(x + 27, feet - 191 + bob, x + 18, feet - 186 + bob);
  ctx.closePath();
  ctx.fill();
  // Ear and a single earring.
  ctx.fillStyle = '#d9a47e';
  ctx.beginPath();
  ctx.arc(x - 8, feet - 199 + bob, 5, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#e8bf72';
  ctx.beginPath();
  ctx.arc(x - 8, feet - 191 + bob, 2.1, 0, TAU);
  ctx.fill();
  // Face details: brow, eye, cheek and a closed, quiet mouth.
  ctx.strokeStyle = 'rgba(70,40,30,0.75)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x + 10, feet - 209 + bob);
  ctx.quadraticCurveTo(x + 17, feet - 211 + bob, x + 21, feet - 208 + bob);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(35,20,16,0.9)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(x + 12, feet - 204 + bob);
  ctx.quadraticCurveTo(x + 17, feet - 206 + bob, x + 21, feet - 203 + bob);
  ctx.stroke();
  ctx.fillStyle = 'rgba(35,20,16,0.95)';
  ctx.beginPath();
  ctx.ellipse(x + 17, feet - 204.5 + bob, 1.7, 1.5, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(214,130,100,0.22)';
  ctx.beginPath();
  ctx.ellipse(x + 14, feet - 194 + bob, 6, 4, -0.2, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(150,76,62,0.8)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x + 18, feet - 190 + bob);
  ctx.quadraticCurveTo(x + 21, feet - 189 + bob, x + 23, feet - 191 + bob);
  ctx.stroke();

  // Arm: a proper sleeve, cuff and hand resting on the satchel strap.
  ctx.save();
  ctx.strokeStyle = '#b47a28';
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 27, feet - 166 + bob);
  ctx.quadraticCurveTo(x + 44, feet - 138 + bob, x + 36, feet - 112 + bob);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,226,160,0.22)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 24, feet - 162 + bob);
  ctx.quadraticCurveTo(x + 38, feet - 138 + bob, x + 31, feet - 116 + bob);
  ctx.stroke();
  ctx.strokeStyle = '#4a3018';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + 33, feet - 116 + bob);
  ctx.lineTo(x + 38, feet - 112 + bob);
  ctx.stroke();
  // The hand, with three small fingers curled over the strap.
  ctx.fillStyle = '#e8b48e';
  ctx.beginPath();
  ctx.ellipse(x + 36, feet - 105 + bob, 7.5, 6, -0.4, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(150,96,66,0.6)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(x + 38, feet - 109 + bob);
  ctx.lineTo(x + 41, feet - 104 + bob);
  ctx.moveTo(x + 35, feet - 110 + bob);
  ctx.lineTo(x + 38, feet - 104 + bob);
  ctx.stroke();
  ctx.restore();

  // Rim light: warm from the sconce on her left, cold from the window on her right.
  ctx.strokeStyle = 'rgba(255,208,132,0.62)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x - 30, feet - 172 + bob);
  ctx.quadraticCurveTo(x - 46, feet - 120, x - 50, feet - 62 + bob);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(150,205,220,0.34)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 30, feet - 172 + bob);
  ctx.quadraticCurveTo(x + 46, feet - 120, x + 50, feet - 62 + bob);
  ctx.stroke();

  // A breath of warm air where she stands.
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = radial(ctx, x, feet - 150, 110, 'rgba(255,190,110,0.22)');
  ctx.fillRect(x - 120, feet - 260, 240, 260);
  ctx.restore();
}
