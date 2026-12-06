// The story state: Wren's satchel, the room's flags, and every line of dialogue.
import { clamp } from './util.js';

export const ITEMS = {
  key: { id: 'key', name: 'Brass Key', hint: 'A small brass key from the harbour office.' },
  matches: { id: 'matches', name: 'Matches', hint: 'A tin of storm-proof matches.' },
  oil: { id: 'oil', name: 'Whale Oil', hint: 'A full flask of lamp oil.' },
};

// Every interactive thing in the room, its clickable box and where Wren stands to use it.
export const HOTSPOTS = [
  {
    id: 'locker',
    label: 'LOCKER',
    hint: 'Examine the locker',
    x: 128, y: 258, w: 200, h: 316,
    anchor: 356,
  },
  {
    id: 'lamp',
    label: 'GREAT LAMP',
    hint: 'Examine the great lamp',
    x: 548, y: 160, w: 196, h: 460,
    anchor: 552,
  },
  {
    id: 'window',
    label: 'WINDOW',
    hint: 'Look out of the window',
    x: 802, y: 66, w: 398, h: 428,
    anchor: 768,
  },
  {
    id: 'bird',
    label: 'PIP',
    hint: 'Talk to Pip',
    x: 348, y: 300, w: 112, h: 158,
    anchor: 468,
  },
];

export const START_LINE = {
  speaker: 'PIP',
  text: "Storm's coming, Wren. The Gray Heron is still out past the point.",
};

export function createState() {
  return {
    time: 0,
    frozen: false,
    inventory: ['key', 'matches'],
    selected: null,
    flags: {
      lockerUnlocked: false,
      oilTaken: false,
      oilPoured: false,
      lampLit: false,
      won: false,
      hints: true,
    },
    dialogue: { ...START_LINE },
    hover: null,
    pointer: { x: 660, y: 420, inside: false },
    walk: { x: 505, from: 505, to: 505, phase: 0, moving: false },
    pending: null,
    winAt: 0,
    glow: 0,
  };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function addItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

export function say(state, speaker, text) {
  state.dialogue = { speaker, text };
}

// Pip remembers what Wren has already done; the line changes with the puzzle.
export function pipLine(state) {
  const f = state.flags;
  if (f.lampLit) return 'I told you the tide would wait. Look at her come home.';
  if (f.oilPoured) return 'Now the flame, keeper! The wick is thirsty.';
  if (f.lockerUnlocked) return 'That smells like the good oil. Hurry, Wren.';
  if (hasItem(state, 'oil')) return 'You found the flask. The lamp first, the storm later.';
  return "Storm's coming, Wren. The Gray Heron is still out past the point.";
}

export function lampLine(state) {
  const f = state.flags;
  if (f.lampLit) return 'The lens is turning. Steady as a lighthouse should be.';
  if (f.oilPoured) {
    return state.selected === 'matches'
      ? 'One match, then. Keep your hand steady.'
      : 'The reservoir is full. One match is all it needs.';
  }
  if (state.selected === 'oil') return 'Tip it slow. The reservoir holds a whole night.';
  if (state.selected === 'matches') return 'A flame without oil would only smoke the glass.';
  return 'Dry as a bone. Not a drop left over from last night.';
}

export function lockerLine(state) {
  const f = state.flags;
  if (!f.lockerUnlocked) {
    return state.selected === 'key'
      ? null
      : 'Padlocked. The harbour office key should fit, if I can find it.';
  }
  if (!f.oilTaken) return 'The padlock gives. Inside: one full flask of whale oil.';
  return 'Rope, paraffin, and an empty hook where the oil was.';
}

export function windowLine(state) {
  if (state.flags.lampLit) return "She's turning for home. The Gray Heron sees the light.";
  return "The Gray Heron's out past the point, rolling hard. No light to steer by.";
}

// Apply one click on a hotspot, with whatever is selected in the satchel.
export function interact(state, id) {
  const f = state.flags;
  if (f.won && id === 'lamp') return;
  if (id === 'locker') {
    if (!f.lockerUnlocked) {
      if (state.selected === 'key') {
        f.lockerUnlocked = true;
        f.oilTaken = true;
        addItem(state, 'oil');
        state.selected = null;
        say(state, 'WREN', 'The padlock gives. One full flask of whale oil — the last one.');
      } else {
        say(state, 'WREN', lockerLine(state));
      }
      return;
    }
    say(state, 'WREN', lockerLine(state));
    return;
  }
  if (id === 'lamp') {
    if (f.lampLit) {
      say(state, 'WREN', lampLine(state));
      return;
    }
    if (f.oilPoured) {
      if (state.selected === 'matches') {
        f.lampLit = true;
        f.won = true;
        state.winAt = state.time;
        state.selected = null;
        say(state, 'PIP', 'There! The Gray Heron sees us!');
      } else {
        say(state, 'WREN', lampLine(state));
      }
      return;
    }
    if (state.selected === 'oil') {
      f.oilPoured = true;
      state.selected = null;
      say(state, 'WREN', "Oil's in. Now it needs a flame.");
      return;
    }
    say(state, 'WREN', lampLine(state));
    return;
  }
  if (id === 'window') {
    say(state, 'WREN', windowLine(state));
    return;
  }
  if (id === 'bird') {
    say(state, 'PIP', pipLine(state));
  }
}

export function step(state, dt) {
  state.time += dt;
  const w = state.walk;
  if (w.moving) {
    const speed = 320;
    const dir = Math.sign(w.to - w.x);
    w.x += dir * speed * dt;
    w.phase += dt * 9;
    if ((dir > 0 && w.x >= w.to) || (dir < 0 && w.x <= w.to) || dir === 0) {
      w.x = w.to;
      w.moving = false;
      w.phase = 0;
    }
  }
  if (state.pending) {
    if (!w.moving && Math.abs(w.x - state.pending.anchor) < 2) {
      const id = state.pending.id;
      state.pending = null;
      interact(state, id);
    }
  }
  state.glow = clamp((state.time - state.winAt) / 1.6, 0, 1);
}

// Route a scene click: satchel first, then hotspots, then a walk across the floor.
export function clickScene(state, x, y) {
  if (state.flags.won) {
    // The win card's button is handled by the UI; a click elsewhere walks.
  }
  if (y > 592 && x < 366) {
    return; // the satchel strip handles its own clicks
  }
  let hit = null;
  for (const h of HOTSPOTS) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) {
      hit = h;
      break;
    }
  }
  if (hit) {
    const w = state.walk;
    w.from = w.x;
    w.to = hit.anchor;
    w.moving = Math.abs(w.to - w.x) > 6;
    state.pending = { id: hit.id, anchor: hit.anchor };
    if (!w.moving) state.pending = null;
    if (!w.moving) interact(state, hit.id);
    return;
  }
  if (y > 470) {
    const w = state.walk;
    w.from = w.x;
    w.to = clamp(x, 120, 1150);
    w.moving = true;
    state.pending = null;
  }
}

export function clickSatchel(state, x, y) {
  if (y < 604 || y > 700) return false;
  const slots = inventorySlots(state);
  for (const slot of slots) {
    if (x >= slot.x && x <= slot.x + slot.w && y >= slot.y && y <= slot.y + slot.h) {
      state.selected = state.selected === slot.id ? null : slot.id;
      return true;
    }
  }
  return false;
}

export function inventorySlots(state) {
  const x0 = 64;
  const gap = 12;
  const size = 76;
  return state.inventory.map((id, i) => ({
    id,
    x: x0 + i * (size + gap),
    y: 612,
    w: size,
    h: size,
  }));
}

export function itemAt(state, id) {
  return ITEMS[id] || null;
}
