/**
 * Procedural CanvasTexture bakery for rich, painterly Nusantara tile surfaces,
 * volumetric additive glow sprites, batik patterns, and soft particles.
 * Executed once in BootScene so runtime stays silky-smooth at 60 FPS.
 */

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function register(scene, key, canvas) {
  if (scene.textures.exists(key)) return;
  scene.textures.addCanvas(key, canvas);
}

function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function bakeGlow(scene, key, r, g, b, size = 128) {
  const [c, ctx] = makeCanvas(size, size);
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, `rgba(${r},${g},${b},1)`);
  grad.addColorStop(0.28, `rgba(${r},${g},${b},0.55)`);
  grad.addColorStop(0.62, `rgba(${r},${g},${b},0.16)`);
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  register(scene, key, c);
}

function bakeWoodTile(scene) {
  const [c, ctx] = makeCanvas(128, 128);
  const rand = seededRandom(11);
  ctx.fillStyle = '#6f4c32';
  ctx.fillRect(0, 0, 128, 128);

  // Horizontal teak planks with warm grain & seams
  for (let row = 0; row < 4; row += 1) {
    const y = row * 32;
    const shade = row % 2 === 0 ? '#7c563a' : '#6b4930';
    ctx.fillStyle = shade;
    ctx.fillRect(0, y + 1, 128, 30);

    // Subtle wood grain fibers
    for (let i = 0; i < 16; i += 1) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(244,206,142,0.06)' : 'rgba(30,18,10,0.12)';
      ctx.fillRect(0, y + 2 + rand() * 26, 128, 1 + rand() * 1.5);
    }

    // Plank seam & staggered vertical joint
    ctx.fillStyle = 'rgba(24,14,8,0.52)';
    ctx.fillRect(0, y, 128, 2);
    const joint = ((row * 53 + 24) % 96) + 16;
    ctx.fillRect(joint, y, 2, 32);

    // Brass nail dots
    ctx.fillStyle = 'rgba(218,176,98,0.38)';
    ctx.fillRect(joint - 5, y + 6, 2, 2);
    ctx.fillRect(joint - 5, y + 24, 2, 2);
    ctx.fillRect(joint + 5, y + 6, 2, 2);
    ctx.fillRect(joint + 5, y + 24, 2, 2);

    // Warm edge highlight
    ctx.fillStyle = 'rgba(255,222,165,0.08)';
    ctx.fillRect(0, y + 2, 128, 2);
  }
  register(scene, 'tile-wood', c);
}

function bakeStoneJawaTile(scene) {
  const [c, ctx] = makeCanvas(128, 128);
  const rand = seededRandom(22);
  ctx.fillStyle = '#4c5858';
  ctx.fillRect(0, 0, 128, 128);

  // Andesite volcanic temple blocks with dappled grain & moss
  for (let row = 0; row < 4; row += 1) {
    const offset = row % 2 === 0 ? 0 : 32;
    for (let col = -1; col < 3; col += 1) {
      const x = col * 64 + offset;
      const y = row * 32;
      const tone = 72 + Math.floor(rand() * 20);
      ctx.fillStyle = `rgb(${tone}, ${tone + 10}, ${tone + 9})`;
      ctx.fillRect(x + 2, y + 2, 60, 28);

      // Top highlight & bottom bevel
      ctx.fillStyle = 'rgba(212,226,216,0.12)';
      ctx.fillRect(x + 2, y + 2, 60, 3);
      ctx.fillStyle = 'rgba(18,26,28,0.32)';
      ctx.fillRect(x + 2, y + 27, 60, 3);

      // Volcanic speckles
      for (let i = 0; i < 18; i += 1) {
        ctx.fillStyle = rand() > 0.5 ? 'rgba(20,28,28,0.2)' : 'rgba(210,224,214,0.09)';
        ctx.fillRect(x + 4 + rand() * 54, y + 4 + rand() * 22, 2 + rand() * 2, 2);
      }

      // Moss tufts along cracks
      if (rand() > 0.58) {
        ctx.fillStyle = 'rgba(84,132,78,0.36)';
        ctx.fillRect(x + 2 + rand() * 20, y + 1, 8 + rand() * 14, 4);
      }
      // Subtle relief carve mark
      if (rand() > 0.72) {
        ctx.strokeStyle = 'rgba(212,170,91,0.12)';
        ctx.strokeRect(x + 12, y + 8, 40, 16);
      }
    }
  }
  register(scene, 'tile-stone-jawa', c);
}

function bakeGrassBaliTile(scene) {
  const [c, ctx] = makeCanvas(128, 128);
  const rand = seededRandom(33);
  ctx.fillStyle = '#2c5942';
  ctx.fillRect(0, 0, 128, 128);

  // Soft mossy patches
  for (let i = 0; i < 24; i += 1) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(92,158,98,0.26)' : 'rgba(26,56,42,0.28)';
    ctx.beginPath();
    ctx.arc(rand() * 128, rand() * 128, 10 + rand() * 18, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine grass blades
  for (let i = 0; i < 90; i += 1) {
    const gx = rand() * 128;
    const gy = rand() * 128;
    ctx.fillStyle = rand() > 0.35 ? 'rgba(132,196,120,0.32)' : 'rgba(196,226,154,0.24)';
    ctx.fillRect(gx, gy, 2, 4 + rand() * 3);
  }

  // Scattered Kamboja / frangipani petals
  for (let i = 0; i < 6; i += 1) {
    const px = 8 + rand() * 112;
    const py = 8 + rand() * 112;
    ctx.fillStyle = 'rgba(255,244,218,0.75)';
    ctx.fillRect(px, py, 3, 3);
    ctx.fillStyle = 'rgba(244,196,88,0.85)';
    ctx.fillRect(px + 1, py + 1, 1, 1);
  }
  register(scene, 'tile-grass-bali', c);
}

function bakeWaterBaliTile(scene) {
  const [c, ctx] = makeCanvas(128, 128);
  const rand = seededRandom(44);
  ctx.fillStyle = '#1f5e6c';
  ctx.fillRect(0, 0, 128, 128);

  // Subtle caustic shimmer pools
  for (let i = 0; i < 18; i += 1) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(98,196,198,0.18)' : 'rgba(14,56,68,0.25)';
    ctx.beginPath();
    ctx.ellipse(rand() * 128, rand() * 128, 12 + rand() * 20, 4 + rand() * 8, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(182,240,236,0.16)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 8; i += 1) {
    const wx = rand() * 100;
    const wy = 8 + i * 16;
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.quadraticCurveTo(wx + 14, wy - 4, wx + 28, wy);
    ctx.stroke();
  }
  register(scene, 'tile-water-bali', c);
}

function bakeBrickSumatraTile(scene) {
  const [c, ctx] = makeCanvas(128, 128);
  const rand = seededRandom(55);
  ctx.fillStyle = '#4e2b22';
  ctx.fillRect(0, 0, 128, 128);

  // Warm terracotta Muaro Jambi brick paving
  for (let row = 0; row < 4; row += 1) {
    const offset = row % 2 === 0 ? 0 : 24;
    for (let col = -1; col < 4; col += 1) {
      const x = col * 48 + offset;
      const y = row * 32;
      const r = 124 + Math.floor(rand() * 28);
      const g = 66 + Math.floor(rand() * 18);
      const b = 48 + Math.floor(rand() * 14);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x + 2, y + 2, 44, 28);

      ctx.fillStyle = 'rgba(246,188,128,0.14)';
      ctx.fillRect(x + 2, y + 2, 44, 3);
      ctx.fillStyle = 'rgba(42,18,12,0.34)';
      ctx.fillRect(x + 2, y + 27, 44, 3);

      // Warm golden dust & chips
      for (let i = 0; i < 12; i += 1) {
        ctx.fillStyle = rand() > 0.5 ? 'rgba(240,192,130,0.1)' : 'rgba(34,16,12,0.18)';
        ctx.fillRect(x + 4 + rand() * 38, y + 4 + rand() * 22, 2, 2);
      }
      if (rand() > 0.72) {
        ctx.fillStyle = 'rgba(92,136,72,0.32)';
        ctx.fillRect(x + 2 + rand() * 16, y + 1, 7 + rand() * 10, 4);
      }
    }
  }
  register(scene, 'tile-brick-sumatra', c);
}

function bakeCosmicTile(scene) {
  const [c, ctx] = makeCanvas(128, 128);
  const rand = seededRandom(66);
  ctx.fillStyle = '#182436';
  ctx.fillRect(0, 0, 128, 128);

  // Subtle carved Kawung batik stone pattern
  ctx.strokeStyle = 'rgba(212,170,91,0.12)';
  ctx.lineWidth = 1.5;
  for (let y = 0; y <= 128; y += 64) {
    for (let x = 0; x <= 128; x += 64) {
      ctx.beginPath();
      ctx.ellipse(x + 32, y + 16, 14, 24, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(x + 32, y + 48, 14, 24, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 32, 24, 14, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(x + 48, y + 32, 24, 14, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(246,220,146,0.16)';
      ctx.beginPath();
      ctx.arc(x + 32, y + 32, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Tiny stardust specks
  for (let i = 0; i < 20; i += 1) {
    ctx.fillStyle = 'rgba(244,218,148,0.22)';
    ctx.fillRect(rand() * 128, rand() * 128, 1.5, 1.5);
  }
  register(scene, 'tile-cosmic', c);
}

function bakeBatikOverlay(scene) {
  const [c, ctx] = makeCanvas(64, 64);
  ctx.clearRect(0, 0, 64, 64);
  ctx.strokeStyle = 'rgba(244,203,106,0.08)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(32, 16, 10, 16, 0, 0, Math.PI * 2);
  ctx.ellipse(32, 48, 10, 16, 0, 0, Math.PI * 2);
  ctx.ellipse(16, 32, 16, 10, 0, 0, Math.PI * 2);
  ctx.ellipse(48, 32, 16, 10, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(244,203,106,0.1)';
  ctx.beginPath();
  ctx.arc(32, 32, 2.5, 0, Math.PI * 2);
  ctx.fill();
  register(scene, 'pattern-batik', c);
}

/** Javanese Parang diagonal wave batik motif */
function bakeParangOverlay(scene) {
  const [c, ctx] = makeCanvas(64, 64);
  ctx.clearRect(0, 0, 64, 64);
  ctx.strokeStyle = 'rgba(244,203,106,0.14)';
  ctx.lineWidth = 2.2;
  for (let i = -1; i <= 2; i += 1) {
    const off = i * 32;
    ctx.beginPath();
    ctx.moveTo(off, 64);
    ctx.quadraticCurveTo(off + 16, 32, off + 32, 0);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,226,150,0.12)';
    ctx.beginPath();
    ctx.arc(off + 16, 32, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  register(scene, 'pattern-parang', c);
}

/** Sumatran Songket golden diamond weave motif */
function bakeSongketOverlay(scene) {
  const [c, ctx] = makeCanvas(48, 48);
  ctx.clearRect(0, 0, 48, 48);
  ctx.strokeStyle = 'rgba(255,214,112,0.16)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(24, 2);
  ctx.lineTo(46, 24);
  ctx.lineTo(24, 46);
  ctx.lineTo(2, 24);
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = 'rgba(232,135,90,0.14)';
  ctx.beginPath();
  ctx.moveTo(24, 12);
  ctx.lineTo(36, 24);
  ctx.lineTo(24, 36);
  ctx.lineTo(12, 24);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,226,150,0.22)';
  ctx.fillRect(22, 22, 4, 4);
  register(scene, 'pattern-songket', c);
}

function bakeParticles(scene) {
  // Golden petal
  const [p1, ctx1] = makeCanvas(16, 16);
  ctx1.fillStyle = '#fff3cf';
  ctx1.beginPath();
  ctx1.ellipse(8, 8, 6, 3.2, -0.4, 0, Math.PI * 2);
  ctx1.fill();
  ctx1.fillStyle = '#f4cb6a';
  ctx1.beginPath();
  ctx1.arc(6, 8, 2, 0, Math.PI * 2);
  ctx1.fill();
  register(scene, 'particle-petal', p1);

  // Floating leaf
  const [p2, ctx2] = makeCanvas(16, 16);
  ctx2.fillStyle = '#79b86c';
  ctx2.beginPath();
  ctx2.ellipse(8, 8, 6, 2.8, 0.3, 0, Math.PI * 2);
  ctx2.fill();
  register(scene, 'particle-leaf', p2);

  // Golden sparkle confetti
  const [p3, ctx3] = makeCanvas(12, 12);
  ctx3.fillStyle = '#ffe296';
  ctx3.fillRect(3, 3, 6, 6);
  ctx3.fillStyle = '#ffffff';
  ctx3.fillRect(4, 4, 2, 2);
  register(scene, 'particle-gold', p3);
}

export function bakeTextures(scene) {
  bakeGlow(scene, 'glow-gold', 255, 198, 92, 160);
  bakeGlow(scene, 'glow-amber', 248, 134, 62, 160);
  bakeGlow(scene, 'glow-cyan', 102, 214, 224, 160);
  bakeGlow(scene, 'glow-jade', 110, 224, 146, 160);
  bakeGlow(scene, 'glow-red', 240, 102, 72, 140);
  bakeGlow(scene, 'glow-white', 255, 244, 210, 128);
  bakeWoodTile(scene);
  bakeStoneJawaTile(scene);
  bakeGrassBaliTile(scene);
  bakeWaterBaliTile(scene);
  bakeBrickSumatraTile(scene);
  bakeCosmicTile(scene);
  bakeBatikOverlay(scene);
  bakeParangOverlay(scene);
  bakeSongketOverlay(scene);
  bakeParticles(scene);
}
