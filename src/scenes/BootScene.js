import Phaser from 'phaser';
import { bakeTextures } from '../utils/textures.js';
import { PAL, drawGunungan, drawSuryaMandala, rect, text } from '../utils/draw.js';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  create() {
    bakeTextures(this);

    const note = document.getElementById('loading-note');
    if (note) note.style.display = 'none';

    const g = this.add.graphics();
    rect(g, 0, 0, 960, 540, PAL.night);

    const glow = this.add.image(480, 224, 'glow-gold').setScale(2.6).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);
    const mandala = this.add.graphics().setPosition(480, 224).setAlpha(0);
    drawSuryaMandala(mandala, 72, PAL.gold, 0.55);

    const gunungan = this.add.graphics().setAlpha(0);
    drawGunungan(gunungan, 480, 224, 1.05, PAL.goldBright, 0.95);

    const title = text(this, 'MISTERI PUSAKA NUSANTARA', 480, 314, 26, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setAlpha(0);
    const sub = text(this, 'Warisan Budaya  •  Teka-Teki Kuno  •  Petualangan Aksi', 480, 348, 11, '#b6cbc4', { origin: 0.5 }).setAlpha(0);

    this.tweens.add({ targets: [glow, mandala, gunungan, title, sub], alpha: 1, duration: 520, ease: 'Power2' });
    this.tweens.add({ targets: mandala, angle: 60, duration: 1500, ease: 'Sine.easeInOut' });
    this.tweens.add({ targets: glow, scale: 3.1, duration: 700, yoyo: true, ease: 'Sine.easeInOut' });

    this.time.delayedCall(1200, () => {
      this.cameras.main.fadeOut(420, 7, 13, 20);
      this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('MenuScene'));
    });
  }
}
