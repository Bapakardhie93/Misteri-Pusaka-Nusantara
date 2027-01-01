import { PAL, drawBatikDivider, drawGunungan, ornamentFrame, panel, text } from '../utils/draw.js';

export class ShopPanel {
  constructor(scene) {
    this.scene = scene;
    this.nodes = [];
    this.isOpen = false;
  }

  show(state, saveManager, onUpdate, closeCallback) {
    this.destroy();
    this.isOpen = true;
    const add = (node) => { this.nodes.push(node); return node; };

    add(this.scene.add.rectangle(480, 270, 960, 540, 0x04070c, 0.8).setDepth(65).setInteractive());
    add(panel(this.scene, 112, 52, 736, 436, 0x0b1620, 0.99, PAL.goldBright, 12).setDepth(66));
    add(this.scene.add.tileSprite(480, 270, 724, 424, 'pattern-batik').setDepth(67).setAlpha(0.45));

    const frame = add(this.scene.add.graphics().setDepth(67));
    ornamentFrame(frame, 124, 64, 712, 412, PAL.goldBright);
    drawBatikDivider(frame, 170, 790, 128, PAL.gold);
    drawGunungan(frame, 162, 92, 0.44, PAL.gold, 0.9);
    drawGunungan(frame, 798, 92, 0.44, PAL.gold, 0.9);

    add(text(this.scene, 'WARUNG PUSAKA NUSANTARA', 480, 88, 22, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(68));
    const coinLabel = add(text(this.scene, `● ${state.coins || 0} KOIN PUSAKA TERSEDIA`, 480, 114, 11, '#ffd46a', { origin: 0.5, fontStyle: 'bold' }).setDepth(68));

    const items = [
      {
        title: 'JAMU KUAT',
        desc: '+1 Max Hati & pulihkan penuh',
        cost: 25,
        lvl: `HP ${state.maxHealth || 4}`,
        accent: PAL.danger,
        buy: () => {
          state.maxHealth = Math.min(8, (state.maxHealth || 4) + 1);
          this.scene.maxHealth = state.maxHealth;
          this.scene.health = state.maxHealth;
          this.scene.refreshHealth();
        },
        maxed: () => (state.maxHealth || 4) >= 8,
      },
      {
        title: 'ASAH KERIS EMAS',
        desc: '+1 Kekuatan tebas & gelombang',
        cost: 35,
        lvl: `DMG ${state.attackPower || 1}`,
        accent: PAL.goldBright,
        buy: () => { state.attackPower = (state.attackPower || 1) + 1; },
        maxed: () => (state.attackPower || 1) >= 5,
      },
      {
        title: 'MINYAK ANGIN KILAT',
        desc: 'Dash lebih cepat & jeda singkat',
        cost: 30,
        lvl: `LVL ${state.dashLevel || 1}/4`,
        accent: PAL.blue,
        buy: () => { state.dashLevel = Math.min(4, (state.dashLevel || 1) + 1); },
        maxed: () => (state.dashLevel || 1) >= 4,
      },
      {
        title: 'JIMAT MAGNET',
        desc: 'Tarik koin dari jarak jauh',
        cost: 25,
        lvl: `LVL ${state.magnetLevel || 1}/4`,
        accent: PAL.ok,
        buy: () => { state.magnetLevel = Math.min(4, (state.magnetLevel || 1) + 1); },
        maxed: () => (state.magnetLevel || 1) >= 4,
      },
      {
        title: 'KANTONG TOKEN HINT',
        desc: 'Tambah +2 Token petunjuk puzzle',
        cost: 20,
        lvl: `ADA ${state.tokens}`,
        accent: 0xc8a4f0,
        buy: () => { state.tokens += 2; },
        maxed: () => false,
      },
    ];

    items.forEach((it, idx) => {
      const y = 166 + idx * 52;
      const isMax = it.maxed();
      const canAfford = (state.coins || 0) >= it.cost && !isMax;

      const row = add(this.scene.add.rectangle(480, y, 650, 44, isMax ? 0x16242a : 0x152734, 0.96)
        .setStrokeStyle(2, isMax ? 0x485e64 : it.accent, 0.92).setDepth(68));
      add(text(this.scene, it.title, 182, y - 8, 12, isMax ? '#7d9290' : '#f7f2e4', { fontStyle: 'bold' }).setDepth(69));
      add(text(this.scene, it.desc, 182, y + 8, 9, isMax ? '#5d7270' : '#b2cbc2').setDepth(69));
      add(text(this.scene, it.lvl, 560, y, 10, '#a8e2f0', { origin: 0.5, fontStyle: 'bold' }).setDepth(69));

      const buyBtn = add(this.scene.add.rectangle(716, y, 132, 32, isMax ? 0x26353a : canAfford ? 0x7b4738 : 0x223038)
        .setStrokeStyle(1.5, isMax ? 0x485e64 : canAfford ? PAL.goldBright : 0x52656b)
        .setDepth(69).setInteractive({ useHandCursor: canAfford }));
      add(text(this.scene, isMax ? 'MAKS' : `● ${it.cost} KOIN`, 716, y, 10, isMax ? '#7d9290' : canAfford ? '#ffe296' : '#7b8f8c', { origin: 0.5, fontStyle: 'bold' }).setDepth(70));

      void row;
      if (canAfford) {
        buyBtn.on('pointerover', () => buyBtn.setFillStyle(0xa05b46));
        buyBtn.on('pointerout', () => buyBtn.setFillStyle(0x7b4738));
        buyBtn.on('pointerdown', () => {
          if (!saveManager.spendCoins(it.cost)) return;
          it.buy();
          saveManager.save();
          this.scene.audio.sfx('powerup');
          onUpdate?.();
          this.show(state, saveManager, onUpdate, closeCallback);
        });
      }
    });

    const closeBg = add(this.scene.add.rectangle(480, 444, 210, 34, 0x1b303a, 0.98).setStrokeStyle(2, PAL.goldBright).setDepth(68).setInteractive({ useHandCursor: true }));
    const closeTxt = add(text(this.scene, 'TUTUP  [ B / ESC ]', 480, 444, 11, '#f7f2e4', { origin: 0.5, fontStyle: 'bold' }).setDepth(69));
    closeBg.on('pointerover', () => { closeBg.setFillStyle(0x2f4f5e); closeTxt.setColor('#ffe296'); });
    closeBg.on('pointerout', () => { closeBg.setFillStyle(0x1b303a); closeTxt.setColor('#f7f2e4'); });
    closeBg.on('pointerdown', () => {
      this.scene.audio.sfx('click');
      this.destroy();
      closeCallback?.();
    });

    void coinLabel;
  }

  destroy() {
    this.nodes.forEach((node) => node?.destroy?.());
    this.nodes = [];
    this.isOpen = false;
  }
}
