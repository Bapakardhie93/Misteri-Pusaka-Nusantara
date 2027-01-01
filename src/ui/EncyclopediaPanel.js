import { ENCYCLOPEDIA_ENTRIES } from '../data/cultureData.js';
import {
  PAL,
  drawBatikDivider,
  drawBhinnekaRibbon,
  drawCompass,
  drawGunungan,
  drawRumahGadangRoof,
  drawSplitGate,
  drawStar,
  drawSymbolIcon,
  drawTemple,
  ornamentFrame,
  panel,
  text,
} from '../utils/draw.js';

/** Ensiklopedia interaktif Keberagaman Budaya Nusantara (8 wilayah Indonesia). */
export class EncyclopediaPanel {
  constructor(scene) {
    this.scene = scene;
    this.nodes = [];
    this.isOpen = false;
    this.selectedIndex = 0;
  }

  show(state, closeCallback, index = null) {
    if (index !== null) this.selectedIndex = index;
    this.destroy();
    this.isOpen = true;
    const add = (node) => { this.nodes.push(node); return node; };
    const entry = ENCYCLOPEDIA_ENTRIES[this.selectedIndex] || ENCYCLOPEDIA_ENTRIES[0];

    add(this.scene.add.rectangle(480, 270, 960, 540, 0x04070c, 0.84).setDepth(65).setInteractive());
    add(panel(this.scene, 74, 42, 812, 456, 0x0b1620, 0.99, PAL.goldBright, 12).setDepth(66));
    add(this.scene.add.tileSprite(480, 270, 800, 444, 'pattern-parang').setDepth(67).setAlpha(0.28));

    const frame = add(this.scene.add.graphics().setDepth(67));
    ornamentFrame(frame, 86, 54, 788, 432, PAL.goldBright);
    drawBhinnekaRibbon(frame, 300, 48, 360, 6);
    drawBatikDivider(frame, 120, 840, 118, PAL.gold);

    add(text(this.scene, 'ENSIKLOPEDIA KEBERAGAMAN NUSANTARA', 480, 78, 20, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(68));
    add(text(this.scene, 'Jelajahi kekayaan arsitektur, musik, kain & tradisi dari 8 wilayah Indonesia', 480, 102, 10, '#a8c8be', { origin: 0.5 }).setDepth(68));

    // Left island selector tabs
    ENCYCLOPEDIA_ENTRIES.forEach((item, i) => {
      const y = 148 + i * 36;
      const active = i === this.selectedIndex;
      const tab = add(this.scene.add.rectangle(192, y, 178, 30, active ? 0x24424e : 0x13222c, 0.96)
        .setStrokeStyle(active ? 2 : 1, active ? item.color : 0x456268, 0.95)
        .setDepth(68).setInteractive({ useHandCursor: true }));
      const lbl = add(text(this.scene, `${active ? '◆ ' : '  '}${item.region}`, 118, y, 10, active ? item.accentHex : '#cfd8d2', {
        fontStyle: active ? 'bold' : 'normal',
      }).setOrigin(0, 0.5).setDepth(69));
      tab.on('pointerover', () => { if (!active) { tab.setFillStyle(0x1f3844); lbl.setColor('#ffe296'); } });
      tab.on('pointerout', () => { if (!active) { tab.setFillStyle(0x13222c); lbl.setColor('#cfd8d2'); } });
      tab.on('pointerdown', () => {
        this.scene.audio.sfx('click');
        this.show(state, closeCallback, i);
      });
    });

    // Right showcase card
    add(panel(this.scene, 302, 134, 548, 294, 0x12222e, 0.97, entry.color, 10).setDepth(68));
    const art = add(this.scene.add.graphics().setDepth(69));

    // Miniature cultural illustration badge
    art.fillStyle(entry.color, 0.14);
    art.fillRoundedRect(324, 158, 160, 128, 10);
    art.lineStyle(2, entry.color, 0.72);
    art.strokeRoundedRect(324, 158, 160, 128, 10);
    const ix = 404;
    const iy = 224;
    if (entry.icon === 'temple') drawTemple(art, ix, iy, 0.54, 0x455658, entry.color);
    else if (entry.icon === 'gate') drawSplitGate(art, ix, iy + 6, 0.62, 0x4b655f, PAL.brick);
    else if (entry.icon === 'gonjong') drawRumahGadangRoof(art, ix, iy + 6, 0.52, 0x6e2a1f, PAL.goldBright);
    else if (entry.icon === 'compass') drawCompass(art, ix, iy, 32);
    else if (entry.icon === 'sun') drawSymbolIcon(art, 'sun', ix, iy, 30, entry.color);
    else if (entry.icon === 'star') drawStar(art, ix - 8, iy - 8, 8, entry.color);
    else drawGunungan(art, ix, iy, 0.85, entry.color, 0.95);

    add(text(this.scene, entry.region, 510, 166, 10, entry.accentHex, { fontStyle: 'bold' }).setDepth(69));
    add(text(this.scene, entry.title, 510, 186, 20, '#f7f2e4', { fontStyle: 'bold', wordWrap: { width: 320 } }).setDepth(69));
    add(text(this.scene, `Ciri Khas:\n${entry.highlights}`, 510, 232, 10, '#ffe296', { lineSpacing: 5, wordWrap: { width: 320 } }).setDepth(69));

    const div = add(this.scene.add.graphics().setDepth(69));
    div.lineStyle(1, entry.color, 0.45);
    div.lineBetween(324, 306, 826, 306);

    add(text(this.scene, entry.summary, 326, 324, 12, '#e2ebe4', {
      lineSpacing: 6, wordWrap: { width: 496 },
    }).setDepth(69));

    const quizCount = state?.answeredQuizzes?.length || 0;
    add(text(this.scene, `Kuis terjawab: ${quizCount}/10   •   Koleksi budaya: ${state?.collectibles?.length || 0}/5`, 284, 456, 10, '#a8c8be', { origin: 0.5, fontStyle: 'bold' }).setDepth(68));

    const closeBg = add(this.scene.add.rectangle(664, 456, 210, 34, 0x1b303a, 0.98)
      .setStrokeStyle(2, PAL.goldBright).setDepth(68).setInteractive({ useHandCursor: true }));
    const closeTxt = add(text(this.scene, 'TUTUP  [ N / ESC ]', 664, 456, 11, '#f7f2e4', { origin: 0.5, fontStyle: 'bold' }).setDepth(69));
    closeBg.on('pointerover', () => { closeBg.setFillStyle(0x2f4f5e); closeTxt.setColor('#ffe296'); });
    closeBg.on('pointerout', () => { closeBg.setFillStyle(0x1b303a); closeTxt.setColor('#f7f2e4'); });
    closeBg.on('pointerdown', () => {
      this.scene.audio.sfx('click');
      this.destroy();
      closeCallback?.();
    });
  }

  destroy() {
    this.nodes.forEach((n) => n?.destroy?.());
    this.nodes = [];
    this.isOpen = false;
  }
}
