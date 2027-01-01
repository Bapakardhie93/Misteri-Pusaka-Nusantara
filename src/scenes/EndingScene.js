import Phaser from 'phaser';
import { saveState } from '../data/gameState.js';
import {
  PAL,
  drawBatikDivider,
  drawBhinnekaRibbon,
  drawGarudaCrest,
  drawPortrait,
  drawStar,
  drawSuryaMandala,
  ornamentFrame,
  panel,
  plant,
  rect,
  text,
} from '../utils/draw.js';

export class EndingScene extends Phaser.Scene {
  constructor() {
    super('EndingScene');
    this.lanterns = [];
    this.mandala = null;
  }

  create() {
    const state = this.registry.get('state');
    const audio = this.registry.get('audio');
    audio.startTheme('ending');
    audio.sfx('relic');
    this.lanterns = [];

    state.solved.final = true;
    state.level = 'ending';
    state.firstRun = false;
    saveState(state);

    const g = this.add.graphics();
    rect(g, 0, 0, 960, 540, 0x09131d);
    this.add.tileSprite(480, 270, 960, 540, 'pattern-batik').setAlpha(0.5);
    rect(g, 0, 420, 960, 120, 0x14262b);

    for (let i = 0; i < 32; i += 1) {
      drawStar(g, (i * 89 + 31) % 920 + 20, 18 + (i * 47) % 190, i % 5 === 0 ? 3 : 2, PAL.goldBright);
    }

    for (let i = 0; i < 13; i += 1) {
      plant(g, 48 + i * 74, 434, 1.15, i % 2 ? PAL.leaf : PAL.leafDark);
    }

    // Rotating luminous Surya Majapahit halo behind Garuda Nusantara crest
    this.add.image(480, 74, 'glow-gold').setScale(2.8).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.48);
    this.mandala = this.add.graphics().setPosition(480, 74);
    drawSuryaMandala(this.mandala, 54, PAL.goldBright, 0.72);
    drawGarudaCrest(g, 480, 74, 0.92, PAL.goldBright, 0.96);
    drawBhinnekaRibbon(g, 330, 110, 300, 6);

    // Rising celebratory Lampion lanterns!
    for (let i = 0; i < 12; i += 1) {
      const lx = Phaser.Math.Between(50, 910);
      const ly = Phaser.Math.Between(80, 460);
      const glow = this.add.image(lx, ly, 'glow-gold').setScale(0.45).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.42);
      const node = this.add.rectangle(lx, ly, 8, 11, 0xffd27a, 0.95).setStrokeStyle(1, 0xb85e3a);
      this.lanterns.push({ node, glow, baseX: lx, speed: 12 + Math.random() * 14, phase: Math.random() * 6 });
    }

    const score = state.score || 0;
    const rank = score >= 3200 ? 'PENJAGA AGUNG' : score >= 2000 ? 'PENJELAJAH UTAMA' : 'PENGELANA MUDA';
    const rankColor = score >= 3200 ? '#ffe296' : score >= 2000 ? '#86e2f2' : '#b4f0b8';

    text(this, 'RUANG INGATAN TERBUKA', 480, 128, 26, '#ffe296', { origin: 0.5, fontStyle: 'bold' });
    text(this, `GELAR: ${rank}   •   ${score} POIN`, 480, 154, 11, rankColor, { origin: 0.5, fontStyle: 'bold' });

    // Kakek's portrait & letter card
    panel(this, 112, 174, 736, 156, 0x0d1b25, 0.97, PAL.goldBright, 12);
    const frame = this.add.graphics();
    ornamentFrame(frame, 124, 186, 712, 132, PAL.gold);
    drawPortrait(frame, 'kakek', 178, 252);
    drawBatikDivider(frame, 232, 816, 206, PAL.gold);
    text(this, 'PESAN TERAKHIR KAKEK', 524, 194, 11, '#ffe296', { origin: 0.5, fontStyle: 'bold' });
    text(
      this,
      '“Warisan bukan untuk dimiliki sendirian.\nIa hidup ketika dipahami, dirawat, dan diceritakan kembali.\nTerima kasih telah menjaga Nusantara, Arka.”',
      524, 258, 13, '#e8ede4', { origin: 0.5, align: 'center', lineSpacing: 7 },
    );

    // Rich journey & learning summary stats
    const pusakaCount = state.inventory.filter((item) => item.startsWith('pusaka')).length;
    const examsCount = Object.values(state.examsPassed || {}).filter(Boolean).length;
    const booksCount = Object.values(state.booksRead || {}).filter(Boolean).length;
    panel(this, 112, 346, 736, 82, 0x11222e, 0.95, 0x5d807a, 10);
    const stats = [
      ['PUSAKA', `${pusakaCount}/3`, '#ffe296'],
      ['UJIAN', `${examsCount}/5`, '#9ef5ae'],
      ['BUKU', `${booksCount}/5`, '#ffd46a'],
      ['KOLEKSI', `${state.collectibles?.length || 0}/5`, '#86e2f2'],
      ['KOIN', `${state.coins || 0}`, '#ffd46a'],
      ['COMBO', `x${state.bestCombo || 1}`, '#ffe296'],
    ];
    stats.forEach(([lbl, val, color], i) => {
      const sx = 174 + i * 122;
      text(this, lbl, sx, 368, 9, '#9ab8ae', { origin: 0.5, fontStyle: 'bold' });
      text(this, val, sx, 398, 18, color, { origin: 0.5, fontStyle: 'bold' });
    });

    const btn = this.add.rectangle(480, 472, 248, 44, PAL.brick).setStrokeStyle(2, PAL.goldBright).setInteractive({ useHandCursor: true });
    const btnTxt = text(this, 'KEMBALI KE MENU UTAMA', 480, 472, 12, '#f7f2e4', { origin: 0.5, fontStyle: 'bold' });
    btn.on('pointerover', () => { btn.setFillStyle(0xc66248); btnTxt.setColor('#ffe296'); });
    btn.on('pointerout', () => { btn.setFillStyle(PAL.brick); btnTxt.setColor('#f7f2e4'); });
    btn.on('pointerdown', () => {
      audio.sfx('click');
      this.cameras.main.fadeOut(380, 7, 13, 20);
      this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('MenuScene'));
    });

    this.cameras.main.fadeIn(500, 7, 13, 20);
  }

  update(time, delta) {
    const dt = Math.min(delta, 50) / 1000;
    if (this.mandala) this.mandala.angle += dt * 12;
    this.lanterns.forEach((l) => {
      l.node.y -= l.speed * dt;
      l.node.x = l.baseX + Math.sin(time * 0.0014 + l.phase) * 14;
      l.glow.setPosition(l.node.x, l.node.y);
      if (l.node.y < -20) {
        l.node.y = 460;
        l.baseX = 60 + Math.random() * 840;
      }
    });
  }
}
