import { CHAPTER_BOOKS } from '../data/cultureData.js';
import { PAL, drawBhinnekaRibbon, drawGunungan, text } from '../utils/draw.js';

/**
 * Buku Bacaan Nusantara (2 Spread / 4 Halaman per bab):
 * Pemain membalik halaman untuk memahami sejarah, filosofi, dan kisi-kisi analitis
 * sebelum menghadapi Ujian Budaya 6 soal.
 */
export class BookPanel {
  constructor(scene) {
    this.scene = scene;
    this.nodes = [];
    this.isOpen = false;
    this.spreadIndex = 0;
  }

  show(level, state, saveManager, closeCallback, onAfterRead = null, spreadIndex = 0) {
    this.destroy();
    this.isOpen = true;
    const book = CHAPTER_BOOKS[level] || CHAPTER_BOOKS.training;
    const spreads = book.spreads || [];
    this.spreadIndex = Math.max(0, Math.min(spreadIndex, spreads.length - 1));
    const spread = spreads[this.spreadIndex];
    const add = (node) => { this.nodes.push(node); return node; };

    // Mark book read on first open (or reaching last spread)
    state.booksRead ||= {};
    const firstRead = !state.booksRead[level] && this.spreadIndex === spreads.length - 1;
    if (firstRead) {
      state.booksRead[level] = true;
      saveManager?.addScore(100);
      saveManager?.save();
      this.scene.audio?.sfx('pickup');
    } else {
      this.scene.audio?.sfx('click');
    }

    // Dim backdrop
    add(this.scene.add.rectangle(480, 270, 960, 540, 0x05080d, 0.86).setDepth(75).setInteractive());

    const bg = add(this.scene.add.graphics().setDepth(76));
    // Deep drop shadow
    bg.fillStyle(0x000000, 0.58);
    bg.fillRoundedRect(88, 62, 804, 428, 16);
    // Leather outer cover
    bg.fillStyle(0x4a2518, 1);
    bg.fillRoundedRect(76, 48, 808, 428, 14);
    bg.lineStyle(3, PAL.gold, 0.95);
    bg.strokeRoundedRect(76, 48, 808, 428, 14);

    // 3D stacked page edges
    bg.fillStyle(0xd8c398, 1);
    bg.fillRoundedRect(90, 60, 780, 404, 8);
    bg.fillStyle(0xe8d6b0, 1);
    bg.fillRoundedRect(96, 62, 768, 396, 6);

    // Left & right parchment pages
    bg.fillStyle(0xf6e9c8, 1);
    bg.fillRoundedRect(102, 66, 374, 384, 6);
    bg.fillStyle(0xf3e4be, 1);
    bg.fillRoundedRect(484, 66, 374, 384, 6);

    // Spine shadow crease
    bg.fillStyle(0x6e472c, 0.26);
    bg.fillRect(466, 66, 28, 384);
    bg.fillStyle(0x3a1e10, 0.48);
    bg.fillRect(477, 66, 6, 384);

    // Bookmark crimson ribbon
    bg.fillStyle(0xb8362a, 1);
    bg.fillRect(474, 450, 12, 34);
    bg.fillTriangle(474, 484, 486, 484, 480, 474);

    // Decorative page borders
    bg.lineStyle(1.5, 0x9c7244, 0.48);
    bg.strokeRoundedRect(116, 80, 346, 356, 4);
    bg.strokeRoundedRect(498, 80, 346, 356, 4);
    drawBhinnekaRibbon(bg, 198, 86, 182, 5);
    drawGunungan(bg, 289, 386, 0.46, 0x9c6d32, 0.25);

    // Header badge on top-left page
    add(text(this.scene, `${book.region}  •  ${book.title}`, 289, 106, 8.5, '#8c3b28', { origin: 0.5, fontStyle: 'bold' }).setDepth(77));
    add(text(this.scene, spread.leftTitle, 289, 128, 13.5, '#3b2114', { origin: 0.5, fontStyle: 'bold', wordWrap: { width: 318 } }).setDepth(77));
    add(text(this.scene, spread.leftBody, 134, 158, 10.5, '#362216', {
      lineSpacing: 6, wordWrap: { width: 310 },
    }).setDepth(77));

    // Page number left
    add(text(this.scene, `Hal. ${this.spreadIndex * 2 + 1} / ${spreads.length * 2}`, 289, 422, 8.5, '#7a5434', { origin: 0.5 }).setDepth(77));

    // RIGHT PAGE: either second narrative article OR highlighted Kisi-Kisi!
    if (spread.isKisi) {
      const box = add(this.scene.add.graphics().setDepth(77));
      box.fillStyle(0x7c3e26, 0.12);
      box.fillRoundedRect(514, 98, 314, 280, 8);
      box.lineStyle(1.5, 0x8c552c, 0.55);
      box.strokeRoundedRect(514, 98, 314, 280, 8);

      add(text(this.scene, spread.rightTitle, 671, 120, 12, '#7c2e1c', { origin: 0.5, fontStyle: 'bold' }).setDepth(78));
      add(text(this.scene, 'Pelajari poin analitis ini — ujian berisi 6 soal!', 671, 142, 8.5, '#6e4c30', { origin: 0.5 }).setDepth(78));
      add(text(this.scene, spread.kisiKisi.join('\n\n'), 530, 168, 10, '#2f1a0e', {
        fontStyle: 'bold', lineSpacing: 5, wordWrap: { width: 282 },
      }).setDepth(78));

      add(text(
        this.scene,
        firstRead ? '✦ Buku selesai dibaca! (+100 Poin)' : '✦ Kisi-kisi tersimpan di Tas Arka [G]',
        671, 392, 9, firstRead ? '#2a6b3c' : '#6e4c30', { origin: 0.5, fontStyle: 'bold' },
      ).setDepth(78));
    } else {
      add(text(this.scene, spread.rightTitle, 671, 128, 13.5, '#3b2114', { origin: 0.5, fontStyle: 'bold', wordWrap: { width: 318 } }).setDepth(77));
      add(text(this.scene, spread.rightBody, 518, 158, 10.5, '#362216', {
        lineSpacing: 6, wordWrap: { width: 310 },
      }).setDepth(77));
      add(text(this.scene, 'Balik ke halaman berikutnya untuk Kisi-Kisi Ujian ▶', 671, 394, 8.5, '#8c3b28', { origin: 0.5, fontStyle: 'bold' }).setDepth(77));
    }

    // Page number right
    add(text(this.scene, `Hal. ${this.spreadIndex * 2 + 2} / ${spreads.length * 2}`, 671, 422, 8.5, '#7a5434', { origin: 0.5 }).setDepth(77));

    // Bottom navigation controls
    if (this.spreadIndex > 0) {
      const prevBtn = add(this.scene.add.rectangle(210, 488, 186, 30, 0x3b2218, 0.98)
        .setStrokeStyle(1.5, PAL.gold).setDepth(78).setInteractive({ useHandCursor: true }));
      add(text(this.scene, '◀  HAL. SEBELUMNYA', 210, 488, 9.5, '#fff4dc', { origin: 0.5, fontStyle: 'bold' }).setDepth(79));
      prevBtn.on('pointerdown', () => this.show(level, state, saveManager, closeCallback, onAfterRead, this.spreadIndex - 1));
    }

    if (this.spreadIndex < spreads.length - 1) {
      const nextBtn = add(this.scene.add.rectangle(750, 488, 186, 30, 0x7b3e24, 0.98)
        .setStrokeStyle(1.5, PAL.goldBright).setDepth(78).setInteractive({ useHandCursor: true }));
      add(text(this.scene, 'HAL. BERIKUTNYA  ▶', 750, 488, 9.5, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(79));
      nextBtn.on('pointerdown', () => this.show(level, state, saveManager, closeCallback, onAfterRead, this.spreadIndex + 1));
    }

    const closeBg = add(this.scene.add.rectangle(480, 488, 198, 30, 0x6b3222, 0.98)
      .setStrokeStyle(2, PAL.goldBright).setDepth(78).setInteractive({ useHandCursor: true }));
    const closeTxt = add(text(this.scene, 'TUTUP BUKU  [ G / ESC ]', 480, 488, 9.5, '#fff4dc', { origin: 0.5, fontStyle: 'bold' }).setDepth(79));
    closeBg.on('pointerover', () => { closeBg.setFillStyle(0x8e422c); closeTxt.setColor('#ffe296'); });
    closeBg.on('pointerout', () => { closeBg.setFillStyle(0x6b3222); closeTxt.setColor('#fff4dc'); });
    closeBg.on('pointerdown', () => {
      this.scene.audio?.sfx('click');
      this.destroy();
      closeCallback?.();
      onAfterRead?.();
    });
  }

  destroy() {
    this.nodes.forEach((n) => n?.destroy?.());
    this.nodes = [];
    this.isOpen = false;
  }
}
