import { getLevelOrder } from '../data/levels.js';
import { PAL, drawBhinnekaRibbon, drawCompass, ornamentFrame, panel, text } from '../utils/draw.js';

export class MapPanel {
  constructor(scene) {
    this.scene = scene;
    this.nodes = [];
    this.isOpen = false;
  }

  show(definition, state, closeCallback) {
    this.destroy();
    this.isOpen = true;
    const add = (node) => { this.nodes.push(node); return node; };

    add(this.scene.add.rectangle(480, 270, 960, 540, 0x04070b, 0.82).setDepth(60).setInteractive());
    add(panel(this.scene, 68, 40, 824, 460, 0x0d1820, 0.99, PAL.gold, 10).setDepth(61));
    const frame = add(this.scene.add.graphics().setDepth(62));
    ornamentFrame(frame, 80, 52, 800, 436, PAL.gold);

    add(text(this.scene, 'PETA PERJALANAN NUSANTARA', 480, 76, 22, '#f6dc92', { origin: 0.5, fontStyle: 'bold' }).setDepth(63));
    add(text(this.scene, 'Jalur pencarian pusaka warisan Kakek melintasi tiga pulau', 480, 102, 10, '#9bb6ad', { origin: 0.5 }).setDepth(63));

    // Archipelago Sea Chart
    const mapX = 96;
    const mapY = 128;
    const mapW = 524;
    const mapH = 304;
    const map = add(this.scene.add.graphics().setDepth(62));

    // Deep nautical teal water with subtle grid lines
    map.fillStyle(0x163942, 1);
    map.fillRoundedRect(mapX, mapY, mapW, mapH, 8);
    map.lineStyle(1, 0x62a9ac, 0.14);
    for (let x = mapX + 26; x < mapX + mapW; x += 36) map.lineBetween(x, mapY, x, mapY + mapH);
    for (let y = mapY + 26; y < mapY + mapH; y += 36) map.lineBetween(mapX, y, mapX + mapW, y);
    // Gentle wave strokes
    map.lineStyle(1.5, 0x7bc2c2, 0.22);
    [[160, 175], [340, 165], [510, 210], [220, 388], [430, 388], [555, 330]].forEach(([wx, wy]) => {
      map.lineBetween(wx, wy, wx + 22, wy);
      map.lineBetween(wx + 6, wy + 7, wx + 18, wy + 7);
    });
    map.lineStyle(2, 0x5c7c77, 0.85);
    map.strokeRoundedRect(mapX, mapY, mapW, mapH, 8);

    // Stylized Sumatra island (top-left sweeping diagonally)
    map.fillStyle(0x3b6a4e, 1);
    map.beginPath();
    map.moveTo(126, 152); map.lineTo(168, 148); map.lineTo(248, 224); map.lineTo(264, 272);
    map.lineTo(232, 294); map.lineTo(166, 232); map.lineTo(120, 178);
    map.closePath(); map.fillPath();
    map.lineStyle(2, 0x9ec488, 0.55); map.strokePath();

    // Stylized Java island (long central-south island)
    map.fillStyle(0x477756, 1);
    map.beginPath();
    map.moveTo(238, 326); map.lineTo(318, 314); map.lineTo(418, 324); map.lineTo(468, 344);
    map.lineTo(456, 368); map.lineTo(366, 364); map.lineTo(256, 358); map.lineTo(226, 342);
    map.closePath(); map.fillPath();
    map.lineStyle(2, 0x9ec488, 0.55); map.strokePath();

    // Stylized Bali island (east of Java)
    map.fillStyle(0x52855d, 1);
    map.beginPath();
    map.moveTo(492, 336); map.lineTo(548, 328); map.lineTo(570, 352); map.lineTo(532, 372); map.lineTo(486, 358);
    map.closePath(); map.fillPath();
    map.lineStyle(2, 0x9ec488, 0.55); map.strokePath();

    // Small northern islands accent (Kalimantan, Sulawesi & Papua!)
    map.fillStyle(0x284e43, 0.82);
    map.beginPath();
    map.moveTo(316, 148); map.lineTo(410, 144); map.lineTo(424, 198); map.lineTo(372, 224); map.lineTo(318, 206);
    map.closePath(); map.fillPath();
    map.lineStyle(1.5, 0x9ec488, 0.45); map.strokePath();
    add(text(this.scene, 'KALIMANTAN', 368, 184, 7, '#a8c8b6', { origin: 0.5, fontStyle: 'bold' }).setDepth(63));

    // Stylized Sulawesi (distinctive K-shape)
    map.fillStyle(0x2f5a4f, 0.82);
    map.beginPath();
    map.moveTo(458, 168); map.lineTo(488, 166); map.lineTo(476, 196); map.lineTo(506, 206);
    map.lineTo(474, 222); map.lineTo(468, 258); map.lineTo(452, 254); map.lineTo(456, 204);
    map.closePath(); map.fillPath();
    map.lineStyle(1.5, 0x9ec488, 0.45); map.strokePath();
    add(text(this.scene, 'SULAWESI', 474, 236, 7, '#a8c8b6', { origin: 0.5, fontStyle: 'bold' }).setDepth(63));

    // Stylized Papua (eastern bird-head silhouette)
    map.fillStyle(0x3a6a58, 0.82);
    map.beginPath();
    map.moveTo(526, 236); map.lineTo(562, 226); map.lineTo(604, 248); map.lineTo(608, 274);
    map.lineTo(564, 278); map.lineTo(540, 260);
    map.closePath(); map.fillPath();
    map.lineStyle(1.5, 0x9ec488, 0.45); map.strokePath();
    add(text(this.scene, 'PAPUA', 572, 258, 7, '#a8c8b6', { origin: 0.5, fontStyle: 'bold' }).setDepth(63));

    drawBhinnekaRibbon(frame, 340, 56, 280, 5);

    // Chapter Nodes (chronological progression)
    const order = getLevelOrder();
    const activeIndex = Math.max(0, order.indexOf(state.level === 'ending' ? 'final' : state.level));
    const nodes = [
      { id: 'training', x: 268, y: 344, label: 'RUMAH ARKA' },
      { id: 'jawa', x: 392, y: 344, label: 'CANDI JAWA' },
      { id: 'bali', x: 528, y: 348, label: 'PURA BALI' },
      { id: 'sumatra', x: 196, y: 226, label: 'SUMATERA' },
      { id: 'final', x: 404, y: 184, label: 'RUANG INGATAN' },
    ];

    // Golden dotted route lines
    for (let i = 0; i < nodes.length - 1; i += 1) {
      const a = nodes[i];
      const b = nodes[i + 1];
      const unlocked = i < activeIndex;
      map.lineStyle(4, 0x0b161b, 0.65);
      map.lineBetween(a.x, a.y, b.x, b.y);
      map.lineStyle(2, unlocked ? PAL.ok : PAL.gold, unlocked ? 0.9 : 0.45);
      map.lineBetween(a.x, a.y, b.x, b.y);
    }

    nodes.forEach((n, i) => {
      const done = i < activeIndex || state.solved[n.id];
      const active = i === activeIndex;
      const color = active ? PAL.goldBright : done ? PAL.ok : 0x627c80;
      if (active) {
        const pulse = add(this.scene.add.circle(n.x, n.y, 18, PAL.goldBright, 0.22).setDepth(63));
        this.scene.tweens.add({ targets: pulse, scale: 1.5, alpha: 0, duration: 1200, repeat: -1 });
      }
      map.fillStyle(0x0c161d, 0.95);
      map.fillCircle(n.x, n.y, active ? 13 : 10);
      map.lineStyle(2.5, color, 1);
      map.strokeCircle(n.x, n.y, active ? 13 : 10);
      map.fillStyle(color, 1);
      map.fillCircle(n.x, n.y, active ? 5 : 4);
      add(text(this.scene, n.label, n.x, n.y + (n.id === 'final' ? -24 : 23), 9, active ? '#f6dc92' : done ? '#b4e3ad' : '#9bb6ad', {
        origin: 0.5,
        fontStyle: 'bold',
        backgroundColor: '#0c1a22',
        padding: { left: 4, right: 4, top: 2, bottom: 2 },
      }).setDepth(64));
    });

    drawCompass(map, 578, 174, 22);
    add(text(this.scene, 'U', 578, 146, 8, '#f6dc92', { origin: 0.5, fontStyle: 'bold' }).setDepth(64));

    // Right info card
    add(panel(this.scene, 640, 128, 226, 304, 0x13222c, 0.97, 0x5d7a76, 8).setDepth(62));
    add(text(this.scene, 'CATATAN RUTE', 753, 152, 11, '#d4aa5b', { origin: 0.5, fontStyle: 'bold' }).setDepth(63));

    const routeRows = nodes.map((n, i) => {
      const done = i < activeIndex || state.solved[n.id];
      const mark = i === activeIndex ? '◆' : done ? '✓' : '○';
      return `${mark}  ${n.label}`;
    }).join('\n');
    add(text(this.scene, routeRows, 658, 178, 10, '#e3e8df', { lineSpacing: 8 }).setDepth(63));

    const pusakaCount = state.inventory.filter((item) => item.startsWith('pusaka')).length;
    add(text(this.scene, `WILAYAH AKTIF\n${definition.title}\n\n${definition.wawasan || ''}\n\nPUSAKA: ${pusakaCount}/3\nKOLEKSI: ${state.collectibles.length}/5\nKOIN: ${state.coins || 0} • SKOR: ${state.score || 0}\nTOKEN HINT: ✦ ${state.tokens}`, 658, 272, 8.5, '#b5cfc6', {
      lineSpacing: 5,
      wordWrap: { width: 192 },
    }).setDepth(63));

    // Close button
    const closeBg = add(this.scene.add.rectangle(480, 462, 210, 34, 0x1b303a, 0.98).setStrokeStyle(2, PAL.gold).setDepth(63).setInteractive({ useHandCursor: true }));
    const closeTxt = add(text(this.scene, 'TUTUP  [ M / ESC ]', 480, 462, 11, '#f4f1e4', { origin: 0.5, fontStyle: 'bold' }).setDepth(64));
    closeBg.on('pointerover', () => { closeBg.setFillStyle(0x2f4e59); closeTxt.setColor('#f6dc92'); });
    closeBg.on('pointerout', () => { closeBg.setFillStyle(0x1b303a); closeTxt.setColor('#f4f1e4'); });
    closeBg.on('pointerdown', () => { this.scene.audio?.sfx('click'); this.destroy(); closeCallback?.(); });
  }

  destroy() {
    this.nodes.forEach((node) => {
      this.scene.tweens?.killTweensOf?.(node);
      node?.destroy?.();
    });
    this.nodes = [];
    this.isOpen = false;
  }
}
