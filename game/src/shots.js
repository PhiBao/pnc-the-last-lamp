// Deterministic scenes for the four handed-in screenshots (?shot=cover|locker|lamp|win).
import { createState, addItem, say } from './state.js';

export const SHOTS = ['cover', 'locker', 'lamp', 'win'];

export function applyShot(state, name) {
  state.frozen = true;
  state.flags.hints = false;
  state.walk.moving = false;
  state.pending = null;

  if (name === 'cover') {
    state.shotTime = 2.2;
    state.flags.hints = true;
    state.inventory = ['key', 'matches'];
    state.dialogue = { speaker: 'PIP', text: "Storm's coming, Wren. The Gray Heron is still out past the point." };
    state.walk.x = 486;
    state.pointer = { x: 770, y: 548, inside: true };
    state.hover = null;
    return;
  }

  if (name === 'locker') {
    state.shotTime = 3.4;
    state.flags.lockerUnlocked = true;
    state.flags.oilTaken = false;
    state.inventory = ['key', 'matches'];
    state.dialogue = { speaker: 'WREN', text: 'The padlock gives. One full flask of whale oil — the last one.' };
    state.walk.x = 356;
    state.pointer = { x: 286, y: 424, inside: true };
    state.hover = 'locker';
    return;
  }

  if (name === 'lamp') {
    state.shotTime = 5.1;
    state.flags.lockerUnlocked = true;
    state.flags.oilTaken = true;
    state.flags.oilPoured = true;
    state.inventory = ['key', 'matches', 'oil'];
    state.selected = 'matches';
    state.dialogue = { speaker: 'WREN', text: 'The reservoir is full. One match is all it needs.' };
    state.walk.x = 552;
    state.pointer = { x: 700, y: 486, inside: true };
    state.hover = 'lamp';
    return;
  }

  if (name === 'win') {
    state.shotTime = 7.3;
    state.flags.lockerUnlocked = true;
    state.flags.oilTaken = true;
    state.flags.oilPoured = true;
    state.flags.lampLit = true;
    state.flags.won = true;
    state.winAt = -3;
    state.glow = 1;
    state.inventory = ['key', 'matches', 'oil'];
    state.dialogue = { speaker: 'PIP', text: 'There! The Gray Heron sees us!' };
    state.walk.x = 742;
    state.pointer = { x: 880, y: 420, inside: true };
    state.hover = 'window';
    return;
  }

  // Unknown name: the opening scene, as a safe default.
  state.shotTime = 2.2;
  state.flags.hints = true;
}
