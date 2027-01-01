import { COLLECTIBLE_INFO } from '../data/levels.js';
import { PAL, ornamentFrame, panel, text } from '../utils/draw.js';

export class InventoryPanel {
  constructor(scene) {
    this.scene = scene;
    this.nodes = [];
    this.isOpen = false;
  }

  show(state, closeCallback) {
    this.destroy();
    this.isOpen = true;
    const add = (node) => { this.nodes.push(node); return node; };

    add(this.scene.add.rectangle(480, 270, 960, 540, 0x04070b, 0.78).setDepth(60).setInteractive());
    const box = add(panel(this.scene, 88, 46, 784, 448, 0x0d1820, 0.99, PAL.gold, 10).setDepth(61));
    const frame = add(this.scene.add.graphics().setDepth(62));
    ornamentFrame(frame, 100, 58, 760, 424, PAL.gold);

    add(text(this.scene, 'JURNAL & TAS ARKA', 480, 82, 22, '#f6dc92', { origin: 0.5, fontStyle: 'bold' }).setDepth(63));
    add(text(this.scene, 'Catatan petunjuk, pusaka yang ditemukan, dan benda budaya Nusantara', 480, 108, 10, '#9bb6ad', { origin: 0.5 }).setDepth(63));

    // Column 1: Catatan & Petunjuk (readable!)
    add(panel(this.scene, 114, 130, 274, 290, 0x13222c, 0.96, 0x5d7a76, 8).setDepth(62));
    add(text(this.scene, 'CATATAN PETUNJUK', 251, 152, 10, '#d4aa5b', { origin: 0.5, fontStyle: 'bold' }).setDepth(63));
    const notes = state.clueNotes?.length
      ? state.clueNotes.map((n) => `• ${n.text}`).join('\n\n')
      : state.clues.length
        ? state.clues.map((c) => `• ${c.toUpperCase()}`).join('\n')
        : 'Belum ada catatan.\n\nPeriksa objek berkilau di\ndunia untuk mencatat\npetunjuk penting.';
    add(text(this.scene, notes, 130, 174, 10, '#e3e8df', { lineSpacing: 5, wordWrap: { width: 242 } }).setDepth(63));

    // Column 2: Item & Pusaka
    add(panel(this.scene, 404, 130, 218, 290, 0x13222c, 0.96, PAL.gold, 8).setDepth(62));
    add(text(this.scene, 'ITEM & PUSAKA', 513, 152, 10, '#f6dc92', { origin: 0.5, fontStyle: 'bold' }).setDepth(63));
    const invItems = state.inventory.map((item) => {
      const pretty = item.replaceAll('-', ' ').toUpperCase();
      const icon = item.startsWith('pusaka') ? '★' : item.startsWith('peta') ? '◈' : item.startsWith('frag') ? '◆' : item.startsWith('symbol') ? '✦' : item.startsWith('artifact') ? '❖' : item.startsWith('altar') ? '▲' : '•';
      return `${icon}  ${pretty}`;
    });
    add(text(this.scene, invItems.join('\n') || '• Tas kosong', 420, 174, 10, '#f4f1e4', { lineSpacing: 8, wordWrap: { width: 186 } }).setDepth(63));

    // Column 3: Koleksi Budaya
    add(panel(this.scene, 638, 130, 208, 290, 0x13222c, 0.96, 0x6fa8b8, 8).setDepth(62));
    add(text(this.scene, `KOLEKSI (${state.collectibles.length}/5)`, 742, 152, 10, '#8cc8d6', { origin: 0.5, fontStyle: 'bold' }).setDepth(63));
    const colLines = state.collectibles.length
      ? state.collectibles.map((id) => {
        const info = COLLECTIBLE_INFO[id];
        return info ? `✦ ${info.name}\n  ${info.desc}` : `✦ ${id}`;
      }).join('\n\n')
      : 'Temukan benda budaya\ntersembunyi di setiap bab\nuntuk mendapat bonus\n+1 Token Hint.';
    add(text(this.scene, colLines, 654, 174, 9, '#d5e2df', { lineSpacing: 4, wordWrap: { width: 178 } }).setDepth(63));

    // Token summary badge + close button
    add(text(this.scene, `● ${state.coins || 0} KOIN   ✦ ${state.tokens} TOKEN   ${state.score || 0} POIN`, 245, 456, 10, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(63));
    const closeBg = add(this.scene.add.rectangle(640, 456, 200, 34, 0x1b303a, 0.98).setStrokeStyle(2, PAL.gold).setDepth(63).setInteractive({ useHandCursor: true }));
    const closeTxt = add(text(this.scene, 'TUTUP  [ I / ESC ]', 640, 456, 11, '#f4f1e4', { origin: 0.5, fontStyle: 'bold' }).setDepth(64));
    closeBg.on('pointerover', () => { closeBg.setFillStyle(0x2f4e59); closeTxt.setColor('#f6dc92'); });
    closeBg.on('pointerout', () => { closeBg.setFillStyle(0x1b303a); closeTxt.setColor('#f4f1e4'); });
    closeBg.on('pointerdown', () => { this.scene.audio?.sfx('click'); closeCallback?.() || this.destroy(); });

    void box;
  }

  destroy() {
    this.nodes.forEach((node) => node?.destroy?.());
    this.nodes = [];
    this.isOpen = false;
  }
}
