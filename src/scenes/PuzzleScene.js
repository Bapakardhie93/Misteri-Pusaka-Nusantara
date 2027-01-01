import Phaser from 'phaser';
import { getPuzzleDefinition } from '../data/puzzleDefinitions.js';
import { NUSANTARA_TRIVIA } from '../data/levels.js';
import { PAL, drawBatikDivider, drawBhinnekaRibbon, drawGunungan, drawSymbolIcon, ornamentFrame, panel, text } from '../utils/draw.js';

/** Ruang puzzle interaktif visual dengan atmosfer candi batik & efek emas. */
export class PuzzleScene extends Phaser.Scene {
  constructor() {
    super('PuzzleScene');
    this.nodes = [];
    this.inputValues = [];
    this.hintIndex = 0;
    this.moves = 0;
    this.won = false;
  }

  create(data) {
    this.parent = this.scene.get('GameScene');
    this.audio = this.registry.get('audio');
    this.type = data.type;
    this.title = data.title;
    this.definition = getPuzzleDefinition(this.type);
    this.nodes = [];
    this.inputValues = [];
    this.hintIndex = 0;
    this.moves = 0;
    this.won = false;
    this.tileNodes = [];
    this.slotGraphics = null;

    this.drawBase();
    this.renderPuzzle();

    const onEsc = () => this.leave();
    this.input.keyboard.on('keydown-ESC', onEsc);
    this.events.once('shutdown', () => this.input.keyboard.off('keydown-ESC', onEsc));
  }

  keep(node) {
    this.nodes.push(node);
    return node;
  }

  drawBase() {
    this.keep(this.add.rectangle(480, 270, 960, 540, 0x04070c, 0.88).setDepth(0).setInteractive());
    this.keep(panel(this, 64, 28, 832, 484, 0x0b1620, 0.99, PAL.goldBright, 12).setDepth(1));
    this.keep(this.add.tileSprite(480, 270, 820, 472, 'pattern-batik').setDepth(2).setAlpha(0.5));
    this.keep(this.add.image(480, 240, 'glow-gold').setScale(3.2, 2.2).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.14).setDepth(2));

    const ornament = this.keep(this.add.graphics().setDepth(3));
    ornamentFrame(ornament, 78, 42, 804, 456, PAL.goldBright);
    drawBhinnekaRibbon(ornament, 310, 44, 340, 5);
    drawBatikDivider(ornament, 118, 842, 116, PAL.gold);
    drawBatikDivider(ornament, 118, 842, 424, PAL.gold);
    drawGunungan(ornament, 122, 74, 0.48, PAL.gold, 0.85);
    drawGunungan(ornament, 838, 74, 0.48, PAL.gold, 0.85);

    this.keep(text(this, this.title, 480, 68, 22, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(4));
    this.keep(text(this, this.definition.subtitle, 480, 95, 11, '#b6cbc4', { origin: 0.5 }).setDepth(4));
    this.status = this.keep(text(this, 'Amati petunjuk yang telah dicatat, lalu pecahkan mekanisme.', 480, 398, 12, '#a8c2b9', { origin: 0.5 }).setDepth(5));
    this.progress = this.keep(text(this, '', 480, 442, 9, '#8aa89f', { origin: 0.5 }).setDepth(5));
    this.updateMeta();
  }

  updateMeta() {
    const tokens = this.parent?.state?.tokens ?? 0;
    this.progress.setText(`LANGKAH ${this.moves}   •   TOKEN HINT ✦ ${tokens}`);
  }

  button(label, x, y, w, h, callback, fill = 0x1a2e38, accent = PAL.gold, symbolKey = null, sublabel = '') {
    const bg = this.keep(
      this.add.rectangle(x, y, w, h, fill, 0.98)
        .setStrokeStyle(2, accent, 0.92)
        .setDepth(6)
        .setInteractive({ useHandCursor: true }),
    );
    if (symbolKey) {
      const sym = this.keep(this.add.graphics().setDepth(7));
      drawSymbolIcon(sym, symbolKey, x, y - (sublabel ? 12 : 10), Math.min(20, h * 0.28), accent === PAL.leaf ? 0x9ef5ae : PAL.goldBright);
    }
    const labelY = symbolKey ? y + (h * 0.24) : sublabel ? y - 6 : y;
    const labelNode = this.keep(
      text(this, label, x, labelY, 11, '#f7f2e4', {
        origin: 0.5,
        fontStyle: 'bold',
        align: 'center',
        wordWrap: { width: w - 14 },
      }).setDepth(7),
    );
    if (sublabel) {
      this.keep(text(this, sublabel, x, y + 11, 8, '#a8bab4', { origin: 0.5 }).setDepth(7));
    }

    bg.on('pointerover', () => {
      if (this.won) return;
      this.audio.sfx('hover');
      bg.setFillStyle(0x2d4e5d);
      labelNode.setColor('#ffe296');
    });
    bg.on('pointerout', () => {
      bg.setFillStyle(fill);
      labelNode.setColor('#f7f2e4');
    });
    bg.on('pointerdown', () => {
      if (this.won) return;
      this.audio.sfx('click');
      this.tweens.add({ targets: bg, scale: 0.95, duration: 60, yoyo: true });
      callback(bg, labelNode);
    });
    return { bg, labelNode };
  }

  renderPuzzle() {
    if (this.type === 'combination') this.combination();
    else if (this.type === 'sliding') this.sliding();
    else if (this.type === 'sequence') this.sequence();
    else if (this.type === 'placement') this.placement();
    else if (this.type === 'final') this.finalPuzzle();
    this.bottomControls();
  }

  bottomControls() {
    this.button('RESET', 260, 472, 170, 32, () => this.resetPuzzle(), 0x1e2f3a, PAL.brick);
    const nextHintCost = Math.min(this.hintIndex, 2) === 0 ? 'GRATIS' : `${Math.min(this.hintIndex, 2)} TOKEN`;
    this.hintBtn = this.button(`HINT (${nextHintCost})`, 480, 472, 190, 32, () => this.showHint(), 0x1e2f3a, PAL.ok);
    this.button('KEMBALI [ESC]', 700, 472, 170, 32, () => this.leave(), 0x1e2f3a, PAL.blue);
  }

  setStatus(message, color = '#a8c2b9') {
    this.status.setText(message).setColor(color);
    this.updateMeta();
  }

  shakeWrong() {
    this.cameras.main.shake(120, 0.0045);
  }

  resetPuzzle() {
    this.audio.sfx('wrong');
    this.scene.restart({ type: this.type, title: this.title });
  }

  leave() {
    this.audio.sfx('click');
    this.scene.stop();
    this.scene.resume('GameScene');
  }

  showHint() {
    const hints = this.definition.hints || [];
    const nextIndex = Math.min(this.hintIndex, hints.length - 1);
    const price = nextIndex === 0 ? 0 : nextIndex === 1 ? 1 : 2;
    if (price > 0 && !this.parent.saveManager.consumeToken(price)) {
      this.setStatus('Token belum cukup untuk hint berikutnya.', '#f2a48a');
      this.audio.sfx('wrong');
      return;
    }
    this.parent.state.hintsUsed = (this.parent.state.hintsUsed || 0) + 1;
    this.hintIndex = Math.min(this.hintIndex + 1, hints.length);
    this.setStatus(`HINT ${nextIndex + 1}: ${hints[nextIndex]}`, '#ffe296');
    if (this.hintBtn) {
      const cost = this.hintIndex >= hints.length ? 'MAKS' : this.hintIndex === 1 ? '1 TOKEN' : '2 TOKEN';
      this.hintBtn.labelNode.setText(`HINT (${cost})`);
    }
    this.audio.sfx('hint');
  }

  win() {
    if (this.won) return;
    this.won = true;
    this.audio.sfx('correct');
    const trivia = NUSANTARA_TRIVIA[Math.floor(Math.random() * NUSANTARA_TRIVIA.length)];
    this.setStatus(`✦ TEPAT! ${trivia}`, '#b4f0b8');

    const burst = this.add.image(480, 260, 'glow-gold').setScale(0.8).setBlendMode(Phaser.BlendModes.ADD).setDepth(28);
    this.tweens.add({ targets: burst, scale: 3.4, alpha: 0, duration: 720, ease: 'Cubic.easeOut', onComplete: () => burst.destroy() });

    for (let i = 0; i < 24; i += 1) {
      const sp = this.add.circle(480, 260, Phaser.Math.Between(3, 6), i % 2 === 0 ? PAL.goldBright : PAL.ok).setDepth(30);
      const a = (i / 24) * Math.PI * 2;
      const dist = Phaser.Math.Between(90, 210);
      this.tweens.add({
        targets: sp,
        x: 480 + Math.cos(a) * dist,
        y: 260 + Math.sin(a) * dist,
        alpha: 0,
        duration: 660,
        ease: 'Cubic.easeOut',
        onComplete: () => sp.destroy(),
      });
    }

    this.time.delayedCall(780, () => {
      this.scene.stop();
      this.parent.onPuzzleSolved();
    });
  }

  drawSlots(total, filledKeys = [], y = 166) {
    if (this.slotGraphics) this.slotGraphics.destroy();
    const g = this.keep(this.add.graphics().setDepth(5));
    this.slotGraphics = g;
    const gap = 84;
    const startX = 480 - ((total - 1) * gap) / 2;
    for (let i = 0; i < total; i += 1) {
      const sx = startX + i * gap;
      const filled = Boolean(filledKeys[i]);
      g.fillStyle(filled ? 0x1f4238 : 0x09131b, 0.96);
      g.fillRoundedRect(sx - 28, y - 24, 56, 48, 8);
      g.lineStyle(2, filled ? PAL.ok : 0x56746f, 0.95);
      g.strokeRoundedRect(sx - 28, y - 24, 56, 48, 8);
      if (filled) drawSymbolIcon(g, filledKeys[i], sx, y, 14, PAL.goldBright);
    }
  }

  combination() {
    const syms = this.definition.symbols;
    this.inputValues = [];
    this.drawSlots(3, [], 168);
    this.keep(text(this, 'Tekan tiga simbol sesuai urutan pada catatan Kakek:', 480, 214, 11, '#cde0d8', { origin: 0.5 }).setDepth(5));

    syms.forEach((s, index) => {
      this.button(s.label, 270 + index * 210, 294, 170, 110, () => {
        this.moves += 1;
        const expected = this.definition.solution[this.inputValues.length];
        if (index !== expected) {
          this.inputValues = [];
          this.drawSlots(3, [], 168);
          this.shakeWrong();
          this.setStatus('Urutan belum cocok. Cek catatan di Tas (I) atau gunakan Hint.', '#f2a48a');
          this.audio.sfx('wrong');
          return;
        }
        this.inputValues.push(index);
        this.drawSlots(3, this.inputValues.map((i) => syms[i].key), 168);
        this.setStatus(`Simbol ${this.inputValues.length}/3 terkunci!`, '#b4f0b8');
        if (this.inputValues.length === this.definition.solution.length) this.win();
      }, 0x1a303a, PAL.goldBright, s.key);
    });
  }

  sliding() {
    this.tiles = [1, 2, 3, 4, 0, 5, 7, 8, 6];
    this.shuffleMoves(8);
    this.tileNodes = [];
    this.drawTiles();
  }

  shuffleMoves(count) {
    let lastEmpty = -1;
    for (let s = 0; s < count; s += 1) {
      const empty = this.tiles.indexOf(0);
      const ex = empty % 3;
      const ey = Math.floor(empty / 3);
      const neighbors = [];
      [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(([dx, dy]) => {
        const nx = ex + dx;
        const ny = ey + dy;
        if (nx >= 0 && nx < 3 && ny >= 0 && ny < 3) {
          const idx = ny * 3 + nx;
          if (idx !== lastEmpty) neighbors.push(idx);
        }
      });
      const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
      lastEmpty = empty;
      [this.tiles[empty], this.tiles[pick]] = [this.tiles[pick], this.tiles[empty]];
    }
    if (this.tiles.join(',') === '1,2,3,4,5,6,7,8,0') {
      [this.tiles[7], this.tiles[8]] = [this.tiles[8], this.tiles[7]];
    }
  }

  drawTiles() {
    this.tileNodes.forEach((n) => n.destroy());
    this.tileNodes = [];
    const motifs = ['', '✦', '◒', '≈', '⌂', '❖', '☘', '◈', '◇'];
    const boardX = 330;
    const boardY = 148;
    const frame = this.add.graphics().setDepth(4);
    frame.fillStyle(0x081118, 0.92);
    frame.fillRoundedRect(boardX - 18, boardY - 16, 336, 232, 10);
    frame.lineStyle(2, PAL.gold, 0.72);
    frame.strokeRoundedRect(boardX - 18, boardY - 16, 336, 232, 10);
    this.tileNodes.push(frame);

    for (let i = 0; i < 9; i += 1) {
      const value = this.tiles[i];
      const x = boardX + 46 + (i % 3) * 104;
      const y = boardY + 34 + Math.floor(i / 3) * 68;
      if (value === 0) {
        const hole = this.add.rectangle(x, y, 92, 58, 0x050a0f).setStrokeStyle(1, PAL.gold, 0.35).setDepth(5);
        this.tileNodes.push(hole);
        continue;
      }
      const inPlace = value === i + 1;
      const bg = this.add.rectangle(x, y, 92, 58, inPlace ? 0x1e4a3d : 0x203742, 0.98)
        .setStrokeStyle(2, inPlace ? PAL.ok : PAL.goldBright, 0.92)
        .setDepth(6)
        .setInteractive({ useHandCursor: true });
      const lbl = text(this, `${motifs[value]}  ${value}`, x, y, 16, inPlace ? '#c6f8be' : '#f7f2e4', { origin: 0.5, fontStyle: 'bold' }).setDepth(7);
      bg.on('pointerover', () => { if (!this.won) bg.setFillStyle(inPlace ? 0x296150 : 0x2d4d5c); });
      bg.on('pointerout', () => bg.setFillStyle(inPlace ? 0x1e4a3d : 0x203742));
      bg.on('pointerdown', () => this.slide(i));
      this.tileNodes.push(bg, lbl);
    }
  }

  slide(index) {
    if (this.won) return;
    const empty = this.tiles.indexOf(0);
    const dx = Math.abs((index % 3) - (empty % 3));
    const dy = Math.abs(Math.floor(index / 3) - Math.floor(empty / 3));
    if (dx + dy !== 1) {
      this.audio.sfx('wrong');
      this.setStatus('Geser keping yang bersebelahan dengan ruang kosong.', '#f2a48a');
      return;
    }
    [this.tiles[index], this.tiles[empty]] = [this.tiles[empty], this.tiles[index]];
    this.moves += 1;
    this.audio.sfx('step', 'stone');
    this.drawTiles();
    if (this.tiles.join(',') === '1,2,3,4,5,6,7,8,0') this.win();
    else {
      const correct = this.tiles.filter((v, idx) => v === idx + 1).length;
      this.setStatus(`Posisi tepat: ${correct}/8 keping.`);
    }
  }

  sequence() {
    const syms = this.definition.symbols;
    this.sequenceInput = [];
    this.drawSlots(4, [], 164);
    this.keep(text(this, 'Tekan 4 simbol sesuai urutan yang diungkap prasasti taman:', 480, 208, 11, '#cde0d8', { origin: 0.5 }).setDepth(5));

    syms.forEach((s, index) => {
      this.button(s.label, 210 + index * 180, 294, 152, 110, () => {
        this.moves += 1;
        const expected = this.definition.solution[this.sequenceInput.length];
        if (index !== expected) {
          this.sequenceInput = [];
          this.drawSlots(4, [], 164);
          this.shakeWrong();
          this.setStatus('Urutan terputus. Cek catatan prasasti di Tas (I) atau gunakan Hint.', '#f2a48a');
          this.audio.sfx('wrong');
          return;
        }
        this.sequenceInput.push(index);
        this.drawSlots(4, this.sequenceInput.map((i) => syms[i].key), 164);
        this.setStatus(`Prasasti ${this.sequenceInput.length}/4 selaras!`, '#b4f0b8');
        if (this.sequenceInput.length === this.definition.solution.length) this.win();
      }, 0x1a303a, PAL.leaf, s.key);
    });
  }

  placement() {
    const artifacts = this.definition.artifacts;
    const pedestalIcons = ['chakra', 'mask', 'bell'];
    this.placementChoice = null;
    this.placementSolved = [];
    this.artifactBtns = [];
    this.pedestalBtns = [];

    this.keep(text(this, '1. PILIH ARTEFAK', 480, 140, 10, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(5));
    artifacts.forEach((art, index) => {
      const btn = this.button(art.label, 240 + index * 240, 198, 174, 80, () => {
        if (this.placementSolved.includes(index)) return;
        this.placementChoice = index;
        this.artifactBtns.forEach((b, bi) => {
          if (!this.placementSolved.includes(bi)) {
            b.bg.setStrokeStyle(bi === index ? 3 : 2, bi === index ? PAL.goldBright : PAL.gold);
          }
        });
        this.setStatus(`${art.label} dipilih. Pilih pedestal yang siluetnya sama!`, '#ffe296');
      }, 0x1a303a, PAL.gold, art.key);
      this.artifactBtns.push(btn);
    });

    this.keep(text(this, '2. LETAKKAN PADA PEDESTAL BERUKIR', 480, 266, 10, '#e8875a', { origin: 0.5, fontStyle: 'bold' }).setDepth(5));
    pedestalIcons.forEach((iconKey, pedestal) => {
      const btn = this.button(`PEDESTAL ${pedestal + 1}`, 240 + pedestal * 240, 326, 174, 82, () => {
        if (this.placementChoice === null) {
          this.setStatus('Pilih salah satu artefak di atas terlebih dahulu.', '#f2a48a');
          return;
        }
        const expected = this.definition.mapping[this.placementChoice];
        if (pedestal !== expected) {
          this.shakeWrong();
          this.setStatus('Siluet ukiran tidak cocok! Perhatikan bentuk ikonnya.', '#f2a48a');
          this.audio.sfx('wrong');
          return;
        }
        this.placementSolved.push(this.placementChoice);
        this.artifactBtns[this.placementChoice].bg.setFillStyle(0x1f4739).setStrokeStyle(2, PAL.ok);
        this.pedestalBtns[pedestal].bg.setFillStyle(0x1f4739).setStrokeStyle(2, PAL.ok);
        this.placementChoice = null;
        this.moves += 1;
        this.audio.sfx('correct');
        this.setStatus(`Cocok! ${this.placementSolved.length}/3 artefak terpasang.`, '#b4f0b8');
        if (this.placementSolved.length === 3) this.win();
      }, 0x243138, PAL.brick, iconKey);
      this.pedestalBtns.push(btn);
    });
  }

  finalPuzzle() {
    this.finalInput = [];
    const labels = [
      { title: 'ALTAR JAWA', sub: 'Pusaka I • Candi Batu', accent: PAL.blue },
      { title: 'ALTAR BALI', sub: 'Pusaka II • Taman Pura', accent: PAL.ok },
      { title: 'ALTAR SUMATERA', sub: 'Pusaka III • Bata Merah', accent: PAL.brick },
      { title: 'SATUKAN SIMBOL', sub: 'Buka pesan terakhir Kakek', accent: PAL.goldBright },
    ];
    this.finalBtns = [];
    this.keep(text(this, 'Sentuh altar sesuai urutan perjalanan Arka untuk menyatukan ingatan.', 480, 146, 11, '#cde0d8', { origin: 0.5 }).setDepth(5));

    labels.forEach((item, index) => {
      const btn = this.button(item.title, 480, 198 + index * 52, 330, 42, () => {
        const expected = this.definition.solution[this.finalInput.length];
        if (index !== expected) {
          this.finalInput = [];
          this.finalBtns.forEach((b, bi) => b.bg.setFillStyle(0x1a303a).setStrokeStyle(2, labels[bi].accent));
          this.shakeWrong();
          this.setStatus('Alur ingatan padam—mulai dari wilayah pertama.', '#f2a48a');
          this.audio.sfx('wrong');
          return;
        }
        this.finalInput.push(index);
        btn.bg.setFillStyle(0x1f4739).setStrokeStyle(2, PAL.goldBright);
        this.moves += 1;
        this.audio.sfx('pickup');
        this.setStatus(`Ingatan selaras ${this.finalInput.length}/4.`, '#b4f0b8');
        if (this.finalInput.length === this.definition.solution.length) this.win();
      }, 0x1a303a, item.accent, null, item.sub);
      this.finalBtns.push(btn);
    });
  }
}
