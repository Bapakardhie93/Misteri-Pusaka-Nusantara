import { saveState } from '../data/gameState.js';
import { PAL, ornamentFrame, panel, text } from '../utils/draw.js';

export class PausePanel {
  constructor(scene) {
    this.scene = scene;
    this.nodes = [];
    this.isOpen = false;
  }

  show({ resume, save, menu, state, audio }) {
    this.destroy();
    this.isOpen = true;
    const add = (node) => { this.nodes.push(node); return node; };

    add(this.scene.add.rectangle(480, 270, 960, 540, 0x04070b, 0.8).setDepth(70).setInteractive());
    add(panel(this.scene, 240, 72, 480, 396, 0x0d1820, 0.99, PAL.gold, 10).setDepth(71));
    const frame = add(this.scene.add.graphics().setDepth(72));
    ornamentFrame(frame, 252, 84, 456, 372, PAL.gold);

    add(text(this.scene, 'JEDA PERMAINAN', 480, 114, 22, '#f6dc92', { origin: 0.5, fontStyle: 'bold' }).setDepth(73));
    add(text(this.scene, 'Progres otomatis tersimpan di perangkat ini.', 480, 142, 10, '#9bb6ad', { origin: 0.5 }).setDepth(73));

    const button = (y, label, callback, accent = PAL.gold) => {
      const bg = add(this.scene.add.rectangle(480, y, 290, 40, 0x192c36, 0.98).setStrokeStyle(2, accent).setDepth(73).setInteractive({ useHandCursor: true }));
      const lbl = add(text(this.scene, label, 480, y, 12, '#f4f1e4', { origin: 0.5, fontStyle: 'bold' }).setDepth(74));
      bg.on('pointerover', () => { bg.setFillStyle(0x2a4654); lbl.setColor('#f6dc92'); });
      bg.on('pointerout', () => { bg.setFillStyle(0x192c36); lbl.setColor('#f4f1e4'); });
      bg.on('pointerdown', () => { audio?.sfx('click'); callback?.(); });
    };

    button(194, 'LANJUTKAN  [ ESC ]', () => { this.destroy(); resume?.(); }, PAL.gold);
    button(244, 'SIMPAN CHECKPOINT', () => { save?.(); }, PAL.blue);

    // Quick mute toggle row
    if (state && audio) {
      const muted = state.settings.muted;
      const muteBtn = add(this.scene.add.rectangle(480, 294, 290, 40, 0x192c36, 0.98).setStrokeStyle(2, muted ? PAL.danger : PAL.ok).setDepth(73).setInteractive({ useHandCursor: true }));
      const muteLbl = add(text(this.scene, `SUARA: ${muted ? 'NONAKTIF (MUTE)' : 'AKTIF'}`, 480, 294, 12, muted ? '#f0a084' : '#b4e3ad', { origin: 0.5, fontStyle: 'bold' }).setDepth(74));
      muteBtn.on('pointerdown', () => {
        state.settings.muted = !state.settings.muted;
        audio.apply();
        saveState(state);
        audio.sfx('click');
        this.show({ resume, save, menu, state, audio });
      });
      void muteLbl;
    }

    button(344, 'KEMBALI KE MENU UTAMA', () => menu?.(), PAL.brick);

    const status = add(text(this.scene, `Checkpoint: ${state?.checkpoint || '-'}`, 480, 412, 9, '#7a948c', { origin: 0.5 }).setDepth(73));
    void status;
  }

  destroy() {
    this.nodes.forEach((node) => node?.destroy?.());
    this.nodes = [];
    this.isOpen = false;
  }
}
