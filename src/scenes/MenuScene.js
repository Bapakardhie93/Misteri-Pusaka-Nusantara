import Phaser from 'phaser';
import { resetState, saveState } from '../data/gameState.js';
import {
  PAL,
  drawBatikDivider,
  drawBhinnekaRibbon,
  drawCompass,
  drawGarudaCrest,
  drawGunungan,
  drawKambojaTree,
  drawPalm,
  drawPlayer,
  drawRumahGadangRoof,
  drawSplitGate,
  drawStar,
  drawSuryaMandala,
  drawTemple,
  drawUmbulUmbul,
  ornamentFrame,
  panel,
  pixelBorder,
  rect,
  text,
} from '../utils/draw.js';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
    this.modal = null;
    this.stars = [];
    this.lanterns = [];
    this.petals = [];
    this.clouds = [];
    this.fireflies = [];
    this.banners = [];
    this.arkaGfx = null;
    this.mandala = null;
  }

  create() {
    this.state = this.registry.get('state');
    this.audio = this.registry.get('audio');
    this.stars = [];
    this.lanterns = [];
    this.petals = [];
    this.clouds = [];
    this.fireflies = [];
    this.banners = [];
    this.audio.startTheme('menu');

    this.drawBackdrop();
    this.drawMenu();
    this.cameras.main.fadeIn(500, 7, 13, 20);

    const onEnter = () => {
      if (this.modal) return;
      this.audio.sfx('gong');
      if (!this.state.firstRun) this.continueGame();
      else this.newGame();
    };
    this.input.keyboard.on('keydown-ENTER', onEnter);
    this.input.keyboard.on('keydown-SPACE', onEnter);
    this.input.keyboard.on('keydown-ESC', () => {
      if (this.modal) this.closeModal();
    });
    this.events.once('shutdown', () => {
      this.input.keyboard.off('keydown-ENTER', onEnter);
      this.input.keyboard.off('keydown-SPACE', onEnter);
    });
  }

  update(time, delta) {
    const dt = Math.min(delta, 50) / 1000;
    if (this.mandala) this.mandala.angle += dt * 7;

    this.stars.forEach((s, i) => {
      s.alpha = 0.35 + ((Math.sin(time * 0.0022 + i * 1.7) + 1) * 0.32);
    });

    this.clouds.forEach((c) => {
      c.x += c.speed * dt;
      if (c.x > 1060) c.x = -120;
    });

    this.lanterns.forEach((l) => {
      l.node.y -= l.speed * dt;
      l.glow.y = l.node.y;
      const sway = Math.sin(time * 0.0014 + l.phase) * 14;
      l.node.x = l.baseX + sway;
      l.glow.x = l.node.x;
      if (l.node.y < -30) {
        l.node.y = 410;
        l.baseX = 480 + Math.random() * 440;
      }
    });

    this.petals.forEach((p) => {
      p.node.x += p.vx * dt;
      p.node.y += p.vy * dt;
      p.node.angle += p.spin * dt;
      if (p.node.y > 550 || p.node.x > 980) {
        p.node.x = Math.random() * 900;
        p.node.y = -20;
      }
    });

    this.fireflies.forEach((f) => {
      f.node.x = f.x + Math.sin(time * 0.0011 + f.phase) * 18;
      f.node.y = f.y + Math.cos(time * 0.0015 + f.phase) * 11;
      f.node.alpha = 0.28 + ((Math.sin(time * 0.0032 + f.phase) + 1) * 0.34);
    });

    if (this.arkaGfx) {
      drawPlayer(this.arkaGfx, false, false, 'right', Math.floor(time / 180) % 4, 'idle', false, false);
    }

    this.banners.forEach((b) => {
      const sway = Math.sin(time * 0.0026 + b.phase) * 5;
      b.g.clear();
      drawUmbulUmbul(b.g, b.x, b.y, b.scale, b.color, b.secondary, sway);
    });
  }

  drawBackdrop() {
    // Rich multi-stop Nusantara golden-twilight sky gradient
    const sky = this.add.graphics();
    const bands = [
      [0, 56, 0x070d1a],
      [56, 54, 0x0d1a2e],
      [110, 54, 0x162b3e],
      [164, 52, 0x243e4c],
      [216, 48, 0x45494a],
      [264, 44, 0x7c5644],
      [308, 42, 0xb26d47],
      [350, 48, 0x46302f],
      [398, 142, 0x0c1720],
    ];
    bands.forEach(([y, h, col]) => rect(sky, 0, y, 960, h, col));

    // Faint Kawung batik texture woven into the upper night sky
    this.add.tileSprite(480, 140, 960, 280, 'pattern-batik').setAlpha(0.55);

    // Twinkling stars
    for (let i = 0; i < 40; i += 1) {
      const sg = this.add.graphics();
      drawStar(sg, (i * 97 + 23) % 930 + 15, 18 + (i * 41) % 165, i % 6 === 0 ? 3 : 2, i % 3 === 0 ? PAL.goldBright : 0xc8e4df);
      this.stars.push(sg);
    }

    // Rotating radiant Surya Majapahit halo behind the golden moon
    this.mandala = this.add.graphics().setPosition(740, 178).setAlpha(0.32);
    drawSuryaMandala(this.mandala, 128, PAL.goldBright, 0.55);

    // Volumetric additive golden sunset/moon glow
    this.add.image(740, 188, 'glow-gold').setScale(3.8).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.58);
    sky.fillStyle(0xffeaac, 0.96);
    sky.fillCircle(740, 188, 46);

    // Drifting translucent twilight clouds
    for (let i = 0; i < 5; i += 1) {
      const cx = (i * 230) % 980;
      const cy = 92 + (i % 3) * 44;
      const cl = this.add.ellipse(cx, cy, 150 + (i % 2) * 50, 22, 0xffd29a, 0.1);
      cl.speed = 6 + (i % 3) * 3;
      this.clouds.push(cl);
    }

    // Layered volcanic mountains (Gunung Nusantara silhouette)
    sky.fillStyle(0x1f2d3a, 1);
    sky.beginPath();
    sky.moveTo(0, 355); sky.lineTo(145, 224); sky.lineTo(295, 342);
    sky.lineTo(475, 186); sky.lineTo(660, 345); sky.lineTo(825, 206);
    sky.lineTo(960, 318); sky.lineTo(960, 412); sky.lineTo(0, 412);
    sky.closePath(); sky.fillPath();

    // Warm sunlit mist layer between mountain ridges
    this.add.rectangle(480, 340, 960, 48, 0xf2a866, 0.12);

    sky.fillStyle(0x14242d, 1);
    sky.beginPath();
    sky.moveTo(0, 378); sky.lineTo(210, 286); sky.lineTo(395, 378);
    sky.lineTo(560, 272); sky.lineTo(750, 372); sky.lineTo(905, 294);
    sky.lineTo(960, 354); sky.lineTo(960, 420); sky.lineTo(0, 420);
    sky.closePath(); sky.fillPath();

    // Grand Candi Temple, Balinese Split Gate & Minangkabau Rumah Gadang silhouette!
    drawTemple(sky, 740, 298, 1.45, 0x243a42, PAL.goldBright);
    drawSplitGate(sky, 594, 346, 0.85, 0x243a42, 0x9c4c38);
    drawRumahGadangRoof(sky, 882, 354, 0.62, 0x4b241c, PAL.goldBright);
    this.add.image(740, 356, 'glow-gold').setScale(1.8).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.32);

    // Swaying ceremonial Merah-Putih & Gold Umbul-umbul banners!
    [[530, 368, 0.8, 0xc83a32, PAL.white], [656, 368, 0.8, PAL.goldBright, PAL.brick], [824, 368, 0.72, 0xc83a32, PAL.white]].forEach(([bx, by, sc, c1, c2]) => {
      const bg = this.add.graphics();
      this.banners.push({ g: bg, x: bx, y: by, scale: sc, color: c1, secondary: c2, phase: bx * 0.04 });
      drawUmbulUmbul(bg, bx, by, sc, c1, c2, 0);
    });

    // Blooming Kamboja accent on the foreground terrace
    drawKambojaTree(sky, 678, 396, 0.85);

    // Reflective dark water pool with golden moon ripples
    this.add.tileSprite(480, 470, 960, 140, 'tile-water-bali').setAlpha(0.6);
    for (let y = 408; y < 536; y += 14) {
      const w = Math.max(40, 180 - (y - 408) * 0.4);
      rect(sky, 740 - w / 2 + Math.sin(y) * 14, y, w, 4, 0xffd27a, null, 0, 0.25);
    }

    // Foreground carved stone terrace where Arka stands
    rect(sky, 0, 392, 960, 18, 0x2a3b40, 0x0a1116, 2);
    rect(sky, 505, 424, 175, 116, 0x1e2c32, 0x0a1116, 2);
    for (let x = 24; x < 960; x += 98) {
      if (x > 500 && x < 690) continue;
      drawPalm(sky, x, 426, x % 196 ? 0.9 : 1.15);
    }

    // Live animated Arka gazing at the golden temple!
    this.arkaGfx = this.add.graphics().setPosition(562, 412).setScale(1.35);

    // Rising glowing Lampion paper lanterns
    for (let i = 0; i < 8; i += 1) {
      const lx = 510 + (i * 58) % 410;
      const ly = 140 + (i * 49) % 280;
      const glow = this.add.image(lx, ly, 'glow-gold').setScale(0.48).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.45);
      const node = this.add.rectangle(lx, ly, 8, 11, 0xffd27a, 0.95).setStrokeStyle(1, 0xb85e3a);
      this.lanterns.push({ node, glow, baseX: lx, speed: 12 + (i % 4) * 5, phase: i * 1.3 });
    }

    // Drifting golden fireflies
    for (let i = 0; i < 16; i += 1) {
      const fx = 460 + (i * 53) % 480;
      const fy = 200 + (i * 41) % 270;
      const dot = this.add.circle(fx, fy, i % 3 === 0 ? 3 : 2, PAL.goldBright, 0.65);
      this.fireflies.push({ node: dot, x: fx, y: fy, phase: i * 0.85 });
    }

    // Drifting Kamboja flower petals
    for (let i = 0; i < 14; i += 1) {
      const p = this.add.image(Math.random() * 960, Math.random() * 540, 'particle-petal').setScale(0.75 + Math.random() * 0.5).setAlpha(0.7);
      this.petals.push({ node: p, vx: 18 + Math.random() * 18, vy: 14 + Math.random() * 16, spin: 25 + Math.random() * 35 });
    }

    // Glassmorphic Royal Title Card on the left
    panel(this, 36, 30, 456, 480, 0x09141d, 0.9, PAL.goldBright, 12);
    this.add.tileSprite(264, 270, 444, 468, 'pattern-parang').setAlpha(0.38);
    const frame = this.add.graphics();
    ornamentFrame(frame, 48, 42, 432, 456, PAL.goldBright);
    drawBhinnekaRibbon(frame, 74, 48, 380, 6);
    drawGarudaCrest(frame, 424, 96, 0.62, PAL.goldBright, 0.92);
    drawBatikDivider(frame, 72, 456, 162, PAL.goldBright);

    // Compact live journey badge on bottom-right
    panel(this, 694, 436, 232, 72, 0x09141d, 0.88, 0x62807a, 10);
    const comp = this.add.graphics();
    drawCompass(comp, 728, 472, 16);
    text(this, 'SKOR TERBAIK', 758, 449, 8, '#f4cb6a', { fontStyle: 'bold' });
    text(this, `${this.state.score || 0} POIN`, 758, 463, 14, '#f7f2e4', { fontStyle: 'bold' });
    text(this, `KOLEKSI ${this.state.collectibles?.length || 0}/5  •  KOIN ${this.state.coins || 0}`, 758, 484, 8, '#a6c2b8');
  }

  menuButton(label, sublabel, y, fn, accent = PAL.gold, disabled = false, keyHint = '') {
    const container = this.add.container(264, y);
    const bg = this.add.rectangle(0, 0, 384, 46, disabled ? 0x131e26 : 0x152834, 0.96)
      .setStrokeStyle(2, disabled ? 0x3b4d53 : accent, 0.92)
      .setInteractive({ useHandCursor: !disabled });
    const stripe = this.add.rectangle(-186, 0, 6, 30, disabled ? 0x3b4d53 : accent, 0.98);
    const glyph = label.startsWith('MULAI') ? '✦' : label.startsWith('LANJUT') ? '▶' : label.startsWith('PENGATURAN') ? '⚙' : '◈';
    const icon = this.add.text(-162, -1, glyph, { fontFamily: 'monospace', fontSize: '16px', color: disabled ? '#657572' : '#ffe296' }).setOrigin(0.5);
    const title = text(this, label, -138, -9, 13, disabled ? '#7f8d88' : '#f7f2e4', { fontStyle: 'bold' });
    const sub = text(this, sublabel, -138, 7, 8, disabled ? '#5a6864' : '#9bb8af');
    container.add([bg, stripe, icon, title, sub]);
    if (keyHint) {
      container.add(text(this, keyHint, 174, 0, 8, disabled ? '#566461' : '#ffe296', { origin: 1, fontStyle: 'bold' }));
    }

    if (!disabled) {
      bg.on('pointerover', () => {
        this.audio.sfx('hover');
        bg.setFillStyle(0x274754);
        stripe.setFillStyle(PAL.goldBright);
        title.setColor('#ffe296');
        this.tweens.add({ targets: container, scale: 1.025, duration: 110, ease: 'Power2' });
      });
      bg.on('pointerout', () => {
        bg.setFillStyle(0x152834);
        stripe.setFillStyle(accent);
        title.setColor('#f7f2e4');
        this.tweens.add({ targets: container, scale: 1, duration: 110, ease: 'Power2' });
      });
      bg.on('pointerdown', () => {
        this.audio.sfx('click');
        fn();
      });
    }
    return container;
  }

  drawMenu() {
    text(this, 'MISTERI', 74, 64, 40, '#f7f2e4', { fontStyle: 'bold' });
    text(this, 'PUSAKA NUSANTARA', 74, 108, 22, '#ffe296', { fontStyle: 'bold' });
    text(this, 'JAWA • BALI • SUMATERA • KALIMANTAN • SULAWESI • PAPUA', 76, 138, 7.5, '#c7dcd4', { fontStyle: 'bold' });

    text(
      this,
      'Jelajahi candi batu, taman tirta koi & rumah gadang.\nPecahkan kendi & peti harta, aktifkan MODE SAKTI,\ndan satukan warisan Bhinneka Tunggal Ika!',
      76, 174, 11, '#e6ede6', { lineSpacing: 5 },
    );

    this.menuButton('MULAI PERJALANAN', 'Mulai baru dari Rumah Joglo Arka', 274, () => this.newGame(), PAL.goldBright, false, 'BARU');
    this.menuButton(
      'LANJUTKAN',
      this.state.firstRun ? 'Belum ada checkpoint tersimpan' : `Lanjut di ${this.state.level.toUpperCase()}`,
      328,
      () => this.continueGame(),
      this.state.firstRun ? 0x3b4d53 : PAL.ok,
      this.state.firstRun,
      this.state.firstRun ? '' : 'ENTER',
    );
    this.menuButton('PENGATURAN SUARA', 'Atur gamelan, efek keris & ambience', 382, () => this.settings(), PAL.blue, false, 'AUDIO');
    this.menuButton('PANDUAN & KREDIT', 'Kontrol lengkap dan info proyek', 436, () => this.credits(), PAL.brick, false, 'INFO');

    text(this, 'WASD Gerak · Shift Dash · K Keris · E Aksi · M Peta', 74, 476, 8, '#8aa79f');
  }

  newGame() {
    const next = resetState();
    this.registry.set('state', next);
    this.state = next;
    this.audio.sfx('gong');
    this.cameras.main.fadeOut(380, 7, 13, 20);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('GameScene'));
  }

  continueGame() {
    this.audio.sfx('gong');
    this.cameras.main.fadeOut(380, 7, 13, 20);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.start(this.state.level === 'ending' ? 'EndingScene' : 'GameScene');
    });
  }

  modalBase(title) {
    this.closeModal();
    this.modal = this.add.container(0, 0).setDepth(50);
    const shade = this.add.rectangle(480, 270, 960, 540, 0x04070b, 0.82).setInteractive();
    const box = panel(this, 172, 70, 616, 400, 0x0d1a24, 0.99, PAL.goldBright, 12);
    pixelBorder(box, 186, 84, 588, 372, PAL.gold);
    this.modal.add([shade, box]);
    this.modal.add(text(this, title, 480, 118, 22, '#ffe296', { origin: 0.5, fontStyle: 'bold' }));
    return this.modal;
  }

  closeModal() {
    if (this.modal) {
      this.modal.destroy();
      this.modal = null;
    }
  }

  settings() {
    const m = this.modalBase('PENGATURAN AUDIO');
    const s = this.state.settings;
    m.add(text(this, 'Klik atau seret bilah untuk mengatur suasana audio.', 480, 148, 10, '#9bb6ad', { origin: 0.5 }));

    const items = [['MASTER', 'master'], ['GAMELAN', 'music'], ['EFEK SFX', 'sfx'], ['AMBIENCE', 'ambience']];
    items.forEach(([label, key], i) => {
      const y = 200 + i * 42;
      m.add(text(this, label, 232, y, 11, '#e8ede4', { fontStyle: 'bold' }).setOrigin(0, 0.5));
      const trackX = 352;
      const trackW = 286;
      const bar = this.add.rectangle(trackX + trackW / 2, y, trackW, 14, 0x203540).setStrokeStyle(1, 0x5d7e79).setOrigin(0.5);
      const fill = this.add.rectangle(trackX + 2, y, Math.max(8, s[key] * (trackW - 4)), 10, PAL.goldBright).setOrigin(0, 0.5);
      const pct = text(this, `${Math.round(s[key] * 100)}%`, trackX + trackW + 18, y, 10, '#ffe296', { fontStyle: 'bold' }).setOrigin(0, 0.5);

      const updateVal = (px) => {
        const v = Phaser.Math.Clamp((px - trackX) / trackW, 0, 1);
        s[key] = v;
        fill.width = Math.max(8, v * (trackW - 4));
        pct.setText(`${Math.round(v * 100)}%`);
        this.audio.set(key, v);
        saveState(this.state);
      };

      bar.setInteractive({ useHandCursor: true });
      bar.on('pointerdown', (p) => { updateVal(p.x); this.audio.sfx('click'); });
      bar.on('pointermove', (p) => { if (p.isDown) updateVal(p.x); });
      m.add([bar, fill, pct]);
    });

    const muteBg = this.add.rectangle(480, 380, 230, 34, 0x192d38).setStrokeStyle(2, s.muted ? PAL.danger : PAL.ok).setInteractive({ useHandCursor: true });
    const muteTxt = text(this, s.muted ? '🔇  SUARA: NONAKTIF' : '🔊  SUARA: AKTIF', 480, 380, 11, s.muted ? '#f2a48a' : '#b4e8b8', { origin: 0.5, fontStyle: 'bold' });
    muteBg.on('pointerdown', () => {
      s.muted = !s.muted;
      this.audio.apply();
      saveState(this.state);
      this.audio.sfx('click');
      this.settings();
    });

    const closeBg = this.add.rectangle(480, 428, 174, 34, 0x263f4c).setStrokeStyle(2, PAL.gold).setInteractive({ useHandCursor: true });
    const closeTxt = text(this, 'KEMBALI', 480, 428, 11, '#f7f2e4', { origin: 0.5, fontStyle: 'bold' });
    closeBg.on('pointerdown', () => { this.audio.sfx('click'); this.closeModal(); });
    m.add([muteBg, muteTxt, closeBg, closeTxt]);
  }

  credits() {
    const m = this.modalBase('PANDUAN & TENTANG KARYA');
    m.add(text(this, 'KONTROL PERMAINAN', 326, 164, 11, '#ffe296', { origin: 0.5, fontStyle: 'bold' }));
    m.add(text(
      this,
      'WASD / PANAH  Gerak menjelajah\nSHIFT  Dash Kilat & kebal sesaat\nK / J / KLIK  Combo Tebas Keris\nQ / L / KLIK KANAN  Gelombang Keris\nB  Warung Pusaka & upgrade\nE / SPACE  Interaksi  •  I Tas  •  M Peta',
      326, 224, 9, '#e2e9e0', { origin: 0.5, align: 'center', lineSpacing: 7 },
    ));
    m.add(text(this, 'KELOMPOK 3', 634, 164, 11, '#ffe296', { origin: 0.5, fontStyle: 'bold' }));
    m.add(text(
      this,
      'Widya Amelia\n202410370110053  •  Ketua Kelompok\n\nSatriya Dwi Mahardhika\n202410370110248  •  Analyst\n\nJulianda Wardojo\n202410370110416  •  Analyst\n\nRhiwhuga Dwi. S\n202410370110161  •  User Experience\n\nAbdul Halim\n202410370110016  •  User Experience\n\nM. Shobahush Sururi. S\n202410370110412  •  Designer',
      634, 218, 8, '#e2e9e0', { origin: 0.5, align: 'center', lineSpacing: 3 },
    ));
    m.add(text(this, 'Misteri Pusaka Nusantara  •  Diperbarui 28 Oktober 2026', 480, 390, 8, '#9bb6ad', { origin: 0.5 }));
    const closeBg = this.add.rectangle(480, 428, 174, 34, 0x263f4c).setStrokeStyle(2, PAL.gold).setInteractive({ useHandCursor: true });
    const closeTxt = text(this, 'KEMBALI', 480, 428, 11, '#f7f2e4', { origin: 0.5, fontStyle: 'bold' });
    closeBg.on('pointerdown', () => { this.audio.sfx('click'); this.closeModal(); });
    m.add([closeBg, closeTxt]);
  }
}
