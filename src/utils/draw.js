export const PAL = {
  ink: 0x0d131a,
  night: 0x070d14,
  panel: 0x101c26,
  panel2: 0x182936,
  stone: 0x6b7879,
  stoneLight: 0x91a09a,
  stoneDark: 0x354349,
  soil: 0x76503d,
  soilLight: 0xa47856,
  soilDark: 0x382620,
  leaf: 0x4f8454,
  leafLight: 0x78b570,
  leafDark: 0x264b39,
  brick: 0xb2533a,
  brickDark: 0x662c20,
  gold: 0xd9ad58,
  goldBright: 0xffe296,
  torch: 0xffa44a,
  paper: 0xf4e4bc,
  white: 0xf7f2e4,
  water: 0x2a7682,
  waterLight: 0x6bc2c4,
  blue: 0x6eb6c7,
  danger: 0xe6654f,
  ok: 0x7fe089,
};

export function rect(g, x, y, w, h, fill, stroke = null, sw = 1, alpha = 1) {
  g.fillStyle(fill, alpha);
  g.fillRect(x, y, w, h);
  if (stroke !== null) {
    g.lineStyle(sw, stroke, 1);
    g.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  }
}

export function text(scene, str, x, y, size = 16, color = '#f7f2e4', style = {}) {
  const { origin, ...rest } = style;
  const node = scene.add.text(x, y, str, {
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    fontSize: `${size}px`,
    color,
    lineSpacing: 5,
    ...rest,
  });
  if (origin !== undefined) node.setOrigin(origin);
  return node;
}

export function panel(scene, x, y, w, h, fill = 0x0d1923, alpha = 0.94, stroke = PAL.gold, radius = 10) {
  const g = scene.add.graphics();
  g.fillStyle(0x03060a, alpha * 0.55);
  g.fillRoundedRect(x + 3, y + 5, w, h, radius);
  g.fillStyle(fill, alpha);
  g.fillRoundedRect(x, y, w, h, radius);
  g.lineStyle(2, stroke, 0.92);
  g.strokeRoundedRect(x, y, w, h, radius);
  g.lineStyle(1, 0xffe8b0, 0.14);
  g.lineBetween(x + radius, y + 2, x + w - radius, y + 2);
  return g;
}

/** Ornamental Nusantara corner brackets */
export function ornamentFrame(g, x, y, w, h, color = PAL.gold) {
  g.lineStyle(2, color, 0.9);
  const c = 18;
  g.lineBetween(x, y, x + c, y);
  g.lineBetween(x, y, x, y + c);
  g.lineBetween(x + w, y, x + w - c, y);
  g.lineBetween(x + w, y, x + w, y + c);
  g.lineBetween(x, y + h, x + c, y + h);
  g.lineBetween(x, y + h, x, y + h - c);
  g.lineBetween(x + w, y + h, x + w - c, y + h);
  g.lineBetween(x + w, y + h, x + w, y + h - c);
  g.fillStyle(color, 0.92);
  [
    [x + 4, y + 4],
    [x + w - 8, y + 4],
    [x + 4, y + h - 8],
    [x + w - 8, y + h - 8],
  ].forEach(([px, py]) => {
    g.fillRect(px, py, 4, 4);
  });
}

export function drawBatikDivider(g, x1, x2, y, color = PAL.gold) {
  const mid = (x1 + x2) / 2;
  g.lineStyle(1.5, color, 0.55);
  g.lineBetween(x1, y, mid - 12, y);
  g.lineBetween(mid + 12, y, x2, y);
  g.fillStyle(color, 0.92);
  g.fillTriangle(mid, y - 6, mid - 8, y, mid + 8, y);
  g.fillTriangle(mid, y + 6, mid - 8, y, mid + 8, y);
}

/** Iconic Javanese Wayang Gunungan silhouette */
export function drawGunungan(g, x, y, scale = 1, color = PAL.gold, alpha = 0.95) {
  const s = scale;
  g.fillStyle(color, alpha * 0.22);
  g.beginPath();
  g.moveTo(x, y - 48 * s);
  g.lineTo(x + 28 * s, y + 8 * s);
  g.lineTo(x + 22 * s, y + 34 * s);
  g.lineTo(x - 22 * s, y + 34 * s);
  g.lineTo(x - 28 * s, y + 8 * s);
  g.closePath();
  g.fillPath();

  g.lineStyle(2 * Math.max(0.7, s), color, alpha);
  g.strokePath();

  // Inner tree of life ribs
  g.lineBetween(x, y - 34 * s, x, y + 30 * s);
  g.lineBetween(x, y - 14 * s, x - 14 * s, y + 2 * s);
  g.lineBetween(x, y - 14 * s, x + 14 * s, y + 2 * s);
  g.lineBetween(x, y + 4 * s, x - 16 * s, y + 20 * s);
  g.lineBetween(x, y + 4 * s, x + 16 * s, y + 20 * s);
  g.fillStyle(color, alpha);
  g.fillCircle(x, y - 22 * s, 3 * s);
}

/** Majapahit Surya Mandala rotating emblem */
export function drawSuryaMandala(g, radius = 100, color = PAL.gold, alpha = 0.45) {
  g.clear();
  g.lineStyle(2, color, alpha);
  g.strokeCircle(0, 0, radius);
  g.strokeCircle(0, 0, radius * 0.72);
  g.strokeCircle(0, 0, radius * 0.34);

  // 8 radiant Surya Majapahit rays
  for (let i = 0; i < 8; i += 1) {
    const a = (i * Math.PI) / 4;
    const x1 = Math.cos(a) * radius * 0.36;
    const y1 = Math.sin(a) * radius * 0.36;
    const x2 = Math.cos(a) * radius * 1.12;
    const y2 = Math.sin(a) * radius * 1.12;
    g.lineStyle(3, color, alpha * 0.9);
    g.lineBetween(x1, y1, x2, y2);

    const a2 = a + Math.PI / 8;
    const mx = Math.cos(a2) * radius * 0.88;
    const my = Math.sin(a2) * radius * 0.88;
    g.fillStyle(color, alpha * 0.65);
    g.fillCircle(mx, my, 4);
  }
  g.fillStyle(color, alpha * 0.3);
  g.fillCircle(0, 0, radius * 0.32);
}

/** Curved Balinese Penjor ceremonial bamboo pole */
export function drawPenjor(g, x, y, scale = 1, flip = 1) {
  const s = scale;
  g.lineStyle(4 * s, 0xd4aa5b, 0.95);
  g.beginPath();
  g.moveTo(x, y + 36 * s);
  g.lineTo(x + flip * 6 * s, y - 6 * s);
  g.lineTo(x + flip * 22 * s, y - 28 * s);
  g.lineTo(x + flip * 38 * s, y - 22 * s);
  g.strokePath();

  // Golden janur tassel
  g.fillStyle(PAL.goldBright, 0.95);
  g.fillTriangle(
    x + flip * 38 * s, y - 22 * s,
    x + flip * 32 * s, y - 2 * s,
    x + flip * 44 * s, y - 4 * s,
  );
  g.fillStyle(PAL.white, 0.9);
  g.fillCircle(x + flip * 38 * s, y - 22 * s, 3 * s);
}

/** Breakable terracotta Kendi / Guci jar (or explosive red-gold Guci Api!) */
export function drawJar(g, broken = false, explosive = false) {
  g.clear();
  if (broken) {
    g.fillStyle(explosive ? 0x4b1d14 : 0x6e3627, 0.78);
    g.fillTriangle(-12, 8, -4, 2, -2, 11);
    g.fillTriangle(4, 10, 12, 4, 10, 12);
    g.fillStyle(explosive ? 0xff7b42 : 0xb85e3e, 0.65);
    g.fillRect(-6, 6, 6, 4);
    g.fillRect(2, 2, 5, 4);
    return;
  }
  g.fillStyle(0x090e13, 0.44);
  g.fillEllipse(0, 13, 24, 8);
  g.fillStyle(explosive ? 0x9c281e : 0x8e422e, 1);
  g.fillEllipse(0, 2, 22, 20);
  g.fillStyle(explosive ? 0xe04f38 : 0xc66945, 1);
  g.fillEllipse(-3, 0, 11, 14);
  g.fillStyle(explosive ? 0x5c1812 : 0x6f3122, 1);
  g.fillRect(-6, -12, 12, 7);
  g.fillStyle(explosive ? 0xffe26a : PAL.gold, 0.96);
  g.fillRect(-9, -3, 18, 3);
  if (explosive) {
    g.fillStyle(0xffde6a, 1);
    g.fillTriangle(0, -19, -4, -12, 4, -12);
  } else {
    g.fillStyle(0xffe2a2, 0.65);
    g.fillRect(-5, -6, 3, 4);
  }
}

/** Towering Nusantara Boss sprite (Barong Bayangan / Panglima Bata / Penjaga Agung) */
export function drawBoss(g, kind = 'bali', hurt = false, frame = 0, telegraph = false, enraged = false) {
  g.clear();
  const s = 1.68;
  const bob = Math.sin(frame * 0.14) * 2.5;
  g.fillStyle(0x060a0f, 0.56);
  g.fillEllipse(0, 22 * s, 38 * s, 12 * s);

  if (telegraph || enraged) {
    g.lineStyle(3, enraged ? 0xff4a3a : PAL.goldBright, 0.85);
    g.strokeCircle(0, 0, (telegraph ? 32 : 28) * s);
  }

  const mainCol = hurt ? 0xffc6a8 : kind === 'final' ? 0x262448 : kind === 'sumatra' ? 0x6e2820 : kind === 'jawa' ? 0x3b484a : 0x223838;
  const trimCol = hurt ? 0xffffff : enraged ? 0xff6b42 : kind === 'jawa' ? 0x86e2f2 : PAL.goldBright;
  const eyeCol = enraged ? 0xff4e38 : kind === 'final' ? 0x86e2f2 : kind === 'jawa' ? 0xffe296 : 0xffb84a;

  // Flowing cloak/mane
  g.fillStyle(mainCol, 1);
  g.fillRect(-15 * s, -8 * s + bob, 30 * s, 30 * s);
  // Broad ceremonial shoulders
  g.fillStyle(trimCol, 0.9);
  g.fillRect(-20 * s, -9 * s + bob, 8 * s, 11 * s);
  g.fillRect(12 * s, -9 * s + bob, 8 * s, 11 * s);
  // Grand carved Wayang/Barong mask head
  g.fillStyle(0x11151d, 1);
  g.fillRect(-12 * s, -20 * s + bob, 24 * s, 16 * s);
  g.fillStyle(trimCol, 1);
  g.fillTriangle(0, -32 * s + bob, -13 * s, -18 * s + bob, 13 * s, -18 * s + bob);
  g.fillTriangle(-14 * s, -26 * s + bob, -19 * s, -16 * s + bob, -9 * s, -16 * s + bob);
  g.fillTriangle(14 * s, -26 * s + bob, 9 * s, -16 * s + bob, 19 * s, -16 * s + bob);
  // Glowing fierce eyes
  g.fillStyle(eyeCol, 1);
  g.fillRect(-8 * s, -12 * s + bob, 5 * s, 4 * s);
  g.fillRect(3 * s, -12 * s + bob, 5 * s, 4 * s);
  // Chest Surya crest
  g.fillStyle(trimCol, 1);
  g.fillCircle(0, 5 * s + bob, 7 * s);
  g.fillStyle(eyeCol, 1);
  g.fillCircle(0, 5 * s + bob, 3 * s);
}

/** Energy Orb / Projectile helper */
export function drawOrb(g, color = 0x76e885, radius = 7) {
  g.clear();
  g.fillStyle(color, 0.35);
  g.fillCircle(0, 0, radius + 4);
  g.fillStyle(color, 1);
  g.fillCircle(0, 0, radius);
  g.fillStyle(0xffffff, 0.92);
  g.fillCircle(-radius * 0.25, -radius * 0.25, radius * 0.4);
}

/** Animated Koi fish for Bali Tirta ponds */
export function drawKoi(g, x, y, angle, color = 0xf0784a) {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  g.fillStyle(color, 0.92);
  g.fillCircle(x, y, 3.5);
  g.fillCircle(x - dx * 4, y - dy * 4, 2.5);
  g.fillStyle(0xffffff, 0.85);
  g.fillCircle(x - dx * 7, y - dy * 7, 1.8);
}

/** Spinning golden Koin Pusaka */
export function drawCoin(g, frame = 0) {
  g.clear();
  const w = Math.max(4, Math.abs(Math.cos(frame * 0.14)) * 12);
  g.fillStyle(0x090e13, 0.35);
  g.fillEllipse(0, 10, 14, 5);
  g.fillStyle(PAL.gold, 1);
  g.fillEllipse(0, 0, w, 14);
  g.fillStyle(PAL.goldBright, 1);
  g.fillEllipse(-1, -1, w * 0.6, 8);
}

/** Jamu / Heart vitality drop */
export function drawHeartDrop(g) {
  g.clear();
  g.fillStyle(0x090e13, 0.32);
  g.fillEllipse(0, 10, 14, 5);
  g.fillStyle(0xe85a50, 1);
  g.fillCircle(-4, -2, 5);
  g.fillCircle(4, -2, 5);
  g.fillTriangle(-9, 0, 9, 0, 0, 9);
  g.fillStyle(0xffc9c0, 0.85);
  g.fillCircle(-4, -4, 1.8);
}

/** Friendly Nusantara NPC sprite */
export function drawNPC(g, kind = 'jawa', frame = 0) {
  g.clear();
  const bob = Math.sin(frame * 0.12) * 1.4;
  g.fillStyle(0x090e13, 0.48);
  g.fillEllipse(0, 21, 30, 10);

  const robe = kind === 'bali' ? 0xf2e6cc : kind === 'sumatra' ? 0x8e3b32 : 0x5c4632;
  const sash = kind === 'bali' ? PAL.gold : kind === 'sumatra' ? PAL.goldBright : 0xc47e42;
  const headWrap = kind === 'bali' ? 0xf7f2e4 : kind === 'sumatra' ? 0xb54434 : 0x4b3526;

  // Sarong / lower robe
  g.fillStyle(robe, 1);
  g.fillRect(-10, -2 + bob, 20, 23);
  g.fillStyle(sash, 1);
  g.fillRect(-10, 6 + bob, 20, 4);
  g.fillRect(-2, 10 + bob, 4, 11);

  // Arms folded peacefully
  g.fillStyle(0xdca072, 1);
  g.fillRect(-13, 2 + bob, 5, 10);
  g.fillRect(8, 2 + bob, 5, 10);

  // Face
  g.fillStyle(0xe4a77a, 1);
  g.fillRect(-8, -16 + bob, 16, 14);
  g.fillStyle(0x1b2228, 1);
  g.fillRect(-5, -9 + bob, 3, 2);
  g.fillRect(2, -9 + bob, 3, 2);

  // Traditional headwear (Blangkon / Udeng / Tengkuluk)
  g.fillStyle(headWrap, 1);
  g.fillRect(-10, -21 + bob, 20, 7);
  g.fillStyle(PAL.gold, 1);
  g.fillRect(-8, -17 + bob, 16, 2);
  if (kind === 'bali') {
    g.fillTriangle(0, -27 + bob, -6, -20 + bob, 6, -20 + bob);
  }
}

/** Wayang-style illustrated portrait for dialog cards */
export function drawPortrait(g, who = 'arka', x = 0, y = 0) {
  // Portrait frame backdrop
  g.fillStyle(0x1a2c38, 1);
  g.fillRoundedRect(x - 32, y - 34, 64, 68, 8);
  g.lineStyle(2, PAL.gold, 0.95);
  g.strokeRoundedRect(x - 32, y - 34, 64, 68, 8);

  if (who === 'kakek') {
    g.fillStyle(0x523c2c, 1); g.fillRect(x - 18, y + 6, 36, 24);
    g.fillStyle(0xdcb08a, 1); g.fillRect(x - 13, y - 16, 26, 22);
    g.fillStyle(0xdad8d0, 1); g.fillRect(x - 14, y - 22, 28, 8); // silver hair
    g.fillRect(x - 10, y + 2, 20, 6); // mustache
    g.fillStyle(0x1c2228, 1); g.fillRect(x - 7, y - 6, 4, 3); g.fillRect(x + 3, y - 6, 4, 3);
    g.fillStyle(PAL.gold, 1); g.fillRect(x - 16, y - 24, 32, 4);
  } else if (who === 'npc-bali') {
    g.fillStyle(0xf2e6cc, 1); g.fillRect(x - 18, y + 6, 36, 24);
    g.fillStyle(PAL.gold, 1); g.fillRect(x - 16, y + 8, 32, 4);
    g.fillStyle(0xe4a77a, 1); g.fillRect(x - 13, y - 15, 26, 21);
    g.fillStyle(0xf7f2e4, 1); g.fillRect(x - 16, y - 22, 32, 9);
    g.fillTriangle(x, y - 30, x - 9, y - 21, x + 9, y - 21);
    g.fillStyle(0x1c2228, 1); g.fillRect(x - 7, y - 6, 4, 3); g.fillRect(x + 3, y - 6, 4, 3);
  } else if (who === 'npc-sumatra') {
    g.fillStyle(0x8e3b32, 1); g.fillRect(x - 18, y + 6, 36, 24);
    g.fillStyle(0xe4a77a, 1); g.fillRect(x - 13, y - 15, 26, 21);
    g.fillStyle(0xb54434, 1); g.fillRect(x - 17, y - 22, 34, 9);
    g.fillStyle(PAL.goldBright, 1); g.fillRect(x - 15, y - 18, 30, 3);
    g.fillStyle(0x1c2228, 1); g.fillRect(x - 7, y - 6, 4, 3); g.fillRect(x + 3, y - 6, 4, 3);
  } else if (who === 'npc-jawa') {
    g.fillStyle(0x5c4632, 1); g.fillRect(x - 18, y + 6, 36, 24);
    g.fillStyle(0xe4a77a, 1); g.fillRect(x - 13, y - 15, 26, 21);
    g.fillStyle(0x4b3526, 1); g.fillRect(x - 16, y - 22, 32, 9);
    g.fillStyle(PAL.gold, 1); g.fillRect(x - 14, y - 17, 28, 3);
    g.fillStyle(0x1c2228, 1); g.fillRect(x - 7, y - 6, 4, 3); g.fillRect(x + 3, y - 6, 4, 3);
  } else {
    // Arka portrait
    g.fillStyle(0x2f5a67, 1); g.fillRect(x - 18, y + 6, 36, 24);
    g.fillStyle(0xc44f3c, 1); g.fillRect(x - 18, y + 4, 36, 6);
    g.fillStyle(0xe4a77a, 1); g.fillRect(x - 13, y - 16, 26, 22);
    g.fillStyle(0x181c22, 1); g.fillRect(x - 15, y - 23, 30, 9);
    g.fillStyle(PAL.goldBright, 1); g.fillRect(x - 15, y - 15, 30, 4);
    g.fillStyle(0xc44f3c, 1); g.fillRect(x - 3, y - 17, 6, 6);
    g.fillStyle(0x1c2228, 1); g.fillRect(x - 7, y - 6, 4, 4); g.fillRect(x + 3, y - 6, 4, 4);
  }
}

export function pixelBorder(g, x, y, w, h, color = PAL.gold) {
  g.lineStyle(2, color, 0.92);
  g.strokeRect(x, y, w, h);
  g.lineStyle(1, 0x5c4632, 0.85);
  g.strokeRect(x + 5, y + 5, w - 10, h - 10);
  ornamentFrame(g, x + 2, y + 2, w - 4, h - 4, color);
}

export function roomVignette(g, x, y, w, h, color = 0x04080e) {
  g.fillStyle(color, 0.34);
  g.fillRect(x, y, w, 24);
  g.fillRect(x, y + h - 22, w, 22);
  g.fillStyle(color, 0.22);
  g.fillRect(x, y, 24, h);
  g.fillRect(x + w - 24, y, 24, h);
}

export function plant(g, x, y, scale = 1, leaf = PAL.leaf) {
  g.fillStyle(0x090e13, 0.36);
  g.fillEllipse(x, y + 16 * scale, 20 * scale, 6 * scale);
  g.fillStyle(PAL.soilDark, 1);
  g.fillRect(x - 4 * scale, y + 9 * scale, 8 * scale, 8 * scale);
  g.fillStyle(PAL.leafDark, 1);
  [[-9, -1], [0, -10], [9, -1]].forEach(([dx, dy]) => g.fillRect(x + dx * scale, y + dy * scale, 8 * scale, 10 * scale));
  g.fillStyle(leaf, 1);
  [[-6, -3], [1, -12], [5, -2], [-2, 2]].forEach(([dx, dy]) => g.fillRect(x + dx * scale, y + dy * scale, 6 * scale, 8 * scale));
}

export function stone(g, x, y, w, h, color = PAL.stone) {
  g.fillStyle(0x070b10, 0.35);
  g.fillRect(x + 2, y + 3, w, h);
  rect(g, x, y, w, h, color, PAL.stoneDark);
  g.fillStyle(0xbfd0c8, 0.38);
  g.fillRect(x + 3, y + 3, Math.max(3, w - 9), 2);
  g.fillStyle(PAL.stoneDark, 0.45);
  g.fillRect(x + w - 5, y + 5, 3, Math.max(3, h - 8));
}

export function crate(g, x, y, w = 28, h = 28, color = PAL.soil) {
  g.fillStyle(0x070b10, 0.4);
  g.fillRect(x + 3, y + 4, w, h);
  rect(g, x, y, w, h, color, PAL.soilDark, 2);
  g.fillStyle(PAL.soilLight, 0.38);
  g.fillRect(x + 2, y + 2, w - 4, 4);
  g.lineStyle(2, PAL.gold, 0.42);
  g.lineBetween(x + 4, y + 4, x + w - 4, y + h - 4);
  g.lineBetween(x + w - 4, y + 4, x + 4, y + h - 4);
}

export function drawSymbolIcon(g, key, x, y, size = 18, color = PAL.goldBright) {
  const s = size;
  if (key === 'sun') {
    g.fillStyle(color, 0.25);
    g.fillCircle(x, y, s * 0.96);
    g.fillStyle(color, 1);
    g.fillCircle(x, y, s * 0.44);
    for (let i = 0; i < 8; i += 1) {
      const a = (i * Math.PI) / 4;
      g.lineStyle(2.5, color, 0.96);
      g.lineBetween(x + Math.cos(a) * s * 0.56, y + Math.sin(a) * s * 0.56, x + Math.cos(a) * s * 0.94, y + Math.sin(a) * s * 0.94);
    }
  } else if (key === 'bird') {
    g.fillStyle(color, 0.22);
    g.fillCircle(x, y, s * 0.9);
    g.fillStyle(color, 1);
    g.fillTriangle(x - s * 0.85, y - s * 0.25, x - s * 0.1, y - s * 0.1, x - s * 0.35, y + s * 0.45);
    g.fillTriangle(x + s * 0.85, y - s * 0.25, x + s * 0.1, y - s * 0.1, x + s * 0.35, y + s * 0.45);
    g.fillEllipse(x, y + s * 0.05, s * 0.5, s * 0.85);
    g.fillTriangle(x, y - s * 0.65, x - s * 0.18, y - s * 0.25, x + s * 0.18, y - s * 0.25);
  } else if (key === 'water') {
    g.fillStyle(0x6eb6c7, 0.24);
    g.fillCircle(x, y, s * 0.9);
    g.lineStyle(3, color, 0.96);
    [-0.38, 0.05, 0.48].forEach((row) => {
      const yy = y + row * s;
      g.beginPath();
      g.moveTo(x - s * 0.72, yy);
      g.lineTo(x - s * 0.36, yy - s * 0.18);
      g.lineTo(x, yy);
      g.lineTo(x + s * 0.36, yy + s * 0.18);
      g.lineTo(x + s * 0.72, yy);
      g.strokePath();
    });
  } else if (key === 'leaf') {
    g.fillStyle(0x78b570, 0.24);
    g.fillCircle(x, y, s * 0.9);
    g.fillStyle(color, 1);
    g.fillTriangle(x, y - s * 0.75, x - s * 0.55, y + s * 0.2, x + s * 0.55, y + s * 0.2);
    g.fillEllipse(x, y + s * 0.15, s * 0.95, s * 0.55);
    g.lineStyle(2, 0x1b3424, 0.85);
    g.lineBetween(x, y - s * 0.5, x, y + s * 0.78);
  } else if (key === 'mask') {
    g.fillStyle(color, 1);
    g.fillEllipse(x, y, s * 1.15, s * 1.45);
    g.fillStyle(0x2d1e1b, 1);
    g.fillRect(x - s * 0.34, y - s * 0.22, s * 0.24, s * 0.18);
    g.fillRect(x + s * 0.1, y - s * 0.22, s * 0.24, s * 0.18);
    g.fillRect(x - s * 0.22, y + s * 0.26, s * 0.44, s * 0.16);
    g.lineStyle(2, 0x2d1e1b, 0.9);
    g.lineBetween(x, y - s * 0.46, x, y + s * 0.12);
    g.fillStyle(PAL.brick, 1);
    g.fillRect(x - s * 0.12, y - s * 0.58, s * 0.24, s * 0.16);
  } else if (key === 'bell') {
    g.lineStyle(2.5, color, 1);
    g.strokeCircle(x, y - s * 0.58, s * 0.2);
    g.fillStyle(color, 1);
    g.fillTriangle(x, y - s * 0.42, x - s * 0.62, y + s * 0.42, x + s * 0.62, y + s * 0.42);
    g.fillRect(x - s * 0.68, y + s * 0.34, s * 1.36, s * 0.18);
    g.fillCircle(x, y + s * 0.58, s * 0.18);
  } else if (key === 'chakra') {
    g.lineStyle(3, color, 1);
    g.strokeCircle(x, y, s * 0.58);
    g.fillStyle(color, 1);
    g.fillCircle(x, y, s * 0.2);
    for (let i = 0; i < 6; i += 1) {
      const a = (i * Math.PI) / 3;
      g.lineStyle(2, color, 0.95);
      g.lineBetween(x, y, x + Math.cos(a) * s * 0.85, y + Math.sin(a) * s * 0.85);
    }
  }
}

export function drawPlayer(g, moving = false, run = false, direction = 'down', frame = 0, action = 'idle', hurt = false, dashing = false) {
  g.clear();
  const walk = moving ? (frame % 2 === 0 ? 2.5 : -2.5) : 0;
  const bob = action === 'pickup' ? -4 : moving ? (frame % 2 === 0 ? (run || dashing ? -3 : -1.5) : 0.8) : Math.sin(frame * 0.8) * 0.7;
  const side = direction === 'left' || direction === 'right';
  const back = direction === 'up';
  const facing = direction === 'left' ? -1 : 1;

  g.fillStyle(0x070b10, 0.52);
  g.fillEllipse(0, 21, 32, 10);

  // Flowing crimson Nusantara scarf tail
  const scarfWave = moving || dashing ? Math.sin(frame * 2) * 4 : 0;
  g.fillStyle(dashing ? PAL.goldBright : 0xc94e38, 1);
  if (side) {
    g.fillRect(-facing * 12, -2 + bob + scarfWave * 0.3, -facing * (dashing ? 16 : run ? 11 : 6), 5);
  } else if (back) {
    g.fillRect(-4 + scarfWave * 0.4, -1 + bob, 8, dashing ? 14 : 9);
  }

  g.fillStyle(0x1b2228, 1);
  g.fillRect(-8 + walk, 19 + (moving && frame % 2 === 0 ? -1 : 0), 6, 5);
  g.fillRect(2 - walk, 19 + (moving && frame % 2 === 1 ? -1 : 0), 6, 5);

  const jacket = hurt ? 0xe87b60 : dashing ? 0x458091 : 0x2d5a6a;
  const trim = hurt ? 0xffb8a0 : 0x1c313b;
  g.fillStyle(trim, 1);
  g.fillRect(-11, -2 + bob, 22, 22);
  g.fillStyle(jacket, 1);
  g.fillRect(-9, 0 + bob, 18, 16);

  // Arms
  g.fillStyle(0x4b332c, 1);
  g.fillRect(-13, 2 + bob - walk * 0.7, 5, 13);
  g.fillRect(8, 2 + bob + walk * 0.7, 5, 13);

  // Gold shoulder trim & belt
  g.fillStyle(0xc94e38, 1);
  g.fillRect(-10, -2 + bob, 20, 4);
  if (!back) g.fillRect(-11, 2 + bob, 5, 9);
  g.fillStyle(PAL.goldBright, 1);
  g.fillRect(-9, 9 + bob, 18, 3);
  g.fillRect(-2, 9 + bob, 4, 5);

  // Satchel
  g.fillStyle(0x7c4b35, 1);
  g.fillRect(side ? -facing * 6 : 8, 9 + bob, 5, 9);

  // Head & headband
  g.fillStyle(hurt ? 0xffcab8 : 0xe8a97b, 1);
  g.fillRect(-8, -16 + bob, 16, 15);
  g.fillStyle(0x161a20, 1);
  g.fillRect(-10, -20 + bob, 20, 6);
  g.fillRect(-7, -23 + bob, 14, 4);

  if (back) {
    g.fillRect(-10, -15 + bob, 20, 10);
    g.fillStyle(PAL.goldBright, 1);
    g.fillRect(-8, -12 + bob, 16, 3);
  } else {
    g.fillStyle(0x182026, 1);
    if (side) g.fillRect(facing > 0 ? 3 : -6, -8 + bob, 3, 3);
    else {
      g.fillRect(-5, -8 + bob, 3, 3);
      g.fillRect(2, -8 + bob, 3, 3);
    }
    g.fillStyle(PAL.goldBright, 1);
    g.fillRect(-9, -13 + bob, 18, 3);
    g.fillStyle(0xc94e38, 1);
    g.fillRect(-2, -14 + bob, 4, 4);
  }

  if (action === 'attack') {
    drawKeris(g, direction, true);
  } else if (action === 'interact') {
    g.fillStyle(0xe8a97b, 1);
    g.fillRect(direction === 'left' ? -19 : 10, 1 + bob, 9, 4);
  } else if (action === 'pickup') {
    g.fillStyle(PAL.goldBright, 0.95);
    g.fillCircle(0, -30 + bob, 8);
    g.fillStyle(0xffffff, 0.95);
    g.fillRect(-2, -32 + bob, 4, 4);
  } else {
    drawKeris(g, direction, false);
  }
}

export function drawCompass(g, x, y, size = 18) {
  g.fillStyle(PAL.gold, 0.18);
  g.fillCircle(x, y, size + 5);
  g.fillStyle(0x0b151e, 0.94);
  g.fillCircle(x, y, size);
  g.lineStyle(2, PAL.goldBright, 0.95);
  g.strokeCircle(x, y, size);
  g.fillStyle(PAL.goldBright, 1);
  g.fillTriangle(x, y - size + 3, x - 4, y + 1, x + 4, y + 1);
  g.fillStyle(PAL.brick, 1);
  g.fillTriangle(x, y + size - 3, x - 4, y - 1, x + 4, y - 1);
  g.fillStyle(PAL.paper, 1);
  g.fillCircle(x, y, 2.5);
}

export function drawKeris(g, direction = 'right', attacking = false) {
  const facing = direction === 'left' ? -1 : 1;
  const vertical = direction === 'up' || direction === 'down';
  if (vertical) {
    const dirY = direction === 'up' ? -1 : 1;
    const base = direction === 'up' ? -18 : 13;
    const len = attacking ? 30 : 17;
    g.lineStyle(attacking ? 3.5 : 2.5, attacking ? PAL.goldBright : 0xe4ece0, 0.98);
    g.beginPath();
    g.moveTo(0, base);
    g.lineTo(3, base + dirY * len * 0.35);
    g.lineTo(-2, base + dirY * len * 0.7);
    g.lineTo(1, base + dirY * len);
    g.strokePath();
    g.fillStyle(PAL.gold, 1);
    g.fillRect(-5, base - 2, 10, 4);
  } else {
    const base = facing * 10;
    const len = attacking ? 34 : 19;
    g.lineStyle(attacking ? 3.5 : 2.5, attacking ? PAL.goldBright : 0xe4ece0, 0.98);
    g.beginPath();
    g.moveTo(base, 3);
    g.lineTo(base + facing * len * 0.35, -2);
    g.lineTo(base + facing * len * 0.7, 2);
    g.lineTo(base + facing * len, -5);
    g.strokePath();
    g.fillStyle(PAL.gold, 1);
    g.fillRect(base - 2, -1, 4, 9);
  }
}

export function drawSnake(g, scale = 1, hurt = false, frame = 0, telegraph = false) {
  const s = scale;
  g.clear();
  g.fillStyle(0x070b10, 0.48);
  g.fillEllipse(0, 14 * s, 36 * s, 9 * s);
  const sway = Math.sin(frame * 0.14) * 3 * s;
  if (telegraph) {
    g.lineStyle(2.5, PAL.danger, 0.9);
    g.strokeCircle(0, 0, 23 * s);
  }
  const body = hurt ? 0xffbb90 : telegraph ? 0xb84c3c : 0x2d6847;
  const stripe = hurt ? 0xffffff : 0x76b86a;
  g.fillStyle(body, 1);
  g.fillRect(-15 * s + sway, -3 * s, 30 * s, 9 * s);
  g.fillRect(-10 * s - sway, 4 * s, 21 * s, 8 * s);
  g.fillStyle(stripe, 1);
  g.fillRect(-9 * s + sway, 0, 18 * s, 3 * s);
  g.fillRect(-6 * s - sway, 7 * s, 12 * s, 3 * s);
  g.fillStyle(hurt ? 0xe88864 : 0x1e382b, 1);
  g.fillRect(-13 * s + sway, -11 * s, 26 * s, 12 * s);
  g.fillStyle(0xf6d26c, 1);
  g.fillRect(-8 * s + sway, -7 * s, 4 * s, 4 * s);
  g.fillRect(4 * s + sway, -7 * s, 4 * s, 4 * s);
  g.fillStyle(0xe64d44, 1);
  g.fillRect(-7 * s + sway, -6 * s, 2 * s, 2 * s);
  g.fillRect(5 * s + sway, -6 * s, 2 * s, 2 * s);
  if (frame % 10 < 3 || telegraph) {
    g.fillStyle(0xff5e52, 1);
    g.fillRect(-1 * s + sway, 1 * s, 2 * s, 7 * s);
  }
}

export function drawGuardian(g, scale = 1, hurt = false, frame = 0, telegraph = false) {
  const s = scale;
  g.clear();
  g.fillStyle(0x070b10, 0.52);
  g.fillEllipse(0, 20 * s, 32 * s, 9 * s);
  const bob = Math.sin(frame * 0.1) * 2 * s;
  if (telegraph) {
    g.lineStyle(2.5, PAL.danger, 0.92);
    g.strokeCircle(0, 2 * s, 28 * s);
  }
  g.fillStyle(hurt ? 0xd8755d : 0x1f2b3b, 1);
  g.fillRect(-12 * s, -8 * s + bob, 24 * s, 30 * s);
  g.fillStyle(hurt ? 0xffae90 : 0x3b536b, 1);
  g.fillRect(-15 * s, -8 * s + bob, 7 * s, 10 * s);
  g.fillRect(8 * s, -8 * s + bob, 7 * s, 10 * s);
  g.fillStyle(0x0f1621, 1);
  g.fillRect(-9 * s, -17 * s + bob, 18 * s, 14 * s);
  g.fillStyle(PAL.goldBright, 1);
  g.fillTriangle(0, -27 * s + bob, -9 * s, -15 * s + bob, 9 * s, -15 * s + bob);
  g.fillStyle(telegraph ? 0xff7052 : 0xeb6748, 1);
  g.fillRect(-6 * s, -10 * s + bob, 4 * s, 3 * s);
  g.fillRect(2 * s, -10 * s + bob, 4 * s, 3 * s);
  g.fillStyle(PAL.gold, 1);
  g.fillRect(-8 * s, 3 * s + bob, 16 * s, 3 * s);
  g.fillRect(-3 * s, 7 * s + bob, 6 * s, 5 * s);
}

export function drawTorch(g, x, y) {
  g.fillStyle(PAL.soilDark, 1);
  g.fillRect(x - 3, y, 6, 22);
  g.fillStyle(PAL.stoneDark, 1);
  g.fillRect(x - 7, y - 2, 14, 5);
  g.fillStyle(PAL.torch, 1);
  g.fillRect(x - 5, y - 10, 10, 10);
  g.fillStyle(PAL.goldBright, 0.95);
  g.fillRect(x - 2, y - 14, 4, 8);
}

export function drawStar(g, x, y, size = 2, color = PAL.goldBright) {
  g.fillStyle(color, 0.9);
  g.fillRect(x, y, size, size);
  g.fillRect(x - size, y + size, size * 3, size);
  g.fillRect(x, y - size, size, size * 3);
}

export function drawTemple(g, x, y, scale = 1, color = PAL.stoneDark, accent = PAL.gold) {
  const s = scale;
  g.fillStyle(0x060b10, 0.42);
  g.fillRect(x - 94 * s, y + 54 * s, 190 * s, 12 * s);
  rect(g, x - 92 * s, y + 40 * s, 184 * s, 18 * s, color, PAL.ink, 2);
  rect(g, x - 74 * s, y + 20 * s, 148 * s, 20 * s, color, PAL.ink, 2);
  rect(g, x - 54 * s, y + 2 * s, 108 * s, 18 * s, color, PAL.ink, 2);
  rect(g, x - 32 * s, y - 14 * s, 64 * s, 16 * s, color, PAL.ink, 2);
  rect(g, x - 14 * s, y - 28 * s, 28 * s, 14 * s, color, PAL.ink, 1);
  rect(g, x - 5 * s, y - 48 * s, 10 * s, 20 * s, accent, PAL.ink, 1);
  // Decorative side stupas
  for (const dx of [-62, -30, 30, 62]) {
    rect(g, x + dx * s - 6 * s, y + 42 * s, 12 * s, 28 * s, color, PAL.ink, 1);
    g.fillStyle(accent, 0.55);
    g.fillTriangle(x + dx * s, y + 32 * s, x + dx * s - 6 * s, y + 42 * s, x + dx * s + 6 * s, y + 42 * s);
  }
  // Glowing sanctuary doorway
  rect(g, x - 13 * s, y + 36 * s, 26 * s, 22 * s, 0x10171f);
  g.fillStyle(accent, 0.45);
  g.fillRect(x - 8 * s, y + 42 * s, 16 * s, 16 * s);
  g.fillStyle(accent, 0.55);
  g.fillRect(x - 24 * s, y - 10 * s, 48 * s, 3 * s);
  g.fillRect(x - 44 * s, y + 6 * s, 88 * s, 2 * s);
}

export function drawSplitGate(g, x, y, scale = 1, color = PAL.stoneDark, accent = PAL.brick) {
  const s = scale;
  g.fillStyle(0x060b10, 0.42);
  g.fillRect(x - 66 * s, y + 42 * s, 132 * s, 9 * s);
  rect(g, x - 64 * s, y - 42 * s, 34 * s, 86 * s, color, PAL.ink, 2);
  rect(g, x + 30 * s, y - 42 * s, 34 * s, 86 * s, color, PAL.ink, 2);
  rect(g, x - 78 * s, y - 50 * s, 48 * s, 12 * s, accent, PAL.ink, 2);
  rect(g, x + 30 * s, y - 50 * s, 48 * s, 12 * s, accent, PAL.ink, 2);
  rect(g, x - 66 * s, y - 62 * s, 30 * s, 12 * s, accent, PAL.ink, 1);
  rect(g, x + 36 * s, y - 62 * s, 30 * s, 12 * s, accent, PAL.ink, 1);
  rect(g, x - 54 * s, y - 72 * s, 16 * s, 10 * s, PAL.gold, PAL.ink, 1);
  rect(g, x + 38 * s, y - 72 * s, 16 * s, 10 * s, PAL.gold, PAL.ink, 1);
  for (const dx of [-52, 40]) {
    rect(g, x + dx * s, y - 24 * s, 12 * s, 7 * s, PAL.goldBright);
    rect(g, x + dx * s, y - 4 * s, 12 * s, 7 * s, PAL.goldBright);
    rect(g, x + dx * s, y + 16 * s, 12 * s, 7 * s, PAL.goldBright);
  }
}

export function drawRelief(g, x, y, w, h, accent = PAL.gold) {
  rect(g, x, y, w, h, 0x455656, PAL.ink, 2);
  for (let yy = y + 8; yy < y + h - 8; yy += 18) {
    for (let xx = x + 8; xx < x + w - 8; xx += 22) {
      g.fillStyle(accent, 0.36);
      g.fillRect(xx, yy, 8, 5);
      g.fillRect(xx + 4, yy - 4, 4, 13);
    }
  }
  g.lineStyle(2, accent, 0.62);
  g.strokeRect(x + 6, y + 6, w - 12, h - 12);
}

export function drawWindow(g, x, y, w = 58, h = 42) {
  rect(g, x, y, w, h, 0x25383e, PAL.soilDark, 3);
  rect(g, x + 6, y + 6, w - 12, h - 12, 0x62a0ab);
  g.fillStyle(0xffe69c, 0.14);
  g.beginPath();
  g.moveTo(x + 6, y + h);
  g.lineTo(x + w - 6, y + h);
  g.lineTo(x + w + 42, y + h + 84);
  g.lineTo(x - 18, y + h + 84);
  g.closePath();
  g.fillPath();
  g.lineStyle(2, PAL.gold, 0.72);
  g.lineBetween(x + w / 2, y + 6, x + w / 2, y + h - 6);
  g.lineBetween(x + 6, y + h / 2, x + w - 6, y + h / 2);
}

export function drawWater(g, x, y, w, h) {
  rect(g, x, y, w, h, 0x1e5c6b, PAL.stoneDark, 3);
  g.lineStyle(3, 0x72c6c6, 0.38);
  g.strokeRect(x + 4, y + 4, w - 8, h - 8);
  for (let yy = y + 16; yy < y + h - 10; yy += 22) {
    g.lineStyle(1.5, 0x9de0d6, 0.34);
    for (let xx = x + 16; xx < x + w - 22; xx += 56) {
      g.lineBetween(xx, yy, xx + 22, yy);
    }
  }
}

export function drawPalm(g, x, y, scale = 1) {
  const s = scale;
  g.fillStyle(0x070b10, 0.35);
  g.fillEllipse(x, y + 28 * s, 28 * s, 9 * s);
  g.fillStyle(PAL.soilDark, 1);
  g.fillRect(x - 4 * s, y, 8 * s, 28 * s);
  g.fillStyle(PAL.leafDark, 1);
  [[0, -22], [-18, -16], [18, -16], [-25, -6], [25, -6]].forEach(([dx, dy]) => g.fillRect(x + dx * s - 8 * s, y + dy * s, 16 * s, 6 * s));
  g.fillStyle(PAL.leafLight, 0.78);
  [[-12, -18], [4, -18], [-2, -26]].forEach(([dx, dy]) => g.fillRect(x + dx * s, y + dy * s, 8 * s, 5 * s));
}

export function drawRug(g, x, y, w, h, accent = PAL.brick) {
  g.fillStyle(0x090e13, 0.25);
  g.fillRect(x + 3, y + 4, w, h);
  rect(g, x, y, w, h, 0x6c3e32, PAL.soilDark, 2);
  for (let xx = x + 12; xx < x + w - 12; xx += 20) {
    rect(g, xx, y + 10, 8, h - 20, accent);
  }
  g.lineStyle(2, PAL.goldBright, 0.58);
  g.strokeRect(x + 6, y + 6, w - 12, h - 12);
  // Central diamond motif
  const cx = x + w / 2;
  const cy = y + h / 2;
  g.fillStyle(PAL.gold, 0.35);
  g.fillTriangle(cx, cy - 22, cx - 34, cy, cx + 34, cy);
  g.fillTriangle(cx, cy + 22, cx - 34, cy, cx + 34, cy);
  g.fillStyle(PAL.paper, 0.6);
  for (let yy = y + 6; yy < y + h - 4; yy += 8) {
    g.fillRect(x - 4, yy, 4, 3);
    g.fillRect(x + w, yy, 4, 3);
  }
}

export function masonry(g, x, y, w, h, color = PAL.stoneDark, mortar = PAL.ink) {
  g.fillStyle(0x060a0f, 0.38);
  g.fillRect(x + 2, y + 4, w, h);
  rect(g, x, y, w, h, color, mortar, 2);
  let row = 0;
  for (let yy = y + 4; yy < y + h - 4; yy += 16) {
    const offset = row % 2 ? 16 : 0;
    for (let xx = x + offset; xx < x + w - 4; xx += 34) {
      const bw = Math.min(30, x + w - xx - 2);
      if (bw <= 4) continue;
      g.lineStyle(1, 0xd0dad2, 0.2);
      g.strokeRect(xx, yy, bw, Math.min(12, y + h - yy - 2));
    }
    row += 1;
  }
  g.fillStyle(0xffeec2, 0.1);
  g.fillRect(x + 2, y + 2, w - 4, 2);
}

export function drawTree(g, x, y, scale = 1, fruit = false) {
  const s = scale;
  g.fillStyle(0x070b10, 0.38);
  g.fillEllipse(x, y + 36 * s, 34 * s, 10 * s);
  g.fillStyle(PAL.soilDark, 1);
  g.fillRect(x - 5 * s, y + 12 * s, 10 * s, 26 * s);
  g.fillStyle(0x634434, 1);
  g.fillRect(x - 3 * s, y, 6 * s, 22 * s);
  g.fillStyle(PAL.leafDark, 1);
  [[-18, -11], [0, -24], [18, -10], [-10, 3], [10, 4]].forEach(([dx, dy]) => g.fillRect(x + dx * s - 9 * s, y + dy * s, 22 * s, 18 * s));
  g.fillStyle(PAL.leafLight, 0.85);
  [[-10, -14], [4, -20], [-2, -3]].forEach(([dx, dy]) => g.fillRect(x + dx * s - 5 * s, y + dy * s, 14 * s, 12 * s));
  if (fruit) {
    g.fillStyle(PAL.goldBright, 1);
    g.fillRect(x - 10 * s, y - 5 * s, 4 * s, 4 * s);
    g.fillRect(x + 8 * s, y - 11 * s, 4 * s, 4 * s);
  }
}

export function drawChest(g, x, y, w = 42, h = 28, color = PAL.soil) {
  g.fillStyle(0x070b10, 0.42);
  g.fillRect(x + 2, y + 4, w, h);
  rect(g, x, y, w, h, color, PAL.ink, 2);
  rect(g, x + 3, y - 5, w - 6, 8, PAL.soilLight, PAL.ink, 2);
  rect(g, x + w / 2 - 4, y + 6, 8, 9, PAL.goldBright, PAL.soilDark, 1);
  g.lineStyle(2, PAL.gold, 0.6);
  g.lineBetween(x + 4, y + 4, x + w - 4, y + 4);
}

export function drawPedestal(g, x, y, w = 44, h = 36, accent = PAL.gold) {
  g.fillStyle(0x070b10, 0.44);
  g.fillEllipse(x, y + h / 2 + 2, w + 10, 11);
  rect(g, x - w / 2, y - h / 2, w, h, 0x3f5253, PAL.ink, 2);
  rect(g, x - w / 2 + 5, y - h / 2 - 6, w - 10, 8, accent, PAL.ink, 1);
  rect(g, x - 5, y - h / 2 - 14, 10, 8, accent, PAL.ink, 1);
}

export function drawRubble(g, x, y, scale = 1, color = PAL.stone) {
  const s = scale;
  [[-12, 4, 20, 10], [6, -5, 16, 12], [20, 5, 12, 8], [-22, -7, 13, 9]].forEach(([dx, dy, w, h]) => {
    stone(g, x + dx * s, y + dy * s, w * s, h * s, color);
  });
}

export function drawLotus(g, x, y, scale = 1) {
  const s = scale;
  g.fillStyle(0x4b9470, 0.92);
  g.fillEllipse(x, y + 1, 28 * s, 10 * s);
  g.fillStyle(0xe896ac, 1);
  g.fillRect(x - 8 * s, y - 5 * s, 16 * s, 5 * s);
  g.fillRect(x - 4 * s, y - 9 * s, 8 * s, 5 * s);
  g.fillStyle(PAL.goldBright, 1);
  g.fillRect(x - 2 * s, y - 2 * s, 4 * s, 4 * s);
}

export function createInteractable(scene, x, y, kind, symbolKey = null) {
  const c = scene.add.container(x, y).setDepth(5);
  const g = scene.add.graphics();
  const shadow = scene.add.ellipse(0, 17, 36, 10, 0x070b10, 0.45);
  c.add([shadow, g]);
  const gold = PAL.goldBright;
  const blue = PAL.blue;
  const red = PAL.brick;

  if (kind === 'clue') {
    rect(g, -15, -12, 30, 24, PAL.paper, PAL.soilDark, 2);
    rect(g, -10, -7, 20, 3, 0x9c7252);
    rect(g, -10, -1, 15, 2, 0x9c7252);
    rect(g, 6, 4, 6, 6, red, PAL.soilDark, 1);
    g.fillStyle(gold, 0.95);
    g.fillRect(-10, 5, 10, 3);
  } else if (kind === 'chest' || kind === 'map') {
    drawChest(g, -20, -10, 40, 25, kind === 'map' ? 0x6c684f : 0x8a5439);
    if (kind === 'map') {
      g.fillStyle(PAL.paper, 1);
      g.fillRect(-13, -18, 26, 9);
      g.fillStyle(red, 1);
      g.fillRect(-2, -19, 4, 11);
    }
  } else if (kind === 'fragment' || kind === 'puzzle') {
    rect(g, -19, -15, 38, 30, kind === 'fragment' ? 0x4b6e78 : 0x465e5c, PAL.ink, 2);
    drawRelief(g, -13, -9, 26, 18, gold);
    g.fillStyle(gold, 0.92);
    g.fillRect(-22, -5, 4, 10);
    g.fillRect(18, -5, 4, 10);
  } else if (kind === 'relic') {
    g.fillStyle(gold, 0.25);
    g.fillCircle(0, -3, 25);
    g.fillStyle(gold, 1);
    g.beginPath();
    g.moveTo(0, -23);
    g.lineTo(12, -3);
    g.lineTo(0, 16);
    g.lineTo(-12, -3);
    g.closePath();
    g.fillPath();
    g.fillStyle(red, 1);
    g.fillRect(-3, -11, 6, 13);
    g.fillStyle(0x6e4a32, 1);
    g.fillRect(-2, 14, 4, 9);
  } else if (kind === 'symbol') {
    g.fillStyle(blue, 0.26);
    g.fillCircle(0, 0, 21);
    g.lineStyle(2.5, gold, 0.96);
    g.strokeCircle(0, 0, 17);
    drawSymbolIcon(g, symbolKey || 'sun', 0, 0, 12, gold);
  } else if (kind === 'artifact') {
    drawPedestal(g, 0, 8, 34, 24, red);
    drawSymbolIcon(g, symbolKey || 'mask', 0, -10, 12, gold);
  } else if (kind === 'altar') {
    drawPedestal(g, 0, 8, 42, 26, gold);
    g.fillStyle(gold, 0.25);
    g.fillCircle(0, -13, 22);
    g.fillStyle(gold, 1);
    g.fillRect(-6, -21, 12, 12);
    g.fillRect(-3, -27, 6, 6);
  } else if (kind === 'collectible') {
    g.fillStyle(0x6eb6c7, 0.26);
    g.fillCircle(0, -2, 18);
    drawStar(g, -2, -5, 4, PAL.goldBright);
    g.lineStyle(2, PAL.blue, 0.95);
    g.strokeCircle(0, -2, 13);
  } else if (kind === 'npc' || kind === 'quizNpc') {
    drawNPC(g, symbolKey || 'jawa', 0);
    if (kind === 'quizNpc') {
      g.fillStyle(PAL.goldBright, 0.95);
      g.fillCircle(0, -30, 8);
      g.fillStyle(0x16242c, 1);
      g.fillRect(-2, -34, 4, 5);
      g.fillRect(-2, -27, 4, 2);
    }
  } else if (kind === 'portal') {
    g.fillStyle(PAL.blue, 0.25);
    g.fillEllipse(0, 0, 32, 46);
    g.lineStyle(2.5, PAL.goldBright, 0.95);
    g.strokeEllipse(0, 0, 26, 40);
    g.fillStyle(0xffffff, 0.85);
    g.fillEllipse(0, 0, 10, 20);
  } else if (kind === 'arenaGong') {
    g.fillStyle(PAL.gold, 0.25);
    g.fillCircle(0, 0, 24);
    g.fillStyle(0xc8923e, 1);
    g.fillCircle(0, 0, 16);
    g.lineStyle(2, PAL.goldBright, 1);
    g.strokeCircle(0, 0, 16);
    g.fillStyle(PAL.goldBright, 1);
    g.fillCircle(0, 0, 6);
  } else if (kind === 'book') {
    // Rich glowing leather-bound Nusantara Reading Book (Kisi-Kisi Ujian)
    g.fillStyle(PAL.goldBright, 0.25);
    g.fillCircle(0, -2, 22);
    g.fillStyle(0x5c2c1c, 1);
    g.fillRoundedRect(-15, -13, 30, 26, 4);
    g.lineStyle(2, PAL.goldBright, 0.95);
    g.strokeRoundedRect(-15, -13, 30, 26, 4);
    g.fillStyle(0xf6e9c8, 1);
    g.fillRect(-10, -9, 20, 18);
    g.fillStyle(0x8c3b28, 1);
    g.fillRect(-1, -9, 2, 18);
    g.fillStyle(0x6e472c, 0.85);
    g.fillRect(-8, -5, 5, 2);
    g.fillRect(-8, 0, 5, 2);
    g.fillRect(3, -5, 5, 2);
    g.fillRect(3, 0, 5, 2);
    g.fillStyle(0xc83a32, 1);
    g.fillRect(-2, 9, 4, 8);
  } else if (kind === 'sacredTorch') {
    g.fillStyle(PAL.gold, 0.14);
    g.fillCircle(0, -8, 12);
  } else {
    drawPedestal(g, 0, 8, 38, 26, gold);
  }
  return c;
}

/** Swaying ceremonial Indonesian Umbul-Umbul cloth banner */
export function drawUmbulUmbul(g, x, y, scale = 1, color = PAL.brick, secondary = PAL.goldBright, sway = 0) {
  const s = scale;
  g.lineStyle(2.5 * s, 0x8a643c, 0.95);
  g.lineBetween(x, y + 36 * s, x + sway * 0.4, y - 36 * s);

  // Tapered swaying pennant
  g.fillStyle(color, 0.95);
  g.beginPath();
  g.moveTo(x + sway * 0.35, y - 34 * s);
  g.lineTo(x + 16 * s + sway, y - 24 * s);
  g.lineTo(x + 13 * s + sway * 0.65, y + 2 * s);
  g.lineTo(x + 8 * s + sway * 0.3, y + 20 * s);
  g.lineTo(x + 1, y + 24 * s);
  g.closePath();
  g.fillPath();

  g.lineStyle(1.5 * s, secondary, 0.9);
  g.strokePath();
  // Small golden tassel at top
  g.fillStyle(secondary, 1);
  g.fillCircle(x + sway * 0.4, y - 36 * s, 3 * s);
}

/** Helper to trace a quadratic curve on Phaser 3 Graphics (which lacks quadraticCurveTo) */
function traceQuad(g, x0, y0, cx, cy, x1, y1, steps = 10) {
  for (let i = 1; i <= steps; i += 1) {
    const t = i / steps;
    const inv = 1 - t;
    const px = inv * inv * x0 + 2 * inv * t * cx + t * t * x1;
    const py = inv * inv * y0 + 2 * inv * t * cy + t * t * y1;
    g.lineTo(px, py);
  }
}

/** Iconic Minangkabau Rumah Gadang curved gonjong roofline */
export function drawRumahGadangRoof(g, x, y, scale = 1, roofCol = 0x5c261d, trim = PAL.goldBright) {
  const s = scale;
  // Supporting pillars
  rect(g, x - 92 * s, y + 6 * s, 184 * s, 44 * s, 0x6e3226, PAL.ink, 2);
  g.fillStyle(trim, 0.4);
  for (let px = -76; px <= 76; px += 38) {
    g.fillRect(x + px * s - 4 * s, y + 10 * s, 8 * s, 36 * s);
  }
  // Curved triple gonjong peaks
  g.fillStyle(roofCol, 1);
  g.beginPath();
  g.moveTo(x - 118 * s, y - 22 * s); // far left horn tip
  traceQuad(g, x - 118 * s, y - 22 * s, x - 78 * s, y + 6 * s, x - 48 * s, y - 26 * s);
  traceQuad(g, x - 48 * s, y - 26 * s, x - 24 * s, y - 2 * s, x, y - 38 * s);
  traceQuad(g, x, y - 38 * s, x + 24 * s, y - 2 * s, x + 48 * s, y - 26 * s);
  traceQuad(g, x + 48 * s, y - 26 * s, x + 78 * s, y + 6 * s, x + 118 * s, y - 22 * s);
  g.lineTo(x + 102 * s, y + 12 * s);
  g.lineTo(x - 102 * s, y + 12 * s);
  g.closePath();
  g.fillPath();
  g.lineStyle(2.2 * s, trim, 0.92);
  g.strokePath();
  // Golden finials
  [[-118, -22], [-48, -26], [0, -38], [48, -26], [118, -22]].forEach(([dx, dy]) => {
    g.fillStyle(trim, 1);
    g.fillCircle(x + dx * s, y + dy * s, 3 * s);
  });
}

/** Blooming Balinese Kamboja (Frangipani) tree */
export function drawKambojaTree(g, x, y, scale = 1) {
  const s = scale;
  g.fillStyle(0x070b10, 0.36);
  g.fillEllipse(x, y + 32 * s, 32 * s, 9 * s);
  g.fillStyle(0x614433, 1);
  g.fillRect(x - 4 * s, y + 2 * s, 8 * s, 30 * s);
  g.fillStyle(PAL.leafDark, 1);
  [[-14, -10], [0, -18], [14, -10], [-8, 0], [8, 0]].forEach(([dx, dy]) => {
    g.fillCircle(x + dx * s, y + dy * s, 12 * s);
  });
  g.fillStyle(PAL.leafLight, 0.85);
  [[-10, -14], [4, -16], [12, -8]].forEach(([dx, dy]) => {
    g.fillCircle(x + dx * s, y + dy * s, 7 * s);
  });
  // White-gold Kamboja blossoms
  [[-14, -12], [-2, -20], [10, -14], [15, -4], [-8, -2], [3, -6]].forEach(([dx, dy]) => {
    g.fillStyle(0xfff6e2, 0.96);
    g.fillCircle(x + dx * s, y + dy * s, 3.6 * s);
    g.fillStyle(PAL.goldBright, 1);
    g.fillCircle(x + dx * s, y + dy * s, 1.5 * s);
  });
}

/** Javanese Brass Gong on carved wooden stand */
export function drawGongStand(g, x, y, scale = 1) {
  const s = scale;
  g.fillStyle(0x070b10, 0.42);
  g.fillEllipse(x, y + 24 * s, 44 * s, 9 * s);
  // Carved stand frame
  rect(g, x - 20 * s, y - 22 * s, 6 * s, 46 * s, 0x5c3424, PAL.ink, 1);
  rect(g, x + 14 * s, y - 22 * s, 6 * s, 46 * s, 0x5c3424, PAL.ink, 1);
  rect(g, x - 26 * s, y - 26 * s, 52 * s, 8 * s, 0x7c3e2c, PAL.gold, 1.5);
  // Hanging bronze gong
  g.lineStyle(1.5, PAL.goldBright, 0.9);
  g.lineBetween(x - 6 * s, y - 18 * s, x - 6 * s, y - 8 * s);
  g.lineBetween(x + 6 * s, y - 18 * s, x + 6 * s, y - 8 * s);
  g.fillStyle(0xc8923e, 1);
  g.fillCircle(x, y + 2 * s, 14 * s);
  g.lineStyle(2, PAL.goldBright, 0.9);
  g.strokeCircle(x, y + 2 * s, 14 * s);
  g.fillStyle(PAL.goldBright, 1);
  g.fillCircle(x, y + 2 * s, 5 * s);
}

/** Stylized Nusantara Garuda-inspired golden winged crest */
export function drawGarudaCrest(g, x, y, scale = 1, color = PAL.goldBright, alpha = 0.92) {
  const s = scale;
  g.fillStyle(color, alpha * 0.25);
  g.fillCircle(x, y, 28 * s);
  g.fillStyle(color, alpha);
  // Left & Right sweeping wing feathers
  for (const dir of [-1, 1]) {
    g.beginPath();
    g.moveTo(x + dir * 6 * s, y + 4 * s);
    g.lineTo(x + dir * 42 * s, y - 14 * s);
    g.lineTo(x + dir * 32 * s, y - 2 * s);
    g.lineTo(x + dir * 38 * s, y + 4 * s);
    g.lineTo(x + dir * 24 * s, y + 10 * s);
    g.lineTo(x + dir * 18 * s, y + 18 * s);
    g.lineTo(x + dir * 6 * s, y + 12 * s);
    g.closePath();
    g.fillPath();
  }
  // Central shield
  g.fillStyle(0xb23a2c, alpha);
  g.beginPath();
  g.moveTo(x, y - 16 * s);
  g.lineTo(x + 12 * s, y - 6 * s);
  g.lineTo(x + 9 * s, y + 12 * s);
  g.lineTo(x, y + 20 * s);
  g.lineTo(x - 9 * s, y + 12 * s);
  g.lineTo(x - 12 * s, y - 6 * s);
  g.closePath();
  g.fillPath();
  g.lineStyle(1.8 * s, color, alpha);
  g.strokePath();
  // Inner golden star
  g.fillStyle(color, alpha);
  g.fillCircle(x, y + 1 * s, 4 * s);
}

/** Merah-Putih-Emas ceremonial ribbon strip */
export function drawBhinnekaRibbon(g, x, y, w = 220, h = 6) {
  rect(g, x, y, w, h / 2, 0xc83a32);
  rect(g, x, y + h / 2, w, h / 2, 0xf7f2e4);
  g.lineStyle(1, PAL.goldBright, 0.78);
  g.strokeRect(x, y, w, h);
}

/** Swift floating fire-spirit enemy (Kala Api) */
export function drawSpirit(g, scale = 1, hurt = false, frame = 0, telegraph = false) {
  g.clear();
  const s = scale;
  const hover = Math.sin(frame * 0.22) * 4 * s;
  g.fillStyle(0x060a0f, 0.36);
  g.fillEllipse(0, 18 * s, 20 * s, 6 * s);
  if (telegraph) {
    g.lineStyle(2, PAL.goldBright, 0.92);
    g.strokeCircle(0, hover, 21 * s);
  }
  const outer = hurt ? 0xffffff : 0xff7040;
  const inner = hurt ? 0xffd2b8 : 0xffe26a;
  g.fillStyle(outer, 0.32);
  g.fillCircle(0, hover, 17 * s);
  g.fillStyle(outer, 0.95);
  g.beginPath();
  g.moveTo(0, -18 * s + hover);
  g.lineTo(12 * s, -2 * s + hover);
  g.lineTo(9 * s, 10 * s + hover);
  g.lineTo(0, 15 * s + hover);
  g.lineTo(-9 * s, 10 * s + hover);
  g.lineTo(-12 * s, -2 * s + hover);
  g.closePath();
  g.fillPath();
  g.fillStyle(inner, 0.95);
  g.fillCircle(0, 1 * s + hover, 7 * s);
  g.fillStyle(0x281010, 1);
  g.fillRect(-4 * s, -2 * s + hover, 2.5 * s, 4 * s);
  g.fillRect(1.5 * s, -2 * s + hover, 2.5 * s, 4 * s);
}

/** Glowing power-up aura pickup (bara = ATK x2, kilat = speed/dash, tirta = shield) */
export function drawPowerup(g, type = 'bara', frame = 0) {
  g.clear();
  const bob = Math.sin(frame * 0.14) * 2.5;
  const color = type === 'kilat' ? 0x6ce8f8 : type === 'tirta' ? 0x7ef098 : 0xff8c42;
  g.fillStyle(0x070b10, 0.36);
  g.fillEllipse(0, 11, 16, 5);
  g.fillStyle(color, 0.28);
  g.fillCircle(0, bob, 13);
  g.lineStyle(2, color, 0.95);
  g.strokeCircle(0, bob, 9);
  g.fillStyle(0xffffff, 0.95);
  if (type === 'kilat') {
    g.fillTriangle(1, -6 + bob, -4, 1 + bob, 1, 1 + bob);
    g.fillTriangle(-1, 6 + bob, 4, -1 + bob, -1, -1 + bob);
  } else if (type === 'tirta') {
    g.fillCircle(0, 1 + bob, 4.5);
    g.fillTriangle(0, -6 + bob, -4.5, 0 + bob, 4.5, 0 + bob);
  } else {
    g.fillTriangle(0, -7 + bob, -5, 4 + bob, 5, 4 + bob);
    g.fillStyle(0xffe26a, 1);
    g.fillTriangle(0, -3 + bob, -2.5, 4 + bob, 2.5, 4 + bob);
  }
}

/** Golden glowing bonus treasure chest (Peti Harta Nusantara) */
export function drawTreasureChest(g, opened = false) {
  g.clear();
  g.fillStyle(0x070b10, 0.45);
  g.fillEllipse(0, 15, 38, 10);
  rect(g, -18, -7, 36, 20, opened ? 0x422a1e : 0x7e4228, PAL.ink, 2);
  if (opened) {
    rect(g, -18, -16, 36, 9, 0x563222, PAL.ink, 2);
    g.fillStyle(PAL.gold, 0.5);
    g.fillRect(-12, -5, 24, 5);
  } else {
    rect(g, -20, -13, 40, 8, 0xa85b34, PAL.goldBright, 1.5);
    g.fillStyle(PAL.goldBright, 1);
    g.fillRect(-5, -4, 10, 9);
    g.fillStyle(PAL.gold, 0.9);
    g.fillRect(-14, -7, 4, 20);
    g.fillRect(10, -7, 4, 20);
  }
}
