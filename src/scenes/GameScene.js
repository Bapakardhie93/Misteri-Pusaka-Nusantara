import Phaser from 'phaser';
import { addUnique, saveState } from '../data/gameState.js';
import { COLLECTIBLE_INFO, getLevelDefinition } from '../data/levels.js';
import { createSaveManager } from '../managers/SaveManager.js';
import { InputSystem } from '../systems/InputSystem.js';
import { InteractionSystem } from '../systems/InteractionSystem.js';
import { ObjectiveSystem } from '../systems/ObjectiveSystem.js';
import { Player } from '../entities/Player.js';
import { Enemy } from '../entities/Enemy.js';
import { InventoryPanel } from '../ui/InventoryPanel.js';
import { MapPanel } from '../ui/MapPanel.js';
import { PausePanel } from '../ui/PausePanel.js';
import { ShopPanel } from '../ui/ShopPanel.js';
import { QuizPanel } from '../ui/QuizPanel.js';
import { EncyclopediaPanel } from '../ui/EncyclopediaPanel.js';
import { BookPanel } from '../ui/BookPanel.js';
import {
  PAL,
  crate,
  createInteractable,
  drawBatikDivider,
  drawBhinnekaRibbon,
  drawChest,
  drawCoin,
  drawCompass,
  drawGarudaCrest,
  drawGongStand,
  drawGunungan,
  drawHeartDrop,
  drawJar,
  drawKambojaTree,
  drawKoi,
  drawLotus,
  drawOrb,
  drawPalm,
  drawPedestal,
  drawPenjor,
  drawPortrait,
  drawPowerup,
  drawRelief,
  drawRug,
  drawRubble,
  drawRumahGadangRoof,
  drawSplitGate,
  drawSuryaMandala,
  drawTemple,
  drawTorch,
  drawTreasureChest,
  drawTree,
  drawUmbulUmbul,
  drawWindow,
  masonry,
  ornamentFrame,
  panel,
  rect,
  roomVignette,
  stone,
  text,
} from '../utils/draw.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
    this.objects = [];
    this.obstacles = [];
    this.enemies = [];
    this.jars = [];
    this.bonusChests = [];
    this.banners = [];
    this.traps = [];
    this.drops = [];
    this.playerWaves = [];
    this.enemyOrbs = [];
    this.ambientFx = [];
    this.torchFx = [];
    this.waterFx = [];
    this.koiFish = [];
    this.petals = [];
    this.finalBeams = null;
    this.finalMandala = null;
    this.activeBoss = null;
    this.bossBarNodes = [];
    this.uiLocked = false;
    this.touchAxis = { x: 0, y: 0 };
    this.health = 4;
    this.maxHealth = 4;
    this.energy = 3;
    this.maxEnergy = 3;
    this.energyRegenTimer = 0;
    this.attackCooldown = 0;
    this.slashStep = 0;
    this.slashResetTimer = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.saktiActive = false;
    this.buffTimers = { bara: 0, kilat: 0, tirta: 0 };
    this.pusakaCooldown = 0;
    this.auraGfx = null;
    this.sacredTorches = [];
    this.arenaWave = 0;
    this.arenaActive = false;
    this.hitstopTimer = 0;
    this.activeDialogClose = null;
    this.dialogNodes = [];
    this.guideArrow = null;
  }

  create(sceneData = {}) {
    this.state = this.registry.get('state');
    this.audio = this.registry.get('audio');
    const firstRun = this.state.firstRun;
    this.state.firstRun = false;
    this.level = this.state.level || 'training';
    this.zone = sceneData?.zone === 'wing' && ['jawa', 'bali', 'sumatra'].includes(this.level) ? 'wing' : 'main';
    this.data = getLevelDefinition(this.level);

    this.saveManager = createSaveManager(this.state);
    this.objectiveSystem = new ObjectiveSystem(this.state, this.data);
    this.interactions = new InteractionSystem(this);
    this.inputSystem = new InputSystem(this);
    this.inventoryPanel = new InventoryPanel(this);
    this.mapOverlay = new MapPanel(this);
    this.pausePanel = new PausePanel(this);
    this.shopOverlay = new ShopPanel(this);
    this.quizOverlay = new QuizPanel(this);
    this.encyclopediaOverlay = new EncyclopediaPanel(this);
    this.bookOverlay = new BookPanel(this);

    this.objects = [];
    this.obstacles = [];
    this.enemies = [];
    this.jars = [];
    this.bonusChests = [];
    this.banners = [];
    this.traps = [];
    this.drops = [];
    this.playerWaves = [];
    this.enemyOrbs = [];
    this.ambientFx = [];
    this.torchFx = [];
    this.waterFx = [];
    this.koiFish = [];
    this.petals = [];
    this.finalBeams = null;
    this.finalMandala = null;
    this.activeBoss = null;
    this.bossBarNodes = [];
    this.uiLocked = false;
    this.activeDialogClose = null;
    this.dialogNodes = [];

    this.maxHealth = this.state.maxHealth || 4;
    this.health = this.maxHealth;
    this.energy = this.maxEnergy;
    this.energyRegenTimer = 0;
    this.attackCooldown = 0;
    this.slashStep = 0;
    this.slashResetTimer = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.saktiActive = false;
    this.buffTimers = { bara: 0, kilat: 0, tirta: 0 };
    this.pusakaCooldown = 0;
    this.sacredTorches = [];
    this.arenaWave = 0;
    this.arenaActive = false;
    this.hitstopTimer = 0;

    this.audio.startTheme(this.data.theme);

    this.drawWorld();
    if (this.zone === 'wing') {
      this.createWingContent();
      this.createAmbientFx();
      this.createPlayer();
    } else {
      this.createTraps();
      this.createObjects();
      this.createJars();
      this.createBonusChests();
      this.createAmbientFx();
      this.createPlayer();
      this.createEnemies();
    }
    this.createHUD();
    this.createControls();
    this.refreshObjectStates();
    this.refreshObjective();
    this.autoSave();

    // Natural click-on-arena to aim & slash Keris!
    this.input.on('pointerdown', (pointer, currentlyOver) => {
      if (this.uiLocked || currentlyOver.length > 0) return;
      if (pointer.y < 52 || pointer.y > 500) return;
      if (pointer.rightButtonDown()) {
        this.playerEntity.faceToward(pointer.x, pointer.y);
        this.specialAttack();
      } else {
        this.playerEntity.faceToward(pointer.x, pointer.y);
        this.attack();
      }
    });

    this.cameras.main.fadeIn(400, 7, 13, 20);
    this.events.once('shutdown', () => {
      this.inputSystem?.destroy();
    });

    if (firstRun && this.level === 'training' && this.zone === 'main') {
      this.time.delayedCall(280, () => {
        this.dialog(
          'PROLOG • RUMAH JOGLO',
          '“Peta ini… punya Kakek?”\n\nCari 3 petunjuk berkilau untuk membuka kotak.\n• K / Klik : Combo 3 Tebas Keris!\n• Q / L : Jurus Gelombang  •  R : Skill Pusaka\n• Shift : Dash Kilat  •  N : Ensiklopedia Budaya!',
          null,
          'arka',
        );
      });
    } else if (this.zone === 'wing') {
      this.showToast(`SAYAP RAHASIA ${this.level.toUpperCase()}  •  Nyalakan 3 Obor & Ujian Gong!`, '#ffe296');
    } else {
      this.showChapterBanner();
    }
  }

  addObstacle(x, y, w, h) {
    this.obstacles.push(new Phaser.Geom.Rectangle(x, y, w, h));
  }

  showChapterBanner() {
    this.audio.sfx('gong');
    const c = this.add.container(480, 212).setDepth(49).setAlpha(0);
    const bar = this.add.rectangle(0, 0, 960, 128, 0x060d14, 0.88);
    const g = this.add.graphics();
    drawBhinnekaRibbon(g, -180, -58, 360, 6);
    drawBatikDivider(g, -310, 310, -44, this.data.accent);
    drawBatikDivider(g, -310, 310, 50, this.data.accent);
    drawGunungan(g, -268, 2, 0.68, this.data.accent, 0.92);
    drawGunungan(g, 268, 2, 0.68, this.data.accent, 0.92);
    c.add([
      bar, g,
      text(this, `${this.data.chapter}  •  ${this.data.cultureTag || this.data.region}`, 0, -29, 9, this.data.accentHex, { origin: 0.5, fontStyle: 'bold' }),
      text(this, this.data.title, 0, -2, 28, '#f7f2e4', { origin: 0.5, fontStyle: 'bold' }),
      text(this, this.data.tagline, 0, 23, 11, '#d8e4dc', { origin: 0.5 }),
      text(this, `✦ ${this.data.wawasan || ''}`, 0, 40, 8, '#ffe296', { origin: 0.5 }),
    ]);

    this.tweens.add({
      targets: c,
      alpha: 1,
      duration: 360,
      ease: 'Power2',
      onComplete: () => {
        this.tweens.add({ targets: c, alpha: 0, delay: 2200, duration: 520, onComplete: () => c.destroy() });
      },
    });
  }

  addBanner(x, y, scale = 1, color = PAL.brick, secondary = PAL.goldBright) {
    const g = this.add.graphics().setDepth(3);
    this.banners.push({ g, x, y, scale, color, secondary, phase: x * 0.05 });
    drawUmbulUmbul(g, x, y, scale, color, secondary, 0);
  }

  drawWorld() {
    const bg = this.add.graphics().setDepth(0);
    rect(bg, 0, 0, 960, 540, PAL.night);
    this.add.tileSprite(480, 294, 880, 404, this.data.floorTex).setDepth(0);

    const g = this.add.graphics().setDepth(1);
    if (this.zone === 'wing') this.drawWing(g);
    else if (this.level === 'training') this.drawTraining(g);
    else if (this.level === 'jawa') this.drawJawa(g);
    else if (this.level === 'bali') this.drawBali(g);
    else if (this.level === 'sumatra') this.drawSumatra(g);
    else if (this.level === 'final') this.drawFinal(g);

    roomVignette(g, 40, 92, 880, 404);

    // Dimensional lighting pass: volumetric diagonal god-rays & carved wall inner shadow!
    const depthFx = this.add.graphics().setDepth(2).setBlendMode(Phaser.BlendModes.ADD);
    const rayColor = this.level === 'sumatra' ? 0xff9d52 : this.level === 'bali' ? 0xb4ffd2 : this.level === 'final' ? 0xffe296 : 0xffdf96;
    const rayAlpha = this.level === 'final' ? 0.06 : 0.075;
    depthFx.fillStyle(rayColor, rayAlpha);
    depthFx.fillTriangle(110, 92, 240, 92, 420, 496);
    depthFx.fillTriangle(490, 92, 620, 92, 830, 496);

    const wallDrop = this.add.graphics().setDepth(2);
    wallDrop.fillStyle(0x04070c, 0.34);
    wallDrop.fillRect(58, 112, 840, 14); // top wall overhang cast shadow
    wallDrop.fillStyle(0x04070c, 0.2);
    wallDrop.fillRect(58, 112, 12, 368); // left wall ambient occlusion
    wallDrop.fillRect(886, 112, 12, 368); // right wall ambient occlusion
    wallDrop.lineStyle(2, 0xffe8b0, 0.14);
    wallDrop.strokeRect(58, 112, 840, 368);
  }

  /** Connected Secret Wing & Optional Wave Arena room for each island! */
  drawWing(g) {
    const wallCol = this.level === 'sumatra' ? PAL.brickDark : this.level === 'bali' ? PAL.stoneDark : 0x2c383d;
    this.wall(g, 40, 92, 880, 20, wallCol);
    this.wall(g, 40, 480, 880, 16, wallCol);
    this.wall(g, 40, 92, 18, 404, wallCol);
    this.wall(g, 898, 92, 22, 404, wallCol);

    // Ornate central arena circle
    this.add.tileSprite(480, 300, 420, 220, this.level === 'sumatra' ? 'pattern-songket' : 'pattern-parang').setDepth(1).setAlpha(0.35);
    g.lineStyle(3, this.data.accent, 0.48);
    g.strokeCircle(480, 300, 126);
    g.lineStyle(1.5, PAL.goldBright, 0.35);
    g.strokeCircle(480, 300, 94);
    drawBhinnekaRibbon(g, 360, 98, 240, 6);
    drawGongStand(g, 480, 164, 1.05);
    this.addBanner(210, 148, 0.72, 0xc83a32, PAL.white);
    this.addBanner(750, 148, 0.72, 0xc83a32, PAL.white);
    text(this, `SAYAP RAHASIA • ${this.level.toUpperCase()}`, 480, 122, 11, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(2);
    text(this, 'Nyalakan 3 Obor Sakral dengan Keris/E untuk Peti Harta Agung!', 480, 444, 9, '#b8d4c8', { origin: 0.5 }).setDepth(2);
  }

  createWingContent() {
    // Portal back to main courtyard
    this.addObject('portal-main', 92, 300, 'KEMBALI KE PELATARAN', 'portal');
    // Gong to trigger optional 2-wave combat arena
    this.addObject('arena-gong', 480, 184, 'GONG UJIAN (ARENA)', 'arenaGong');
    // Traveling scholar NPC for Nusantara Culture Quiz!
    this.addObject('quiz-npc', 236, 404, 'KUIS BUDAYA', 'quizNpc', { symbolKey: this.level === 'bali' ? 'bali' : this.level === 'sumatra' ? 'sumatra' : 'jawa' });

    // 3 Sacred Torches to light in the room
    const torchCoords = [[320, 294], [640, 294], [480, 392]];
    torchCoords.forEach(([tx, ty], idx) => {
      const litAlready = Boolean(this.state.wingSolved?.[this.level]);
      const g = this.add.graphics().setPosition(tx, ty).setDepth(12);
      const glow = this.add.image(tx, ty - 8, 'glow-gold').setScale(litAlready ? 1.1 : 0.25).setBlendMode(Phaser.BlendModes.ADD).setAlpha(litAlready ? 0.55 : 0.08).setDepth(4);
      const drawT = (lit) => {
        g.clear();
        g.fillStyle(0x4a3228, 1); g.fillRect(-5, 0, 10, 22);
        g.fillStyle(0x2d3a40, 1); g.fillRect(-9, -4, 18, 6);
        if (lit) {
          g.fillStyle(0xff8c42, 1); g.fillCircle(0, -10, 8);
          g.fillStyle(0xffe26a, 1); g.fillCircle(0, -12, 4.5);
        } else {
          g.fillStyle(0x525d60, 1); g.fillCircle(0, -8, 5);
        }
      };
      drawT(litAlready);
      this.sacredTorches.push({ id: `t${idx}`, x: tx, y: ty, lit: litAlready, g, glow, drawT });
      this.addObject(`storch-${idx}`, tx, ty, litAlready ? 'OBOR MENYALA' : 'NYALAKAN OBOR', 'sacredTorch', { index: idx });
    });

    // Bonus reward chest unlocked when all 3 torches are lit
    const cx = 772;
    const cy = 300;
    const cg = this.add.graphics().setPosition(cx, cy).setDepth(12);
    const cglow = this.add.image(cx, cy, 'glow-gold').setScale(0.9).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.28).setDepth(3);
    drawTreasureChest(cg, Boolean(this.state.wingSolved?.[this.level]));
    this.bonusChests.push({ x: cx, y: cy, g: cg, glow: cglow, opened: Boolean(this.state.wingSolved?.[this.level]), locked: !this.state.wingSolved?.[this.level] });
  }

  lightSacredTorch(index) {
    const t = this.sacredTorches[index];
    if (!t || t.lit) return;
    t.lit = true;
    t.drawT(true);
    t.glow.setScale(1.15).setAlpha(0.6);
    this.audio.sfx('torch');
    this.spawnFloatingText(t.x, t.y - 26, 'MENYALA!', '#ffe296', 12);
    this.bumpCombo();

    if (this.sacredTorches.every((item) => item.lit)) {
      this.state.wingSolved ||= {};
      this.state.wingSolved[this.level] = true;
      this.saveManager.addScore(250);
      this.saveManager.save();
      this.audio.sfx('powerup');
      this.cameras.main.shake(180, 0.006);
      const chest = this.bonusChests[0];
      if (chest) {
        chest.locked = false;
        this.openBonusChest(chest);
      }
      this.showToast('✦ 3 OBOR MENYALA! Peti Harta Agung terbuka (+250 Poin)!', '#b4f0b8');
      this.refreshObjective();
    }
  }

  startArenaChallenge() {
    if (this.arenaActive) {
      this.showToast('Ujian Kesaktian sedang berlangsung!', '#ffe296');
      return;
    }
    this.arenaActive = true;
    this.arenaWave = 1;
    this.audio.startTheme('boss');
    this.audio.sfx('boss');
    this.cameras.main.shake(260, 0.008);
    this.showToast('⚔ UJIAN KESAKTIAN — GELOMBANG 1/2!', '#ffae5a');
    this.spawnArenaWave(1);
  }

  spawnArenaWave(wave) {
    const cfgs = wave === 1
      ? [
          { x: 240, y: 200, type: 'snake', name: 'Ular Ujian' },
          { x: 720, y: 200, type: 'snake', name: 'Ular Ujian' },
          { x: 480, y: 380, type: 'spirit', name: 'Kala Api Ujian' },
        ]
      : [
          { x: 220, y: 220, type: 'guardian', name: 'Penjaga Ujian' },
          { x: 740, y: 220, type: 'guardian', name: 'Penjaga Ujian' },
          { x: 360, y: 390, type: 'spirit', name: 'Kala Bara' },
          { x: 600, y: 390, type: 'spirit', name: 'Kala Bara' },
        ];
    cfgs.forEach((c) => this.enemies.push(new Enemy(this, c)));
  }

  switchZone(targetZone) {
    this.audio.sfx('portal');
    this.cameras.main.fadeOut(280, 7, 13, 20);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.restart({ zone: targetZone });
    });
  }

  wall(g, x, y, w, h, fill = PAL.stoneDark) {
    masonry(g, x, y, w, h, fill, PAL.ink);
  }

  drawTraining(g) {
    this.wall(g, 40, 92, 880, 20, 0x3b332b);
    this.wall(g, 40, 480, 880, 16, 0x3b332b);
    this.wall(g, 40, 92, 18, 404, 0x3b332b);
    this.wall(g, 898, 92, 22, 404, 0x3b332b);

    rect(g, 336, 94, 288, 22, 0x5c362c, PAL.gold, 1);
    this.add.tileSprite(480, 105, 276, 18, 'pattern-parang').setDepth(2).setAlpha(0.95);
    drawBhinnekaRibbon(g, 412, 92, 136, 6);
    drawWindow(g, 118, 96, 82, 44);
    drawWindow(g, 760, 96, 82, 44);
    this.add.image(159, 198, 'glow-gold').setScale(1.8, 1.4).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.28).setDepth(2);
    this.add.image(801, 198, 'glow-gold').setScale(1.8, 1.4).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.28).setDepth(2);
    drawRug(g, 352, 286, 256, 134, PAL.brick);
    this.add.tileSprite(480, 353, 240, 118, 'pattern-batik').setDepth(2).setAlpha(0.55);
    drawGongStand(g, 266, 152, 0.88);
    drawGunungan(g, 694, 152, 0.56, PAL.goldBright, 0.82);

    rect(g, 358, 148, 244, 54, 0x6e4a35, PAL.soilDark, 2);
    rect(g, 372, 156, 216, 34, 0xa2764f, PAL.gold, 1);
    text(this, 'MEJA CATATAN', 480, 216, 9, '#f6dfa8', { origin: 0.5, fontStyle: 'bold' }).setDepth(2);
    this.addObstacle(378, 150, 204, 34);

    masonry(g, 78, 208, 148, 52, 0x5c3f33);
    drawRelief(g, 92, 216, 52, 34, PAL.gold);
    text(this, 'RAK KELUARGA', 152, 274, 9, '#f6dfa8', { origin: 0.5, fontStyle: 'bold' }).setDepth(2);
    this.addObstacle(78, 208, 148, 48);

    drawChest(g, 742, 198, 62, 38, 0x6e4835);
    crate(g, 826, 194, 42, 36);
    crate(g, 826, 240, 42, 36);
    text(this, 'SUDUT SIMPAN', 804, 290, 9, '#f6dfa8', { origin: 0.5, fontStyle: 'bold' }).setDepth(2);
    this.addObstacle(826, 194, 42, 82);

    drawTree(g, 240, 388, 0.85, true);
    drawTree(g, 720, 388, 0.85, true);
    drawChest(g, 72, 346, 50, 30, 0x5a3c30);
    rect(g, 434, 456, 92, 20, 0x73503c, PAL.gold, 1);
    text(this, 'PINTU JOGLO', 480, 466, 8, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(2);
    drawTorch(g, 298, 152); drawTorch(g, 662, 152); drawTorch(g, 330, 446); drawTorch(g, 630, 446);
  }

  drawJawa(g) {
    this.wall(g, 40, 92, 880, 20, 0x2c383d);
    this.wall(g, 40, 480, 880, 16, 0x2c383d);
    this.wall(g, 40, 92, 18, 404, 0x2c383d);
    this.wall(g, 898, 92, 22, 404, 0x2c383d);

    drawTemple(g, 480, 118, 0.78, 0x455658, PAL.goldBright);
    this.add.image(480, 150, 'glow-gold').setScale(2.1, 1.3).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.3).setDepth(2);
    rect(g, 376, 154, 208, 28, 0x6f3e35, PAL.goldBright, 1);
    text(this, 'RUANG PUSAKA', 480, 168, 10, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(2);
    this.addBanner(298, 150, 0.78, 0xc83a32, PAL.white);
    this.addBanner(662, 150, 0.78, 0xc83a32, PAL.white);
    this.addBanner(88, 396, 0.72, PAL.gold, PAL.brick);
    this.addBanner(872, 396, 0.72, PAL.gold, PAL.brick);
    this.add.tileSprite(480, 325, 296, 128, 'pattern-parang').setDepth(2).setAlpha(0.32);

    masonry(g, 74, 202, 140, 32, 0x465659);
    masonry(g, 746, 202, 140, 32, 0x465659);
    this.addObstacle(74, 202, 140, 28);
    this.addObstacle(746, 202, 140, 28);

    rect(g, 330, 258, 300, 134, 0x3b484a, PAL.gold, 2);
    drawRelief(g, 396, 290, 168, 72, PAL.goldBright);
    text(this, 'MEJA RELIEF', 480, 378, 9, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(2);

    drawRubble(g, 252, 260, 0.75); drawRubble(g, 708, 260, 0.75);
    drawTree(g, 260, 412, 0.72); drawTree(g, 700, 412, 0.72);
    drawPedestal(g, 138, 304, 42, 30, PAL.goldBright); drawPedestal(g, 822, 304, 42, 30, PAL.goldBright);
    drawTorch(g, 320, 198); drawTorch(g, 640, 198); drawTorch(g, 140, 152); drawTorch(g, 820, 152);
  }

  drawBali(g) {
    this.wall(g, 40, 92, 880, 20, PAL.stoneDark);
    this.wall(g, 40, 480, 880, 16, PAL.stoneDark);
    this.wall(g, 40, 92, 18, 404, PAL.stoneDark);
    this.wall(g, 898, 92, 22, 404, PAL.stoneDark);

    drawSplitGate(g, 480, 132, 0.9, 0x4b655f, PAL.brick);
    drawPenjor(g, 356, 140, 0.9, 1);
    drawPenjor(g, 604, 140, 0.9, -1);
    text(this, 'CANDI BENTAR', 480, 184, 8, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(2);

    this.add.tileSprite(480, 328, 74, 286, 'tile-stone-jawa').setDepth(1);
    this.add.tileSprite(480, 310, 744, 58, 'tile-stone-jawa').setDepth(1);

    [[212, 216, 194, 58], [554, 216, 194, 58], [212, 352, 194, 72], [554, 352, 194, 72]].forEach(([px, py, pw, ph]) => {
      this.add.tileSprite(px + pw / 2, py + ph / 2, pw, ph, 'tile-water-bali').setDepth(1);
      g.lineStyle(3, 0x3b4d4d, 0.95);
      g.strokeRect(px, py, pw, ph);
      this.addObstacle(px, py, pw, ph - 6);
      const colors = [0xf27046, 0xffe296, 0xf7f2e4];
      for (let i = 0; i < 2; i += 1) {
        this.koiFish.push({
          g: this.add.graphics().setDepth(2),
          cx: px + pw / 2, cy: py + ph / 2, rx: pw * 0.34, ry: ph * 0.28,
          phase: Math.random() * Math.PI * 2, speed: 0.55 + Math.random() * 0.35,
          color: colors[(i + Math.floor(px)) % colors.length],
        });
      }
    });

    drawLotus(g, 266, 245, 0.72); drawLotus(g, 356, 240, 0.6);
    drawLotus(g, 608, 246, 0.72); drawLotus(g, 704, 242, 0.62);
    drawLotus(g, 280, 390, 0.78); drawLotus(g, 664, 386, 0.78);
    drawKambojaTree(g, 134, 146, 0.96); drawKambojaTree(g, 826, 146, 0.96);
    drawPalm(g, 134, 440, 1.0); drawPalm(g, 826, 440, 1.0);
    this.addBanner(216, 150, 0.72, PAL.goldBright, PAL.brick);
    this.addBanner(744, 150, 0.72, PAL.goldBright, PAL.brick);
    this.addBanner(424, 148, 0.62, 0xc83a32, PAL.white);
    this.addBanner(536, 148, 0.62, 0xf7f2e4, PAL.gold);
    [[118, 216], [842, 216], [118, 408], [842, 408]].forEach(([x, y]) => stone(g, x - 26, y - 24, 52, 48, 0x5c6e6a));
    drawTorch(g, 386, 160); drawTorch(g, 574, 160);
  }

  drawSumatra(g) {
    this.wall(g, 40, 92, 880, 20, PAL.brickDark);
    this.wall(g, 40, 480, 880, 16, PAL.brickDark);
    this.wall(g, 40, 92, 18, 404, PAL.brickDark);
    this.wall(g, 898, 92, 22, 404, PAL.brickDark);

    const rays = this.add.graphics().setDepth(2).setBlendMode(Phaser.BlendModes.ADD);
    rays.fillStyle(0xffaa52, 0.08);
    rays.fillTriangle(120, 92, 320, 92, 480, 480);
    rays.fillTriangle(520, 92, 740, 92, 890, 480);

    rect(g, 362, 114, 236, 62, 0x824234, PAL.goldBright, 2);
    drawRumahGadangRoof(g, 480, 128, 0.86, 0x5c261d, PAL.goldBright);
    text(this, 'RUANG PUSAKA', 480, 160, 9, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(2);
    this.addBanner(294, 148, 0.72, PAL.brick, PAL.goldBright);
    this.addBanner(666, 148, 0.72, PAL.brick, PAL.goldBright);
    this.add.tileSprite(480, 324, 276, 116, 'pattern-songket').setDepth(2).setAlpha(0.7);
    masonry(g, 74, 152, 138, 42, 0x8a4536); masonry(g, 748, 152, 138, 42, 0x8a4536);
    this.addObstacle(74, 152, 138, 36); this.addObstacle(748, 152, 138, 36);
    drawRubble(g, 250, 186, 0.85, PAL.brick); drawRubble(g, 710, 186, 0.85, PAL.brick);
    drawRubble(g, 252, 412, 0.85, PAL.brick); drawRubble(g, 708, 412, 0.85, PAL.brick);

    rect(g, 336, 260, 288, 128, 0x6b3a2b, PAL.gold, 2);
    drawRelief(g, 374, 272, 212, 44, PAL.goldBright);
    drawPedestal(g, 410, 344, 38, 28, PAL.goldBright);
    drawPedestal(g, 480, 344, 38, 28, PAL.goldBright);
    drawPedestal(g, 550, 344, 38, 28, PAL.goldBright);
    drawPalm(g, 118, 434, 1.08); drawPalm(g, 842, 434, 1.08);
    drawTorch(g, 332, 158); drawTorch(g, 628, 158); drawTorch(g, 332, 404); drawTorch(g, 628, 404);
  }

  drawFinal(g) {
    this.wall(g, 40, 92, 880, 20, 0x13202c);
    this.wall(g, 40, 480, 880, 16, 0x13202c);
    this.wall(g, 40, 92, 18, 404, 0x13202c);
    this.wall(g, 898, 92, 22, 404, 0x13202c);

    this.finalMandala = this.add.graphics().setPosition(480, 304).setDepth(2);
    drawSuryaMandala(this.finalMandala, 120, PAL.goldBright, 0.55);
    this.add.image(480, 304, 'glow-gold').setScale(2.8).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.28).setDepth(1);
    drawGarudaCrest(g, 480, 108, 0.68, PAL.goldBright, 0.85);
    drawBhinnekaRibbon(g, 340, 466, 280, 6);
    text(this, 'BHINNEKA TUNGGAL IKA', 480, 456, 8, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(3);
    // Decorative heritage emblems representing wider archipelago diversity!
    [[96, 304, 'KALIMANTAN', 0x7fe089], [864, 304, 'SULAWESI', 0x86e2f2], [96, 412, 'PAPUA', 0xe8875a], [864, 412, 'MALUKU', 0xd8a8f0]].forEach(([px, py, name, col]) => {
      g.fillStyle(col, 0.18);
      g.fillCircle(px, py, 20);
      g.lineStyle(1.5, col, 0.72);
      g.strokeCircle(px, py, 20);
      drawGunungan(g, px, py, 0.28, col, 0.9);
      text(this, name, px, py + 28, 7, '#cfd8d2', { origin: 0.5, fontStyle: 'bold' }).setDepth(3);
    });
    this.addBanner(294, 152, 0.66, 0xc83a32, PAL.white);
    this.addBanner(666, 152, 0.66, 0xc83a32, PAL.white);
    this.finalBeams = this.add.graphics().setDepth(2).setBlendMode(Phaser.BlendModes.ADD);
    this.redrawFinalBeams();

    [[186, 214, 'ALTAR JAWA', PAL.blue], [774, 214, 'ALTAR BALI', PAL.ok], [480, 162, 'ALTAR SUMATERA', PAL.brick]].forEach(([x, y, label, c]) => {
      rect(g, x - 64, y - 42, 128, 84, 0x152230, c, 2);
      drawPedestal(g, x, y + 8, 48, 34, c);
      text(this, label, x, y + 36, 8, '#f7f2e4', { origin: 0.5, fontStyle: 'bold' }).setDepth(3);
    });
    text(this, 'RUANG PESAN', 480, 368, 10, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(3);
    drawTorch(g, 314, 158); drawTorch(g, 646, 158); drawTorch(g, 194, 424); drawTorch(g, 766, 424);
  }

  redrawFinalBeams() {
    if (!this.finalBeams) return;
    this.finalBeams.clear();
    [['altar0', 186, 214, PAL.blue], ['altar1', 774, 214, PAL.ok], ['altar2', 480, 162, PAL.brick]].forEach(([id, ax, ay, color]) => {
      const lit = this.state.inventory.includes(id);
      this.finalBeams.lineStyle(lit ? 10 : 3, color, lit ? 0.5 : 0.14);
      this.finalBeams.lineBetween(ax, ay, 480, 304);
      if (lit) {
        this.finalBeams.lineStyle(3, 0xffffff, 0.72);
        this.finalBeams.lineBetween(ax, ay, 480, 304);
      }
    });
  }

  /** Rhythmic ancient stone spike traps adding real movement excitement! */
  createTraps() {
    const spots = {
      training: [],
      jawa: [[245, 310], [715, 310], [360, 420], [600, 420]],
      bali: [[308, 310], [652, 310]],
      sumatra: [[272, 268], [688, 268], [272, 358], [688, 358]],
      final: [[340, 265], [620, 265]],
    };
    (spots[this.level] || []).forEach(([x, y], i) => {
      const g = this.add.graphics().setPosition(x, y).setDepth(2);
      this.traps.push({ x, y, g, phase: i * 1.4, active: false, warn: false, hitCooldown: 0 });
    });
  }

  updateTraps(time, delta) {
    this.traps.forEach((tr) => {
      tr.hitCooldown = Math.max(0, tr.hitCooldown - delta);
      const cycle = ((time * 0.001 + tr.phase) % 4.0);
      tr.warn = cycle >= 2.0 && cycle < 2.8;
      tr.active = cycle >= 2.8 && cycle < 3.65;

      tr.g.clear();
      tr.g.fillStyle(tr.warn ? 0x6b4724 : 0x222c30, 0.85);
      tr.g.fillRoundedRect(-20, -18, 40, 36, 4);
      tr.g.lineStyle(2, tr.active ? PAL.danger : tr.warn ? PAL.goldBright : 0x45585c, 0.85);
      tr.g.strokeRoundedRect(-20, -18, 40, 36, 4);

      if (tr.active) {
        [[-10, -6], [10, -6], [-10, 8], [10, 8], [0, 1]].forEach(([sx, sy]) => {
          tr.g.fillStyle(0xe8edf0, 1);
          tr.g.fillTriangle(sx, sy - 11, sx - 5, sy + 2, sx + 5, sy + 2);
        });
        if (tr.hitCooldown <= 0 && Phaser.Math.Distance.Between(tr.x, tr.y, this.player.x, this.player.y + 8) < 24) {
          tr.hitCooldown = 900;
          this.audio.sfx('trap');
          this.damagePlayer(1, { x: tr.x, y: tr.y, name: 'DURI CANDI' });
        }
      } else {
        [[-10, -4], [10, -4], [-10, 8], [10, 8], [0, 2]].forEach(([sx, sy]) => {
          tr.g.fillStyle(tr.warn ? 0xffae4a : 0x10171b, 0.9);
          tr.g.fillCircle(sx, sy, 3);
        });
      }
    });
  }

  addObject(id, x, y, label, kind, extra = {}) {
    const glowTex = kind === 'collectible' ? 'glow-cyan' : kind === 'npc' ? 'glow-jade' : 'glow-gold';
    const glow = this.add.image(x, y, glowTex).setScale(0.75).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.28).setDepth(3);
    const icon = createInteractable(this, x, y, kind, extra.symbolKey || null);
    const beacon = this.add.text(x, y - 30, kind === 'collectible' ? '✦' : kind === 'npc' ? '!' : '◆', {
      fontFamily: 'monospace',
      fontSize: kind === 'npc' ? '14px' : '11px',
      color: kind === 'collectible' ? '#86e2f2' : kind === 'npc' ? '#8ef096' : '#ffe296',
      fontStyle: 'bold',
    }).setOrigin(0.5).setDepth(20);
    const labelNode = text(this, `[E] ${label}`, x, y - 40, 9, '#ffe296', {
      origin: 0.5, fontStyle: 'bold', backgroundColor: '#0b1822', padding: { left: 7, right: 7, top: 3, bottom: 3 },
    }).setDepth(36).setVisible(false);

    const object = { id, x, y, label, kind, extra, glow, icon, beacon, labelNode, done: false, hidden: false };
    this.objects.push(object);
    this.interactions.register(object);
    return object;
  }

  createObjects() {
    if (this.level === 'training') {
      this.addObject('note', 480, 174, 'CATATAN KAKEK', 'clue', { portrait: 'kakek', note: 'Urutan kotak: Matahari → Burung → Air.', dialog: 'Catatan Kakek:\n“Tiga tanda membuka kotak peninggalan: Matahari, Burung, lalu Air.”' });
      this.addObject('drawer', 772, 212, 'PETI LACI', 'clue', { note: 'Simbol kedua yang terukir adalah Burung.', dialog: 'Di bawah debu laci, simbol Burung terukir di urutan tengah.' });
      this.addObject('shelf', 150, 232, 'KAIN TUA', 'clue', { note: 'Matahari menghadap timur (pertama), Air mengalir terakhir.', dialog: 'Pada kain tua di rak keluarga:\n“Matahari terbit lebih dulu, Air mengalir setelah Burung.”' });
      this.addObject('book-training', 340, 240, 'BUKU BACAAN (KISI-KISI)', 'book');
      this.addObject('chest', 778, 378, 'KOTAK KAKEK', 'chest');
      this.addObject('map', 298, 356, 'PETA PERJALANAN', 'map');
      this.addObject('c-keris-mini', 112, 392, 'BENDA BUDAYA', 'collectible');
      this.addObject('quiz-npc', 640, 412, 'KUIS BUDAYA', 'quizNpc', { symbolKey: 'jawa' });
    } else if (this.level === 'jawa') {
      this.addObject('npc-jawa', 318, 412, 'TETUA CANDI', 'npc', { symbolKey: 'jawa', portrait: 'npc-jawa', dialog: '“Baca Kitab Candi & Warisan Jawa di pelataran selatan sebagai kisi-kisi Ujian Budaya!\nMasuki Sayap Rahasia di timur untuk 3 Obor Sakral & Arena Ujian.”' });
      this.addObject('book-jawa', 636, 412, 'KITAB CANDI (KISI-KISI)', 'book');
      this.addObject('portal-wing', 864, 300, 'SAYAP RAHASIA →', 'portal');
      this.addObject('fragA', 138, 302, 'FRAGMEN I', 'fragment');
      this.addObject('fragB', 822, 302, 'FRAGMEN II', 'fragment');
      this.addObject('fragC', 480, 224, 'FRAGMEN III', 'fragment');
      this.addObject('relief', 480, 326, 'SUSUN RELIEF', 'puzzle');
      this.addObject('relic', 480, 152, 'PUSAKA I', 'relic');
      this.addObject('c-lontar', 114, 154, 'BENDA BUDAYA', 'collectible');
    } else if (this.level === 'bali') {
      this.addObject('npc-bali', 392, 434, 'TETUA TAMAN', 'npc', { symbolKey: 'bali', portrait: 'npc-bali', dialog: '“Pelajari Lontar Pura & Taman Tirta untuk kisi-kisi Ujian Budaya Bali!\nKalahkan Barong Bayangan di gerbang tengah dan masukilah Sayap Rahasia di timur.”' });
      this.addObject('book-bali', 576, 434, 'LONTAR PURA (KISI-KISI)', 'book');
      this.addObject('portal-wing', 864, 300, 'SAYAP RAHASIA →', 'portal');
      this.addObject('symbol0', 118, 216, 'PRASASTI MATAHARI', 'symbol', { symbolKey: 'sun', note: 'Prasasti #1: Matahari — cahaya pertama.', dialog: 'PRASASTI 1/4 — MATAHARI\n“Cahaya fajar membuka langkah pertama.”' });
      this.addObject('symbol2', 842, 216, 'PRASASTI AIR', 'symbol', { symbolKey: 'water', note: 'Prasasti #2: Air — mengalir kedua.', dialog: 'PRASASTI 2/4 — AIR\n“Air tenang menyucikan langkah kedua.”' });
      this.addObject('symbol1', 118, 408, 'PRASASTI BURUNG', 'symbol', { symbolKey: 'bird', note: 'Prasasti #3: Burung — melintas ketiga.', dialog: 'PRASASTI 3/4 — BURUNG\n“Sayap burung memandu urutan ketiga.”' });
      this.addObject('symbol3', 842, 408, 'PRASASTI DAUN', 'symbol', { symbolKey: 'leaf', note: 'Prasasti #4: Daun — penutup hijau.', dialog: 'PRASASTI 4/4 — DAUN\n“Daun hijau menutup keempat tanda penjaga.”' });
      this.addObject('gate', 480, 310, 'GERBANG SIMBOL', 'puzzle');
      this.addObject('relic', 480, 152, 'PUSAKA II', 'relic');
      this.addObject('c-canang', 480, 232, 'BENDA BUDAYA', 'collectible');
    } else if (this.level === 'sumatra') {
      this.addObject('npc-sumatra', 356, 434, 'MUSAFIR BATA', 'npc', { symbolKey: 'sumatra', portrait: 'npc-sumatra', dialog: '“Baca Gulungan Gadang & Songket sebelum ujian akhir Sumatera!\nPecahkan Guci Api merah di dekat musuh untuk ledakan berantai.”' });
      this.addObject('book-sumatra', 610, 434, 'GULUNGAN GADANG (KISI-KISI)', 'book');
      this.addObject('portal-wing', 864, 300, 'SAYAP RAHASIA →', 'portal');
      this.addObject('artifact0', 142, 236, 'ARTEFAK TOPENG', 'artifact', { symbolKey: 'mask', note: 'Topeng → Pedestal 2.', dialog: 'TOPENG KUNO ditemukan!\nSiluet wajah berukir cocok di Pedestal tengah.' });
      this.addObject('artifact1', 818, 236, 'ARTEFAK GENTA', 'artifact', { symbolKey: 'bell', note: 'Genta → Pedestal 3.', dialog: 'GENTA PERUNGGU ditemukan!\nCari ukiran genta di Pedestal ketiga.' });
      this.addObject('artifact2', 480, 212, 'ARTEFAK CAKRA', 'artifact', { symbolKey: 'chakra', note: 'Cakra → Pedestal 1.', dialog: 'CAKRA KUNO ditemukan!\nRoda berjari enam cocok di Pedestal pertama.' });
      this.addObject('pedestal', 480, 324, 'RUANG PEDESTAL', 'puzzle');
      this.addObject('relic', 480, 146, 'PUSAKA III', 'relic');
      this.addObject('c-songket', 120, 386, 'BENDA BUDAYA', 'collectible');
    } else if (this.level === 'final') {
      this.addObject('altar0', 186, 214, 'ALTAR JAWA', 'altar');
      this.addObject('altar1', 774, 214, 'ALTAR BALI', 'altar');
      this.addObject('altar2', 480, 162, 'ALTAR SUMATERA', 'altar');
      this.addObject('book-final', 480, 424, 'PUSTAKA NUSANTARA (KISI-KISI)', 'book');
      this.addObject('message', 480, 304, 'SEGEL PESAN', 'puzzle');
      this.addObject('c-bintang', 818, 412, 'BENDA BUDAYA', 'collectible');
      this.addObject('quiz-npc', 152, 412, 'KUIS BUDAYA', 'quizNpc', { symbolKey: 'bali' });
    }
  }

  createBonusChests() {
    const spots = {
      training: [],
      jawa: [[138, 434]],
      bali: [[822, 152]],
      sumatra: [[818, 430]],
      final: [[154, 412]],
    };
    (spots[this.level] || []).forEach(([x, y]) => {
      const glow = this.add.image(x, y, 'glow-gold').setScale(0.95).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.36).setDepth(3);
      const g = this.add.graphics().setPosition(x, y).setDepth(10 + Math.round(y / 20));
      drawTreasureChest(g, false);
      this.bonusChests.push({ x, y, g, glow, opened: false });
    });
  }

  openBonusChest(chest) {
    if (chest.opened) return;
    chest.opened = true;
    drawTreasureChest(chest.g, true);
    chest.glow.setAlpha(0.05);
    this.audio.sfx('chest');
    this.cameras.main.shake(150, 0.006);
    this.spawnFloatingText(chest.x, chest.y - 26, 'PETI HARTA!', '#ffe296', 14);
    for (let i = 0; i < 6; i += 1) {
      this.spawnDrop(chest.x + Phaser.Math.Between(-10, 10), chest.y, 'coin');
    }
    const buffPool = ['bara', 'kilat', 'tirta'];
    this.spawnDrop(chest.x, chest.y - 6, buffPool[Math.floor(Math.random() * buffPool.length)]);
  }

  createJars() {
    // [x, y, explosive]
    const spots = {
      training: [[280, 200, false], [640, 214, false], [196, 360, false], [662, 344, true]],
      jawa: [[196, 152, false], [764, 152, false], [292, 300, true], [668, 300, true], [410, 442, false], [550, 442, false]],
      bali: [[164, 158, false], [796, 158, false], [164, 312, true], [796, 312, true], [416, 260, false], [544, 260, false]],
      sumatra: [[210, 212, true], [750, 212, true], [210, 396, false], [750, 396, false], [390, 440, false], [570, 440, false]],
      final: [[132, 330, true], [828, 330, true], [320, 450, false], [640, 450, false]],
    };
    (spots[this.level] || []).forEach(([x, y, explosive]) => {
      const g = this.add.graphics().setPosition(x, y).setDepth(10 + Math.round(y / 20));
      drawJar(g, false, explosive);
      this.jars.push({ x, y, g, broken: false, explosive });
    });
  }

  explodeJar(jar) {
    this.audio.sfx('boom');
    this.cameras.main.shake(220, 0.009);
    const blast = this.add.image(jar.x, jar.y, 'glow-red').setScale(0.6).setBlendMode(Phaser.BlendModes.ADD).setDepth(30);
    this.tweens.add({ targets: blast, scale: 2.6, alpha: 0, duration: 420, onComplete: () => blast.destroy() });

    const ring = this.add.circle(jar.x, jar.y, 16, 0xffaa4a, 0.25).setStrokeStyle(4, 0xffe26a).setDepth(29);
    this.tweens.add({ targets: ring, scale: 6.2, alpha: 0, duration: 360, onComplete: () => ring.destroy() });

    this.spawnFloatingText(jar.x, jar.y - 24, 'BOOM!', '#ffaa4a', 15);

    // Damage enemies in blast radius!
    this.enemies.forEach((enemy) => {
      if (enemy.dead) return;
      if (Phaser.Math.Distance.Between(jar.x, jar.y, enemy.x, enemy.y) < 118) {
        const killed = enemy.takeDamage(3, jar.x, jar.y);
        this.spawnFloatingText(enemy.x, enemy.y - 26, killed ? 'KALAH!' : '-3', '#ffe296');
      }
    });

    // Chain-react nearby jars!
    this.jars.forEach((other) => {
      if (other !== jar && !other.broken && Phaser.Math.Distance.Between(jar.x, jar.y, other.x, other.y) < 105) {
        this.time.delayedCall(120, () => this.smashJar(other));
      }
    });
  }

  smashJar(jar) {
    if (jar.broken) return;
    jar.broken = true;
    drawJar(jar.g, true, jar.explosive);
    this.state.jarsSmashed = (this.state.jarsSmashed || 0) + 1;
    this.energy = Math.min(this.maxEnergy, this.energy + 0.5);
    this.bumpCombo();

    for (let i = 0; i < 6; i += 1) {
      const sh = this.add.rectangle(jar.x, jar.y, 5, 5, jar.explosive ? 0xff7b42 : i % 2 === 0 ? 0xc66945 : 0xffe296).setDepth(26);
      const sa = Math.random() * Math.PI * 2;
      const sd = Phaser.Math.Between(18, 46);
      this.tweens.add({ targets: sh, x: sh.x + Math.cos(sa) * sd, y: sh.y + Math.sin(sa) * sd, alpha: 0, duration: 280, onComplete: () => sh.destroy() });
    }

    if (jar.explosive) {
      this.explodeJar(jar);
    } else {
      this.audio.sfx('smash');
    }

    if (this.health < this.maxHealth && Math.random() < 0.3) {
      this.spawnDrop(jar.x, jar.y, 'heart');
    } else if (Math.random() < 0.18) {
      const buffPool = ['bara', 'kilat', 'tirta'];
      this.spawnDrop(jar.x, jar.y, buffPool[Math.floor(Math.random() * buffPool.length)]);
    } else {
      this.spawnDrop(jar.x, jar.y, 'coin');
      if (Math.random() < 0.55) this.spawnDrop(jar.x + 8, jar.y, 'coin');
    }
  }

  spawnEnemyOrb(x, y, angle, speed = 145, color = 0x76e885) {
    const g = this.add.graphics().setPosition(x, y).setDepth(22);
    drawOrb(g, color, 6);
    this.enemyOrbs.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, g, life: 2.8 });
  }

  spawnPlayerWave(angle, damage = null, scale = 1) {
    const dmg = damage ?? (this.state.attackPower || 1);
    const g = this.add.graphics().setPosition(this.player.x, this.player.y).setDepth(25).setBlendMode(Phaser.BlendModes.ADD);
    g.lineStyle(5 * scale, PAL.goldBright, 0.95);
    g.beginPath();
    g.arc(0, 0, 22 * scale, -0.9, 0.9);
    g.strokePath();
    g.lineStyle(2.5 * scale, 0xffffff, 0.95);
    g.strokePath();
    g.setRotation(angle);

    this.playerWaves.push({
      x: this.player.x,
      y: this.player.y,
      vx: Math.cos(angle) * 420,
      vy: Math.sin(angle) * 420,
      g,
      dmg,
      hitIds: new Set(),
      life: 0.72,
      radius: 26 * scale,
    });
  }

  specialAttack() {
    if (this.uiLocked || !this.playerEntity) return;
    if (this.energy < 1) {
      this.showToast('ENERGI PUSAKA BELUM CUKUP! Tebas musuh/kendi untuk mengisi', '#86e2f2');
      this.audio.sfx('wrong');
      return;
    }
    this.energy = Math.max(0, this.energy - 1);
    this.playerEntity.setAction('attack', 260);
    this.audio.sfx('wave');
    const facing = this.playerEntity.direction;
    const angle = { right: 0, left: Math.PI, up: -Math.PI / 2, down: Math.PI / 2 }[facing];
    this.spawnPlayerWave(angle, (this.state.attackPower || 1) + 1, 1.35);
    this.cameras.main.shake(95, 0.004);
    this.refreshObjective();
  }

  spawnBossIfNeeded() {
    if (this.activeBoss || this.state.bossDefeated?.[this.level]) return false;
    const cfgMap = {
      jawa: { x: 480, y: 245, bossKind: 'jawa', name: 'BUTO BATU CANDI', maxHealth: 10 },
      bali: { x: 480, y: 260, bossKind: 'bali', name: 'BARONG BAYANGAN', maxHealth: 12 },
      sumatra: { x: 480, y: 250, bossKind: 'sumatra', name: 'PANGLIMA BATA', maxHealth: 14 },
      final: { x: 480, y: 240, bossKind: 'final', name: 'PENJAGA AGUNG INGATAN', maxHealth: 18 },
    };
    const cfg = cfgMap[this.level];
    if (!cfg) return false;

    const boss = new Enemy(this, { ...cfg, type: 'boss' });
    this.enemies.push(boss);
    this.activeBoss = boss;
    this.audio.startTheme('boss');
    this.audio.sfx('boss');
    this.cameras.main.shake(320, 0.01);
    this.showBossBar(cfg.name);
    this.showToast(`⚠ BOSS MUNCUL: ${cfg.name}!`, '#ff8c69');
    return true;
  }

  /** Unique active skill powered by collected Pusaka! (Key R) */
  usePusakaSkill() {
    if (this.uiLocked || !this.playerEntity) return;
    if (this.pusakaCooldown > 0) {
      this.showToast(`SKILL PUSAKA siap dalam ${Math.ceil(this.pusakaCooldown / 1000)}s`, '#a8d4e0');
      return;
    }
    const hasJawa = this.state.inventory.includes('pusaka-jawa');
    const hasBali = this.state.inventory.includes('pusaka-bali');
    const hasSumatra = this.state.inventory.includes('pusaka-sumatra');
    if (!hasJawa && !hasBali && !hasSumatra) {
      this.showToast('Kumpulkan Pusaka Jawa/Bali/Sumatera untuk membuka Skill [R]!', '#ffe296');
      this.audio.sfx('wrong');
      return;
    }

    this.pusakaCooldown = 9000;
    this.playerEntity.setAction('attack', 300);

    if (hasSumatra) {
      // Bara Songket: 8 blazing crescent waves in all directions!
      this.audio.sfx('wave');
      this.cameras.main.shake(200, 0.008);
      for (let i = 0; i < 8; i += 1) {
        this.spawnPlayerWave((i / 8) * Math.PI * 2, (this.state.attackPower || 1) + 1, 1.05);
      }
      this.spawnFloatingText(this.player.x, this.player.y - 36, 'BARA SONGKET!', '#ffae5a', 14);
    } else if (hasBali) {
      // Tirta Suci: heal +1 heart & activate Perisai Tirta shield!
      this.health = Math.min(this.maxHealth, this.health + 1);
      this.buffTimers.tirta = 12000;
      this.refreshHealth();
      this.audio.sfx('heal');
      this.spawnFloatingText(this.player.x, this.player.y - 36, 'TIRTA SUCI! +1 HP', '#7ef098', 13);
    } else {
      // Hentakan Candi: seismic golden shockwave around Arka!
      this.audio.sfx('quake');
      this.cameras.main.shake(240, 0.009);
      const ring = this.add.circle(this.player.x, this.player.y, 18, PAL.goldBright, 0.25).setStrokeStyle(5, PAL.goldBright).setDepth(28);
      this.tweens.add({ targets: ring, scale: 8, alpha: 0, duration: 420, onComplete: () => ring.destroy() });
      this.enemies.forEach((enemy) => {
        if (enemy.dead) return;
        if (Phaser.Math.Distance.Between(this.player.x, this.player.y, enemy.x, enemy.y) < 165) {
          const killed = enemy.takeDamage((this.state.attackPower || 1) + 2, this.player.x, this.player.y);
          this.spawnFloatingText(enemy.x, enemy.y - 26, killed ? 'KALAH!' : 'HENTAK!', '#ffe296');
        }
      });
      this.jars.forEach((jar) => {
        if (!jar.broken && Phaser.Math.Distance.Between(this.player.x, this.player.y, jar.x, jar.y) < 150) this.smashJar(jar);
      });
      this.spawnFloatingText(this.player.x, this.player.y - 36, 'HENTAKAN CANDI!', '#ffe296', 14);
    }
    this.refreshObjective();
  }

  showBossBar(name) {
    this.hideBossBar();
    const bg = this.add.rectangle(480, 484, 460, 20, 0x090f16, 0.92).setStrokeStyle(2, PAL.goldBright).setDepth(44);
    const fill = this.add.rectangle(254, 484, 452, 12, PAL.danger).setOrigin(0, 0.5).setDepth(45);
    const lbl = text(this, `☠  ${name}`, 480, 466, 10, '#ffe296', { origin: 0.5, fontStyle: 'bold', backgroundColor: '#090f16', padding: { left: 8, right: 8, top: 2, bottom: 2 } }).setDepth(45);
    this.bossBarNodes = [bg, fill, lbl];
    this.bossBarFill = fill;
  }

  hideBossBar() {
    this.bossBarNodes.forEach((n) => n.destroy());
    this.bossBarNodes = [];
    this.bossBarFill = null;
  }

  spawnDrop(x, y, type = 'coin') {
    const g = this.add.graphics().setPosition(x, y).setDepth(15);
    if (type === 'heart') drawHeartDrop(g);
    else if (type === 'bara' || type === 'kilat' || type === 'tirta') drawPowerup(g, type, 0);
    else drawCoin(g, 0);
    this.drops.push({ x, y, g, type, vx: Phaser.Math.Between(-65, 65), vy: Phaser.Math.Between(-90, -35), age: 0 });
  }

  spawnFloatingText(x, y, str, color = '#ffe296', size = 12) {
    const t = text(this, str, x, y, size, color, { origin: 0.5, fontStyle: 'bold', stroke: '#081018', strokeThickness: 3 }).setDepth(46);
    this.tweens.add({ targets: t, y: y - 34, alpha: 0, duration: 720, ease: 'Cubic.easeOut', onComplete: () => t.destroy() });
  }

  refreshObjectStates() {
    for (const o of this.objects) {
      if (o.kind === 'clue') o.done = this.state.clues.includes(o.id);
      else if (o.kind === 'fragment') o.done = this.state.inventory.includes(`frag-${o.id.slice(-1)}`);
      else if (o.kind === 'symbol' || o.kind === 'artifact' || o.kind === 'altar') o.done = this.state.inventory.includes(o.id);
      else if (o.kind === 'collectible') {
        o.done = this.state.collectibles.includes(o.id);
        o.hidden = o.done;
      } else if (o.kind === 'chest') o.done = this.state.solved.training;
      else if (o.kind === 'map') {
        o.hidden = !this.state.solved.training;
        o.done = false;
      } else if (o.kind === 'puzzle') o.done = this.level !== 'final' && this.state.solved[this.level];
      else if (o.kind === 'relic') {
        o.hidden = !this.state.solved[this.level];
        o.done = this.state.inventory.includes(`pusaka-${this.level}`);
      }
    }
    this.redrawFinalBeams();
  }

  createAmbientFx() {
    const addFirefly = (x, y, color = PAL.goldBright) => {
      this.ambientFx.push({ node: this.add.circle(x, y, 2.5, color, 0.65).setDepth(18), x, y, phase: (x + y) % 17 });
    };
    const addFlame = (x, y) => {
      const flame = this.add.circle(x, y - 7, 5, PAL.goldBright, 0.9).setDepth(16);
      const halo = this.add.image(x, y - 4, 'glow-gold').setScale(1.15).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.55).setDepth(4);
      this.torchFx.push({ flame, halo, phase: (x + y) % 9 });
    };

    if (this.level === 'training') {
      [[180, 210], [286, 290], [650, 250], [840, 285], [560, 410]].forEach((p) => addFirefly(...p, 0xffe296));
      [[298, 152], [662, 152], [330, 446], [630, 446]].forEach((p) => addFlame(...p));
    } else if (this.level === 'jawa') {
      [[180, 190], [230, 340], [730, 185], [780, 410], [340, 430], [620, 420]].forEach((p) => addFirefly(...p, 0xffe296));
      [[320, 198], [640, 198], [140, 152], [820, 152]].forEach((p) => addFlame(...p));
      for (let i = 0; i < 8; i += 1) {
        this.petals.push({ node: this.add.image(Math.random() * 900, Math.random() * 480, 'particle-leaf').setScale(0.75).setAlpha(0.6).setDepth(22), vx: 14 + Math.random() * 14, vy: 12 + Math.random() * 12, spin: 30 });
      }
    } else if (this.level === 'bali') {
      [[250, 242], [340, 242], [610, 242], [700, 242], [280, 384], [660, 384]].forEach(([x, y], i) => {
        this.waterFx.push({ node: this.add.ellipse(x, y, 28, 9, 0x98e4d4, 0).setStrokeStyle(1.5, 0xaef0e4, 0.42).setDepth(2), x, y, phase: i * 1.4 });
      });
      [[170, 190], [790, 190], [170, 420], [790, 420]].forEach((p) => addFirefly(...p, 0x9ef5ae));
      [[386, 160], [574, 160]].forEach((p) => addFlame(...p));
      for (let i = 0; i < 12; i += 1) {
        this.petals.push({ node: this.add.image(Math.random() * 900, Math.random() * 480, 'particle-petal').setScale(0.72).setAlpha(0.75).setDepth(22), vx: 16 + Math.random() * 16, vy: 14 + Math.random() * 12, spin: 28 });
      }
    } else if (this.level === 'sumatra') {
      for (let i = 0; i < 12; i += 1) addFirefly(100 + (i * 77) % 760, 150 + (i * 53) % 300, 0xffaa62);
      [[332, 158], [628, 158], [332, 404], [628, 404]].forEach((p) => addFlame(...p));
    } else if (this.level === 'final') {
      [[186, 214, 'glow-cyan'], [774, 214, 'glow-jade'], [480, 162, 'glow-red']].forEach(([x, y, tex]) => {
        const halo = this.add.image(x, y, tex).setScale(1.3).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.45).setDepth(3);
        this.torchFx.push({ flame: halo, halo, phase: x });
      });
      [[314, 158], [646, 158], [194, 424], [766, 424]].forEach((p) => addFlame(...p));
      [[260, 300], [700, 300], [480, 220], [360, 400], [600, 400]].forEach((p) => addFirefly(...p, PAL.goldBright));
    }
  }

  createPlayer() {
    const [sx, sy] = this.data.spawn || [480, 428];
    this.playerEntity = new Player(this, sx, sy);
    this.player = this.playerEntity.container;
    this.pgfx = this.playerEntity.graphics;
    this.auraGfx = this.add.graphics().setDepth(9);
    this.guideArrow = this.add.graphics().setDepth(24);
  }

  createEnemies() {
    const layouts = {
      training: [],
      jawa: [
        { x: 240, y: 390, type: 'snake', name: 'Ular Batu', patrolRange: 64 },
        { x: 720, y: 390, type: 'snake', name: 'Ular Batu', patrolRange: 64 },
        { x: 480, y: 205, type: 'guardian', name: 'Penjaga Candi', patrolRange: 42 },
        { x: 260, y: 176, type: 'spirit', name: 'Kala Api', patrolRange: 40 },
      ],
      bali: [
        { x: 240, y: 310, type: 'guardian', name: 'Bayangan Penjaga', patrolRange: 48 },
        { x: 720, y: 310, type: 'snake', name: 'Ular Kolam', patrolRange: 48 },
        { x: 700, y: 178, type: 'spirit', name: 'Kala Tirta', patrolRange: 40 },
      ],
      sumatra: [
        { x: 245, y: 310, type: 'guardian', name: 'Prajurit Bata', patrolRange: 42 },
        { x: 715, y: 310, type: 'snake', name: 'Ular Rawa', patrolRange: 42 },
        { x: 480, y: 205, type: 'spirit', name: 'Kala Bata', patrolRange: 50 },
      ],
      final: [
        { x: 310, y: 416, type: 'guardian', name: 'Penjaga Ingatan', patrolRange: 50 },
        { x: 650, y: 416, type: 'guardian', name: 'Penjaga Ingatan', patrolRange: 50 },
        { x: 480, y: 224, type: 'spirit', name: 'Kala Surya', patrolRange: 50 },
      ],
    };
    this.enemies = (layouts[this.level] || []).map((cfg) => new Enemy(this, cfg));
  }

  createHUD() {
    const topBar = this.add.graphics().setDepth(40);
    topBar.fillStyle(0x09131c, 0.94);
    topBar.fillRect(0, 0, 960, 48);
    topBar.lineStyle(2, 0xd4aa5b, 0.55);
    topBar.lineBetween(0, 48, 960, 48);

    const compass = this.add.graphics().setDepth(41);
    drawCompass(compass, 24, 24, 12);
    text(this, this.data.num, 24, 24, 8, '#0b141a', { origin: 0.5, fontStyle: 'bold' }).setDepth(42);
    text(this, this.data.title, 42, 13, 11, '#ffe296', { fontStyle: 'bold' }).setDepth(41);
    text(this, this.data.region, 42, 30, 8, '#95b8ae').setDepth(41);

    // Health Hearts + Dash Bar + Energy Orbs
    this.healthText = text(this, '', 286, 15, 13, '#f0826c', { origin: 0.5, fontStyle: 'bold' }).setDepth(41);
    this.refreshHealth();
    this.add.rectangle(286, 33, 62, 6, 0x1e303a).setStrokeStyle(1, 0x527270).setDepth(41);
    this.dashBar = this.add.rectangle(256, 33, 60, 4, PAL.blue).setOrigin(0, 0.5).setDepth(42);

    this.energyPips = [];
    for (let i = 0; i < this.maxEnergy; i += 1) {
      const orb = this.add.circle(344 + i * 15, 24, 5.5, 0x86e2f2).setStrokeStyle(1.5, 0xffffff, 0.6).setDepth(42);
      this.energyPips.push(orb);
    }

    // Coin + Shop pill
    this.add.rectangle(430, 24, 68, 28, 0x162632, 0.95).setStrokeStyle(1, 0xd9ad58).setDepth(41);
    this.coinText = text(this, `● ${this.state.coins || 0}`, 430, 24, 11, '#ffd46a', { origin: 0.5, fontStyle: 'bold' }).setDepth(42);

    // Tokens + Score
    this.add.rectangle(498, 24, 58, 28, 0x162632, 0.95).setStrokeStyle(1, 0x7fe089).setDepth(41);
    this.tokenText = text(this, `✦ ${this.state.tokens}`, 498, 24, 11, '#b4f0b8', { origin: 0.5, fontStyle: 'bold' }).setDepth(42);

    this.add.rectangle(570, 24, 76, 28, 0x162632, 0.95).setStrokeStyle(1, 0x6eb6c7).setDepth(41);
    this.scoreText = text(this, `${this.state.score || 0} P`, 570, 24, 10, '#bfe8f2', { origin: 0.5, fontStyle: 'bold' }).setDepth(42);

    // Action buttons
    const btn = (x, w, label, fn, accent) => {
      const bg = this.add.rectangle(x, 24, w, 28, 0x152732, 0.96).setStrokeStyle(1.5, accent).setDepth(41).setInteractive({ useHandCursor: true });
      const lbl = text(this, label, x, 24, 8.5, '#edf2ec', { origin: 0.5, fontStyle: 'bold' }).setDepth(42);
      bg.on('pointerover', () => { bg.setFillStyle(0x284756); lbl.setColor('#ffe296'); });
      bg.on('pointerout', () => { bg.setFillStyle(0x152732); lbl.setColor('#edf2ec'); });
      bg.on('pointerdown', () => { this.audio.sfx('click'); fn(); });
      return { bg, lbl };
    };
    btn(592, 40, 'BUKU', () => this.bookPanel(), 0xf4cb6a);
    btn(638, 46, 'BUDAYA', () => this.encyclopediaPanel(), 0x7fe089);
    btn(688, 42, 'TOKO', () => this.shopPanel(), PAL.goldBright);
    btn(732, 36, 'TAS', () => this.inventory(), PAL.gold);
    btn(772, 40, 'PETA', () => this.mapPanel(), PAL.blue);
    btn(816, 40, 'HINT', () => this.hint(), PAL.ok);
    this.muteHudBtn = btn(856, 30, this.state.settings.muted ? '🔇' : '🔊', () => this.toggleMute(), 0x7a9992);
    btn(906, 52, 'JEDA', () => this.pause(), PAL.brick);

    // Subtle Merah-Putih-Emas cultural accent stripe under HUD top bar
    const ribbon = this.add.graphics().setDepth(42);
    drawBhinnekaRibbon(ribbon, 0, 47, 960, 4);

    // Objective pill
    this.add.rectangle(480, 67, 560, 26, 0x0a1620, 0.88).setStrokeStyle(1, 0x52746e).setDepth(40);
    this.objective = text(this, '', 480, 67, 10, '#f7f2e4', { origin: 0.5, fontStyle: 'bold' }).setDepth(41);

    // Pusaka Active Skill indicator pill
    this.pusakaSkillText = text(this, '', 864, 522, 9, '#ffe296', {
      origin: 0.5, fontStyle: 'bold', backgroundColor: '#1a2d3a', padding: { left: 8, right: 8, top: 3, bottom: 3 },
    }).setDepth(42);

    this.comboBadge = text(this, '', 872, 82, 13, '#ffe296', {
      origin: 0.5, fontStyle: 'bold', backgroundColor: '#5e281d', padding: { left: 8, right: 8, top: 4, bottom: 4 },
    }).setDepth(45).setVisible(false);
    this.comboBarBg = this.add.rectangle(872, 98, 96, 5, 0x161214).setDepth(45).setVisible(false);
    this.comboBarFill = this.add.rectangle(824, 98, 96, 5, PAL.goldBright).setOrigin(0, 0.5).setDepth(46).setVisible(false);
    this.buffText = text(this, '', 108, 67, 9, '#ffe296', {
      origin: 0.5, fontStyle: 'bold', backgroundColor: '#132834', padding: { left: 8, right: 8, top: 3, bottom: 3 },
    }).setDepth(45).setVisible(false);

    const botBar = this.add.graphics().setDepth(40);
    botBar.fillStyle(0x09131c, 0.92);
    botBar.fillRect(0, 504, 960, 36);
    botBar.lineStyle(1, 0xd4aa5b, 0.42);
    botBar.lineBetween(0, 504, 960, 504);

    this.action = text(this, '', 480, 522, 10, '#cfe0d8', { origin: 0.5, fontStyle: 'bold' }).setDepth(41);
    this.damageFlash = this.add.rectangle(480, 270, 960, 540, 0xe0483a, 0).setDepth(46);
  }

  toggleMute() {
    this.state.settings.muted = !this.state.settings.muted;
    this.audio.apply();
    saveState(this.state);
    if (this.muteHudBtn) this.muteHudBtn.lbl.setText(this.state.settings.muted ? '🔇' : '🔊');
    this.showToast(this.state.settings.muted ? 'SUARA NONAKTIF' : 'SUARA AKTIF', '#cfe0d8');
  }

  createControls() {
    const mk = (x, y, label, fn, color = PAL.panel2) => {
      const b = this.add.rectangle(x, y, 54, 38, color, 0.86).setStrokeStyle(1.5, PAL.gold).setDepth(43).setInteractive({ useHandCursor: true });
      const t = text(this, label, x, y, 10, '#f7f2e4', { origin: 0.5, fontStyle: 'bold' }).setDepth(44);
      b.on('pointerdown', () => { this.audio.sfx('click'); fn(); });
      return [b, t];
    };
    const moveBtn = (x, y, label, axis) => {
      const nodes = mk(x, y, label, () => {});
      const b = nodes[0];
      b.on('pointerdown', () => { this.touchAxis = axis; });
      b.on('pointerup', () => { this.touchAxis = { x: 0, y: 0 }; });
      b.on('pointerout', () => { this.touchAxis = { x: 0, y: 0 }; });
      return nodes;
    };

    this.mobile = [
      ...moveBtn(64, 424, '◀', { x: -1, y: 0 }),
      ...moveBtn(122, 386, '▲', { x: 0, y: -1 }),
      ...moveBtn(122, 462, '▼', { x: 0, y: 1 }),
      ...moveBtn(180, 424, '▶', { x: 1, y: 0 }),
      ...mk(826, 372, 'JURUS', () => this.specialAttack(), 0x205266),
      ...mk(892, 372, 'DASH', () => this.dash(), 0x355c58),
      ...mk(826, 418, 'AKSI', () => this.interact(), PAL.soil),
      ...mk(892, 418, 'KERIS', () => this.attack(), PAL.brickDark),
      ...mk(826, 464, 'TOKO', () => this.shopPanel(), 0x6b4b22),
      ...mk(892, 464, 'TAS', () => this.inventory(), PAL.panel2),
    ];

    this.input.on('pointerup', () => { this.touchAxis = { x: 0, y: 0 }; });
    if (!this.sys.game.device.input.touch) {
      this.mobile.forEach((n) => n.setVisible(false));
    }
  }

  showToast(message, color = '#ffe296') {
    const t = text(this, message, 480, 108, 12, color, {
      origin: 0.5, fontStyle: 'bold', backgroundColor: '#0b1822', padding: { left: 14, right: 14, top: 6, bottom: 6 },
    }).setDepth(48).setAlpha(0);
    this.tweens.add({
      targets: t, alpha: 1, y: 96, duration: 240, ease: 'Power2',
      onComplete: () => this.tweens.add({ targets: t, alpha: 0, y: 84, delay: 1450, duration: 380, onComplete: () => t.destroy() }),
    });
  }

  refreshObjective() {
    if (this.zone === 'wing') {
      const litCount = this.sacredTorches.filter((t) => t.lit).length;
      const arenaTxt = this.arenaActive ? `ARENA GELOMBANG ${this.arenaWave}/2` : 'GONG UJIAN SIAP';
      this.objective.setText(`SAYAP RAHASIA • OBOR ${litCount}/3  •  ${arenaTxt}`);
    } else {
      this.objective.setText(this.objectiveSystem.text());
    }
    this.coinText.setText(`● ${this.state.coins || 0}`);
    this.tokenText.setText(`✦ ${this.state.tokens}`);
    this.scoreText.setText(`${this.state.score || 0} P`);
    this.energyPips?.forEach((p, i) => {
      const full = this.energy >= i + 1;
      p.setFillStyle(full ? 0x76e8f6 : 0x1d3440);
      p.setAlpha(full ? 1 : 0.45);
    });
    if (this.pusakaSkillText) {
      const hasAny = this.state.inventory.includes('pusaka-jawa') || this.state.inventory.includes('pusaka-bali') || this.state.inventory.includes('pusaka-sumatra');
      const label = !hasAny ? '[R] PUSAKA: -' : this.pusakaCooldown > 0 ? `[R] ${Math.ceil(this.pusakaCooldown / 1000)}s` : '[R] PUSAKA SIAP!';
      this.pusakaSkillText.setText(label).setColor(!hasAny ? '#7b918d' : this.pusakaCooldown > 0 ? '#a8c8be' : '#ffe296');
    }
  }

  refreshHealth() {
    const max = Math.min(this.maxHealth, 8);
    this.healthText.setText(Array.from({ length: max }, (_, i) => (i < this.health ? '♥' : '♡')).join(''));
  }

  bumpCombo() {
    this.combo += 1;
    this.comboTimer = 3200;
    if (this.combo > (this.state.bestCombo || 1)) this.state.bestCombo = this.combo;
    if (this.combo >= 5 && !this.saktiActive) {
      this.saktiActive = true;
      this.audio.sfx('sakti');
      this.cameras.main.shake(180, 0.006);
      this.showToast('🔥 MODE SAKTI AKTIF! Tebas lebih cepat + Gelombang Emas!', '#ffe296');
    }
    if (this.combo >= 2) {
      this.comboBadge.setText(this.saktiActive ? `★ SAKTI x${this.combo}!` : `COMBO x${this.combo}!`).setVisible(true).setScale(1.25);
      this.comboBadge.setBackgroundColor(this.saktiActive ? '#9e441c' : '#5e281d');
      this.comboBarBg.setVisible(true);
      this.comboBarFill.setVisible(true);
      this.tweens.add({ targets: this.comboBadge, scale: 1, duration: 180, ease: 'Back.easeOut' });
    }
  }

  dash() {
    if (this.uiLocked || !this.playerEntity) return;
    const axis = this.touchAxis.x || this.touchAxis.y ? this.touchAxis : this.inputSystem.getAxis();
    if (this.playerEntity.triggerDash(axis)) {
      this.cameras.main.shake(60, 0.002);
    }
  }

  update(time, delta) {
    if (!this.playerEntity) return;
    this.updateAmbientFx(time, delta);
    if (this.uiLocked) return;

    if (this.hitstopTimer > 0) {
      this.hitstopTimer -= delta;
      return;
    }

    // Gentle passive energy recharge
    if (this.energy < this.maxEnergy) {
      this.energy = Math.min(this.maxEnergy, this.energy + (delta / 1000) * 0.22);
      this.energyPips.forEach((p, i) => {
        const full = this.energy >= i + 1;
        p.setFillStyle(full ? 0x76e8f6 : 0x1d3440);
        p.setAlpha(full ? 1 : 0.45);
      });
    }

    if (this.slashResetTimer > 0) {
      this.slashResetTimer -= delta;
      if (this.slashResetTimer <= 0) this.slashStep = 0;
    }
    if (this.comboTimer > 0) {
      this.comboTimer -= delta;
      if (this.comboBarFill?.visible) {
        this.comboBarFill.width = Math.max(0, (this.comboTimer / 3200) * 96);
        this.comboBarFill.setFillStyle(this.saktiActive ? 0xff9238 : PAL.goldBright);
      }
      if (this.comboTimer <= 0) {
        this.combo = 0;
        this.saktiActive = false;
        this.comboBadge?.setVisible(false);
        this.comboBarBg?.setVisible(false);
        this.comboBarFill?.setVisible(false);
      }
    }

    // Power-up buff timers & live aura ring
    let activeLabels = [];
    if (this.buffTimers.bara > 0) { this.buffTimers.bara -= delta; activeLabels.push(`🔥 BARA ${Math.ceil(this.buffTimers.bara / 1000)}s`); }
    if (this.buffTimers.kilat > 0) { this.buffTimers.kilat -= delta; activeLabels.push(`⚡ KILAT ${Math.ceil(this.buffTimers.kilat / 1000)}s`); }
    if (this.buffTimers.tirta > 0) { this.buffTimers.tirta -= delta; activeLabels.push(`🛡 TIRTA ${Math.ceil(this.buffTimers.tirta / 1000)}s`); }
    this.playerEntity.baseSpeed = this.buffTimers.kilat > 0 ? 228 : this.saktiActive ? 196 : 165;
    if (this.buffText) {
      if (activeLabels.length) this.buffText.setText(activeLabels[0]).setVisible(true);
      else this.buffText.setVisible(false);
    }
    if (this.auraGfx) {
      this.auraGfx.clear();
      const pulse = 22 + Math.sin(time * 0.01) * 3;
      if (this.saktiActive) {
        this.auraGfx.lineStyle(3, 0xffd26a, 0.72);
        this.auraGfx.strokeCircle(this.player.x, this.player.y + 4, pulse + 4);
      }
      if (this.buffTimers.bara > 0) {
        this.auraGfx.lineStyle(2.5, 0xff7b42, 0.85);
        this.auraGfx.strokeCircle(this.player.x, this.player.y + 4, pulse);
      }
      if (this.buffTimers.tirta > 0) {
        this.auraGfx.lineStyle(2.5, 0x7ef098, 0.85);
        this.auraGfx.strokeCircle(this.player.x, this.player.y + 4, pulse + 8);
      }
    }

    this.attackCooldown = Math.max(0, this.attackCooldown - delta);
    if (this.pusakaCooldown > 0) {
      this.pusakaCooldown = Math.max(0, this.pusakaCooldown - delta);
      if (this.pusakaSkillText) {
        const hasAny = this.state.inventory.includes('pusaka-jawa') || this.state.inventory.includes('pusaka-bali') || this.state.inventory.includes('pusaka-sumatra');
        if (hasAny) this.pusakaSkillText.setText(this.pusakaCooldown > 0 ? `[R] ${Math.ceil(this.pusakaCooldown / 1000)}s` : '[R] PUSAKA SIAP!').setColor(this.pusakaCooldown > 0 ? '#a8c8be' : '#ffe296');
      }
    }
    const touchMoving = this.touchAxis.x !== 0 || this.touchAxis.y !== 0;
    this.playerEntity.update(this.inputSystem, time, delta, this.obstacles, touchMoving ? this.touchAxis : null);
    this.dashBar.width = Math.max(2, this.playerEntity.dashReadyRatio * 60);
    this.dashBar.setFillStyle(this.playerEntity.dashReadyRatio >= 1 ? PAL.goldBright : PAL.blue);

    this.updateTraps(time, delta);
    this.updateProjectiles(delta);
    this.updateDrops(time, delta);
    this.enemies.forEach((enemy) => enemy.update(time, delta, this.playerEntity, this.obstacles));

    if (this.activeBoss && !this.activeBoss.dead && this.bossBarFill) {
      this.bossBarFill.width = Math.max(2, (this.activeBoss.health / this.activeBoss.maxHealth) * 452);
    }

    this.checkNear(time);
    this.updateGuideArrow(time);
  }

  updateProjectiles(delta) {
    const dt = Math.min(delta, 50) / 1000;

    // Player golden crescent waves!
    for (let i = this.playerWaves.length - 1; i >= 0; i -= 1) {
      const w = this.playerWaves[i];
      w.life -= dt;
      w.x += w.vx * dt;
      w.y += w.vy * dt;
      w.g.setPosition(w.x, w.y);

      let expired = w.life <= 0 || w.x < 40 || w.x > 920 || w.y < 92 || w.y > 496;

      this.jars.forEach((jar) => {
        if (!jar.broken && Phaser.Math.Distance.Between(w.x, w.y, jar.x, jar.y) < w.radius + 14) {
          this.smashJar(jar);
        }
      });

      this.enemies.forEach((enemy) => {
        if (enemy.dead || w.hitIds.has(enemy)) return;
        if (Phaser.Math.Distance.Between(w.x, w.y, enemy.x, enemy.y) < w.radius + enemy.radius) {
          w.hitIds.add(enemy);
          this.bumpCombo();
          const killed = enemy.takeDamage(w.dmg, w.x, w.y);
          this.spawnFloatingText(enemy.x, enemy.y - 24, killed ? 'KALAH!' : `-${w.dmg}`, '#ffe296');
          if (killed) this.hitstopTimer = 42;
        }
      });

      if (expired) {
        w.g.destroy();
        this.playerWaves.splice(i, 1);
      }
    }

    // Enemy poison/spirit orbs!
    for (let i = this.enemyOrbs.length - 1; i >= 0; i -= 1) {
      const o = this.enemyOrbs[i];
      o.life -= dt;
      o.x += o.vx * dt;
      o.y += o.vy * dt;
      o.g.setPosition(o.x, o.y);

      let hit = o.life <= 0 || o.x < 40 || o.x > 920 || o.y < 92 || o.y > 496;
      if (!hit && Phaser.Math.Distance.Between(o.x, o.y, this.player.x, this.player.y) < 18) {
        this.damagePlayer(1, { x: o.x, y: o.y, name: 'BOLA ENERGI' });
        hit = true;
      }
      if (hit) {
        o.g.destroy();
        this.enemyOrbs.splice(i, 1);
      }
    }
  }

  updateDrops(time, delta) {
    const dt = Math.min(delta, 50) / 1000;
    const magnetRange = 110 + ((this.state.magnetLevel || 1) - 1) * 75;
    for (let i = this.drops.length - 1; i >= 0; i -= 1) {
      const d = this.drops[i];
      d.age += dt;
      if (d.age < 0.28) {
        d.x += d.vx * dt; d.y += d.vy * dt; d.vy += 240 * dt;
      } else {
        const dist = Phaser.Math.Distance.Between(d.x, d.y, this.player.x, this.player.y);
        if (dist < magnetRange) {
          const a = Phaser.Math.Angle.Between(d.x, d.y, this.player.x, this.player.y);
          d.x += Math.cos(a) * 320 * dt;
          d.y += Math.sin(a) * 320 * dt;
        }
        if (dist < 28) {
          if (d.type === 'heart') {
            this.health = Math.min(this.maxHealth, this.health + 1);
            this.refreshHealth();
            this.audio.sfx('heal');
            this.spawnFloatingText(d.x, d.y - 10, '+1 HATI', '#ff9b8e');
          } else if (d.type === 'bara') {
            this.buffTimers.bara = 8500;
            this.audio.sfx('buff');
            this.spawnFloatingText(d.x, d.y - 14, 'BARA! ATK x2', '#ff8c42', 13);
            this.showToast('🔥 KERIS BARA AKTIF! Serangan berlipat ganda!', '#ffae5a');
          } else if (d.type === 'kilat') {
            this.buffTimers.kilat = 8500;
            this.playerEntity.dashCooldown = 0;
            this.audio.sfx('buff');
            this.spawnFloatingText(d.x, d.y - 14, 'KILAT! CEPAT', '#6ce8f8', 13);
            this.showToast('⚡ ANGIN KILAT AKTIF! Gerak & Dash secepat kilat!', '#86e2f2');
          } else if (d.type === 'tirta') {
            this.buffTimers.tirta = 12000;
            this.audio.sfx('shield');
            this.spawnFloatingText(d.x, d.y - 14, 'PERISAI TIRTA', '#7ef098', 13);
            this.showToast('🛡 PERISAI TIRTA AKTIF! Menahan 1 serangan musuh!', '#9ef5ae');
          } else {
            const val = 5 * Math.max(1, Math.min(3, this.combo));
            this.saveManager.addCoins(val);
            this.audio.sfx('coin', this.combo);
            this.spawnFloatingText(d.x, d.y - 10, `+${val} KOIN`, '#ffe296');
            this.refreshObjective();
          }
          d.g.destroy();
          this.drops.splice(i, 1);
          continue;
        }
      }
      d.g.setPosition(d.x, d.y);
      if (d.type === 'coin') drawCoin(d.g, Math.floor(time / 60) + i);
      else if (d.type === 'bara' || d.type === 'kilat' || d.type === 'tirta') drawPowerup(d.g, d.type, Math.floor(time / 60) + i);
    }
  }

  updateGuideArrow(time) {
    if (!this.guideArrow || !this.playerEntity) return;
    this.guideArrow.clear();
    const target = this.objects.find((o) => !o.hidden && !o.done && (
      o.kind === 'clue' || o.kind === 'fragment' || o.kind === 'symbol' || o.kind === 'artifact' || o.kind === 'altar'
    )) || this.objects.find((o) => !o.hidden && !o.done && (o.kind === 'puzzle' || o.kind === 'chest'))
      || this.objects.find((o) => !o.hidden && !o.done && (o.kind === 'relic' || o.kind === 'map'));
    if (!target) return;
    if (Phaser.Math.Distance.Between(this.player.x, this.player.y, target.x, target.y) < 76) return;
    const angle = Phaser.Math.Angle.Between(this.player.x, this.player.y, target.x, target.y);
    const pulse = 34 + Math.sin(time * 0.008) * 3;
    const ax = this.player.x + Math.cos(angle) * pulse;
    const ay = this.player.y + Math.sin(angle) * pulse;
    this.guideArrow.fillStyle(PAL.goldBright, 0.8);
    this.guideArrow.fillTriangle(ax + Math.cos(angle) * 9, ay + Math.sin(angle) * 9, ax + Math.cos(angle + 2.3) * 6, ay + Math.sin(angle + 2.3) * 6, ax + Math.cos(angle - 2.3) * 6, ay + Math.sin(angle - 2.3) * 6);
  }

  updateAmbientFx(time, delta) {
    const dt = Math.min(delta, 50) / 1000;
    if (this.finalMandala) this.finalMandala.angle += dt * 9;
    for (const f of this.ambientFx) {
      f.node.x = f.x + Math.sin(time * 0.001 + f.phase) * 7;
      f.node.y = f.y + Math.cos(time * 0.0014 + f.phase) * 5;
      f.node.alpha = 0.25 + ((Math.sin(time * 0.0026 + f.phase) + 1) * 0.28);
    }
    for (const f of this.torchFx) {
      const pulse = 0.92 + Math.sin(time * 0.009 + f.phase) * 0.14;
      f.flame.setScale(pulse);
      if (f.halo !== f.flame) {
        f.halo.setScale(pulse * 1.15);
        f.halo.setAlpha(0.42 + Math.sin(time * 0.011 + f.phase) * 0.14);
      }
    }
    for (const f of this.waterFx) {
      const t = (time * 0.0005 + f.phase) % 1;
      f.node.setScale(0.6 + t * 1.2);
      f.node.setAlpha((1 - t) * 0.42);
    }
    for (const k of this.koiFish) {
      const t = time * 0.001 * k.speed + k.phase;
      k.g.clear();
      drawKoi(k.g, k.cx + Math.cos(t) * k.rx, k.cy + Math.sin(t) * k.ry, Math.atan2(Math.cos(t) * k.ry, -Math.sin(t) * k.rx), k.color);
    }
    for (const p of this.petals) {
      p.node.x += p.vx * dt; p.node.y += p.vy * dt; p.node.angle += p.spin * dt;
      if (p.node.y > 498 || p.node.x > 920) { p.node.x = 40 + Math.random() * 820; p.node.y = 94; }
    }
    for (const b of this.banners) {
      const sway = Math.sin(time * 0.0028 + b.phase) * 5;
      b.g.clear();
      drawUmbulUmbul(b.g, b.x, b.y, b.scale, b.color, b.secondary, sway);
    }
  }

  checkNear(time = 0) {
    this.near = this.interactions.update(this.player.x, this.player.y, time);
    if (this.near) {
      this.action.setText(`[ E / SPACE ]  •  ${this.near.label}`).setColor('#ffe296');
    } else {
      this.action.setText('WASD Gerak · Shift Dash · K Keris · R Pusaka · G Buku · N Budaya · B Toko').setColor('#9ab3aa');
    }
  }

  /** 3-Hit Keris Combo! Hit 3 unleashes PAMUNGKAS wave + bonus damage! */
  attack() {
    if (this.uiLocked || this.attackCooldown > 0 || !this.playerEntity) return;
    this.slashStep = (this.slashStep % 3) + 1;
    this.slashResetTimer = 760;
    const isFinisher = this.slashStep === 3;

    this.attackCooldown = (isFinisher ? 360 : 230) * (this.saktiActive ? 0.72 : 1);
    this.playerEntity.setAction('attack', 220);
    this.audio.sfx(isFinisher ? 'finisher' : 'attack', this.combo);

    const facing = this.playerEntity.direction;
    const facingAngle = { right: 0, left: Math.PI, up: -Math.PI / 2, down: Math.PI / 2 }[facing];
    const arcRadius = isFinisher ? 60 : 46;
    const arc = this.add.graphics().setDepth(24).setBlendMode(Phaser.BlendModes.ADD);
    const arcCol = this.buffTimers.bara > 0 ? 0xff7b42 : isFinisher ? 0xffae4a : PAL.goldBright;
    arc.lineStyle(isFinisher ? 11 : 7, arcCol, 0.95);
    arc.beginPath();
    arc.arc(this.player.x, this.player.y, arcRadius, facingAngle - (isFinisher ? 1.45 : 0.95), facingAngle + (isFinisher ? 1.45 : 0.95));
    arc.strokePath();
    arc.lineStyle(3, 0xffffff, 0.95);
    arc.strokePath();
    this.tweens.add({ targets: arc, alpha: 0, duration: isFinisher ? 260 : 180, onComplete: () => arc.destroy() });

    const baseDmg = (this.state.attackPower || 1) * (this.buffTimers.bara > 0 ? 2 : 1);
    const dmg = baseDmg + (isFinisher ? 1 : 0);
    if (isFinisher || this.saktiActive) {
      this.spawnPlayerWave(facingAngle, baseDmg, isFinisher ? 1.0 : 0.78);
      if (isFinisher) this.spawnFloatingText(this.player.x, this.player.y - 36, 'PAMUNGKAS!', '#ffde6a', 11);
    }

    let hitSomething = false;
    this.sacredTorches.forEach((st, idx) => {
      if (st.lit) return;
      if (Phaser.Math.Distance.Between(this.player.x, this.player.y, st.x, st.y) < 88) {
        hitSomething = true;
        this.lightSacredTorch(idx);
      }
    });
    this.bonusChests.forEach((chest) => {
      if (chest.opened || chest.locked) return;
      if (Phaser.Math.Distance.Between(this.player.x, this.player.y, chest.x, chest.y) < 88) {
        hitSomething = true;
        this.openBonusChest(chest);
      }
    });
    this.jars.forEach((jar) => {
      if (jar.broken) return;
      const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, jar.x, jar.y);
      const ang = Phaser.Math.Angle.Between(this.player.x, this.player.y, jar.x, jar.y);
      if (dist < (isFinisher ? 92 : 76) && Math.abs(Phaser.Math.Angle.Wrap(ang - facingAngle)) < (isFinisher ? 1.8 : 1.45)) {
        hitSomething = true;
        this.smashJar(jar);
      }
    });

    this.enemies.forEach((enemy) => {
      if (enemy.dead) return;
      const distance = Phaser.Math.Distance.Between(this.player.x, this.player.y, enemy.x, enemy.y);
      const angle = Phaser.Math.Angle.Between(this.player.x, this.player.y, enemy.x, enemy.y);
      if (distance < (isFinisher ? 104 : 90) && Math.abs(Phaser.Math.Angle.Wrap(angle - facingAngle)) < (isFinisher ? 1.7 : 1.4)) {
        hitSomething = true;
        this.energy = Math.min(this.maxEnergy, this.energy + 0.45);
        this.bumpCombo();
        const killed = enemy.takeDamage(dmg, this.player.x, this.player.y);
        this.spawnFloatingText(enemy.x, enemy.y - 24, killed ? 'KALAH!' : `-${dmg}`, isFinisher ? '#ffde6a' : '#ff9b8e');
        if (killed) this.hitstopTimer = 45;
      }
    });

    if (hitSomething) {
      this.cameras.main.shake(isFinisher ? 140 : 85, isFinisher ? 0.006 : 0.004);
      this.refreshObjective();
    }
  }

  damagePlayer(amount = 1, source = null) {
    if (this.uiLocked || this.playerEntity.isInvulnerable(this.time.now)) return;
    if (this.buffTimers.tirta > 0) {
      this.buffTimers.tirta = 0;
      this.playerEntity.invulnUntil = this.time.now + 900;
      this.audio.sfx('shield');
      this.spawnFloatingText(this.player.x, this.player.y - 28, 'PERISAI MENAHAN!', '#7ef098', 12);
      this.cameras.main.shake(90, 0.003);
      return;
    }
    this.health = Math.max(0, this.health - amount);
    this.combo = 0;
    this.saktiActive = false;
    this.comboBadge?.setVisible(false);
    this.comboBarBg?.setVisible(false);
    this.comboBarFill?.setVisible(false);
    this.refreshHealth();
    this.audio.sfx('wrong');
    this.cameras.main.shake(180, 0.0075);

    this.damageFlash.setAlpha(0.3);
    this.tweens.add({ targets: this.damageFlash, alpha: 0, duration: 300 });

    if (source) {
      const a = Phaser.Math.Angle.Between(source.x, source.y, this.player.x, this.player.y);
      this.playerEntity.applyKnockback(Math.cos(a) * 260, Math.sin(a) * 260, 1050);
      this.showToast(`${source.name.toUpperCase()} MENYERANG! Shift = Dash / Q = Jurus`, '#f2a48a');
    }

    if (this.health <= 0) {
      this.health = this.maxHealth;
      this.refreshHealth();
      const [sx, sy] = this.data.spawn || [480, 428];
      this.player.setPosition(sx, sy);
      this.dialog('ARKA TERDESAK', 'Cahaya keris menuntunmu kembali ke titik aman dengan penuh tenaga!\nTip: belanja Jamu Kuat atau Asah Keris di Warung Pusaka (B).', null, 'arka');
    }
  }

  onEnemyDefeated(enemy) {
    this.enemies = this.enemies.filter((item) => item !== enemy);
    this.state.defeated = (this.state.defeated || 0) + 1;

    if (enemy.isBoss) {
      this.activeBoss = null;
      this.hideBossBar();
      this.state.bossDefeated ||= {};
      this.state.bossDefeated[this.level] = true;
      this.saveManager.addScore(600);
      this.audio.startTheme(this.data.theme);
      this.audio.sfx('relic');
      this.cameras.main.shake(300, 0.01);
      this.showToast(`★ ${enemy.name} DIKALAHKAN! (+600 POIN)`, '#ffe296');
      // Coin fountain celebration!
      for (let i = 0; i < 8; i += 1) {
        this.spawnDrop(enemy.x + Phaser.Math.Between(-20, 20), enemy.y + Phaser.Math.Between(-15, 15), 'coin');
      }
      this.spawnDrop(enemy.x, enemy.y, 'heart');
    } else {
      this.saveManager.addScore(120 * Math.max(1, Math.min(3, this.combo)));
      this.spawnDrop(enemy.x, enemy.y, 'coin');
      if (this.health < this.maxHealth && Math.random() < 0.5) this.spawnDrop(enemy.x + 8, enemy.y, 'heart');
      else this.spawnDrop(enemy.x - 8, enemy.y, 'coin');

      // Check Optional Wave Arena progression!
      if (this.arenaActive && this.enemies.length === 0) {
        if (this.arenaWave === 1) {
          this.arenaWave = 2;
          this.showToast('⚔ GELOMBANG 2/2 DIMULAI!', '#ffae5a');
          this.time.delayedCall(900, () => {
            if (this.arenaActive) this.spawnArenaWave(2);
          });
        } else {
          this.arenaActive = false;
          this.arenaWave = 0;
          this.state.arenaCleared ||= {};
          this.state.arenaCleared[this.level] = true;
          this.saveManager.addScore(400);
          this.audio.startTheme(this.data.theme);
          this.audio.sfx('powerup');
          this.showToast('★ UJIAN KESAKTIAN SELESAI! (+400 POIN + HARTA)', '#b4f0b8');
          for (let i = 0; i < 7; i += 1) this.spawnDrop(480 + Phaser.Math.Between(-50, 50), 280 + Phaser.Math.Between(-25, 25), 'coin');
          this.spawnDrop(480, 280, 'bara');
          this.spawnDrop(504, 280, 'heart');
        }
      }
    }

    this.refreshObjective();
    this.autoSave();
  }

  handleConfirmKey() {
    if (this.activeDialogClose) { this.activeDialogClose(); return; }
    if (!this.uiLocked) this.interact();
  }

  handleEscapeKey() {
    if (this.activeDialogClose) { this.activeDialogClose(); return; }
    if (this.bookOverlay?.isOpen) { this.bookOverlay.destroy(); this.uiLocked = false; return; }
    if (this.quizOverlay?.isOpen) { this.quizOverlay.destroy(); this.uiLocked = false; return; }
    if (this.encyclopediaOverlay?.isOpen) { this.encyclopediaOverlay.destroy(); this.uiLocked = false; return; }
    if (this.shopOverlay.isOpen) { this.shopOverlay.destroy(); this.uiLocked = false; return; }
    if (this.inventoryPanel.isOpen) { this.inventoryPanel.destroy(); this.uiLocked = false; return; }
    if (this.mapOverlay.isOpen) { this.mapOverlay.destroy(); this.uiLocked = false; return; }
    this.pause();
  }

  interact() {
    if (this.uiLocked || !this.near) return;
    const o = this.near;
    this.playerEntity.setAction('interact', 240);
    this.audio.sfx('click');

    if (o.kind === 'portal') return this.switchZone(o.id === 'portal-wing' ? 'wing' : 'main');
    if (o.kind === 'arenaGong') return this.startArenaChallenge();
    if (o.kind === 'sacredTorch') return this.lightSacredTorch(o.extra.index);
    if (o.kind === 'book') return this.bookPanel();
    if (o.kind === 'quizNpc') return this.quizPanel();
    if (o.kind === 'npc') {
      this.audio.sfx('npc');
      return this.dialog(o.label, o.extra.dialog, null, o.extra.portrait || 'npc-jawa');
    }
    if (o.kind === 'clue') return this.collectClue(o);
    if (o.kind === 'collectible') return this.collectBonus(o);
    if (o.kind === 'chest') return this.openChest();
    if (o.kind === 'map') return this.readMap();
    if (o.kind === 'fragment') return this.collect(o, `frag-${o.id.slice(-1)}`, 'FRAGMEN RELIEF');
    if (o.kind === 'symbol') return this.collect(o, o.id, 'SIMBOL PRASASTI');
    if (o.kind === 'artifact') return this.collect(o, o.id, 'ARTEFAK KUNO');
    if (o.kind === 'altar') return this.collect(o, o.id, 'ALTAR INGATAN');
    if (o.kind === 'puzzle') return this.openPuzzle();
    if (o.kind === 'relic') return this.collectRelic();
  }

  collectClue(o) {
    if (this.state.clues.includes(o.id)) {
      this.dialog('SUDAH DICATAT', o.extra.dialog || 'Petunjuk ini sudah tercatat di Tas Arka.', null, o.extra.portrait || 'arka');
      return;
    }
    this.saveManager.addClue(o.id, o.extra.note);
    this.playerEntity.setAction('pickup', 360);
    this.audio.sfx('pickup');
    this.refreshObjectStates(); this.refreshObjective();
    this.spawnFloatingText(o.x, o.y - 20, '+100 POIN', '#ffe296');
    this.showToast('+1 PETUNJUK  •  +1 TOKEN HINT', '#ffe296');
    this.dialog('PETUNJUK DITEMUKAN', o.extra.dialog, null, o.extra.portrait || 'kakek');
  }

  collectBonus(o) {
    if (this.state.collectibles.includes(o.id)) return;
    this.saveManager.addCollectible(o.id);
    this.playerEntity.setAction('pickup', 360);
    this.audio.sfx('collectible');
    const info = COLLECTIBLE_INFO[o.id] || { name: o.label, desc: 'Benda berharga warisan Nusantara.' };
    this.refreshObjectStates(); this.refreshObjective();
    this.spawnFloatingText(o.x, o.y - 20, '+250 POIN!', '#86e2f2');
    this.showToast(`KOLEKSI: ${info.name.toUpperCase()} (+1 TOKEN)`, '#86e2f2');
    this.dialog(`KOLEKSI BUDAYA • ${info.name.toUpperCase()}`, `${info.desc}\n\nBonus: +250 Poin & +1 Token Hint!`, null, 'arka');
  }

  collect(o, item, category) {
    if (this.state.inventory.includes(item)) {
      this.dialog('SUDAH DIAMBIL', o.extra.dialog || `${o.label} sudah tersimpan di tas Arka.`, null, 'arka');
      return;
    }
    this.playerEntity.setAction('pickup', 360);
    this.state.inventory = addUnique(this.state.inventory, item);
    this.saveManager.addScore(150);
    if (o.extra.note) this.saveManager.addNote(o.id, o.extra.note);
    this.audio.sfx('pickup');
    this.refreshObjectStates(); this.refreshObjective(); this.autoSave();
    this.spawnFloatingText(o.x, o.y - 22, '+150 POIN', '#ffe296');
    this.showToast(`${category}: ${o.label}`, '#ffe296');
    this.dialog(category, o.extra.dialog || `${o.label} berhasil dimasukkan ke tas Arka.`, () => {
      // Trigger epic Boss encounter once all key relics of Bali/Sumatra/Final are gathered!
      if (this.objectiveSystem.isComplete() && !this.state.bossDefeated?.[this.level]) {
        this.spawnBossIfNeeded();
      }
    }, 'arka');
  }

  openChest() {
    if (this.state.solved.training) {
      this.dialog('KOTAK SUDAH TERBUKA', 'Peta perjalanan Kakek menunggu di dekat permadani.', null, 'arka');
      return;
    }
    if (this.state.clues.length < 3) {
      this.dialog('KOTAK TERKUNCI', `Masih kurang ${3 - this.state.clues.length} petunjuk lagi.`, null, 'arka');
      return;
    }
    this.scene.launch('PuzzleScene', { type: 'combination', title: 'KOMBINASI KOTAK KAKEK' });
    this.scene.pause();
  }

  readMap() {
    if (!this.state.solved.training) {
      this.dialog('PETA TERTUTUP', 'Buka kotak peninggalan Kakek terlebih dahulu.', null, 'arka');
      return;
    }
    if (!this.state.examsPassed?.training) {
      this.dialog(
        'UJIAN BUDAYA PROLOG',
        'Sebelum berangkat ke Candi Jawa, buktikan pengetahuanmu!\nJawab minimal 2 dari 3 soal dari Buku Bacaan [G] untuk membuka gerbang perjalanan.',
        () => this.startMissionExam(() => this.levelComplete()),
        'kakek',
      );
      return;
    }
    this.dialog('PETA PERJALANAN DITEMUKAN', 'Jejak pertama mengarah ke kompleks candi batu di Jawa.\nPetualangan Arka melintasi Nusantara dimulai!', () => this.levelComplete(), 'kakek');
  }

  openPuzzle() {
    if (!this.objectiveSystem.isComplete() && !this.state.solved[this.level]) {
      const rem = this.data.total - this.objectiveSystem.count();
      this.dialog('BELUM LENGKAP', `Masih ada ${rem} ${this.data.progressLabel.toLowerCase()} yang perlu ditemukan.`, null, 'arka');
      return;
    }
    // Must defeat active Boss before unlocking the seal!
    if (this.activeBoss && !this.activeBoss.dead) {
      this.dialog('PENJAGA MASIH BERDIRI', `Kalahkan ${this.activeBoss.name} terlebih dahulu untuk membuka mekanisme!`, null, 'arka');
      return;
    }
    if (['jawa', 'bali', 'sumatra', 'final'].includes(this.level) && !this.state.bossDefeated?.[this.level]) {
      if (this.spawnBossIfNeeded()) return;
    }
    if (this.level !== 'final' && this.state.solved[this.level]) {
      this.dialog('SUDAH TERBUKA', 'Ambil Pusaka di Ruang Pusaka utara!', null, 'arka');
      return;
    }
    const mapType = { jawa: 'sliding', bali: 'sequence', sumatra: 'placement', final: 'final' };
    const mapTitle = { jawa: 'SLIDING RELIEF CANDI', bali: 'URUTAN SIMBOL PENJAGA', sumatra: 'PENEMPATAN ARTEFAK', final: 'SEGEL TIGA ALTAR INGATAN' };
    this.scene.launch('PuzzleScene', { type: mapType[this.level], title: mapTitle[this.level] });
    this.scene.pause();
  }

  onPuzzleSolved() {
    this.scene.resume();
    this.saveManager.markSolved(this.level);
    this.audio.sfx('door');
    this.refreshObjectStates(); this.refreshObjective();
    this.cameras.main.shake(160, 0.005);

    if (this.level === 'training') {
      this.state.inventory = addUnique(this.state.inventory, 'peta-perjalanan');
      this.showToast('KOTAK TERBUKA! Peta Perjalanan muncul.', '#b4f0b8');
      this.dialog('KOTAK TERBUKA', 'Peta perjalanan Kakek telah muncul di dekat permadani.', null, 'kakek');
    } else if (this.level === 'jawa') {
      this.showToast('RUANG PUSAKA TERBUKA!', '#b4f0b8');
      this.dialog('JALAN TERBUKA', 'Relief batu menyatu! Ambil Pusaka I di Ruang Pusaka utara.', null, 'npc-jawa');
    } else if (this.level === 'bali') {
      this.showToast('CANDI BENTAR TERBUKA!', '#b4f0b8');
      this.dialog('GERBANG AKTIF', 'Urutan prasasti tepat! Ambil Pusaka II di balik Candi Bentar.', null, 'npc-bali');
    } else if (this.level === 'sumatra') {
      this.showToast('RUANG PUSAKA TERBUKA!', '#b4f0b8');
      this.dialog('RUANG PUSAT SELARAS', 'Ketiga artefak terpasang! Ambil Pusaka III di Ruang Pusaka utara.', null, 'npc-sumatra');
    } else if (this.level === 'final') {
      if (!this.state.examsPassed?.final) {
        this.dialog(
          'UJIAN BESAR NUSANTARA',
          'Satu langkah terakhir sebelum membuka Pesan Kakek!\nJawab minimal 2 dari 3 soal dari Pustaka Nusantara [G].',
          () => this.startMissionExam(() => {
            this.state.level = 'ending';
            saveState(this.state);
            this.cameras.main.fadeOut(500, 7, 13, 20);
            this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('EndingScene'));
          }),
          'kakek',
        );
        return;
      }
      this.state.level = 'ending';
      saveState(this.state);
      this.cameras.main.fadeOut(500, 7, 13, 20);
      this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('EndingScene'));
    }
    this.autoSave();
  }

  collectRelic() {
    if (!this.state.solved[this.level]) {
      this.dialog('TERKUNCI', 'Selesaikan puzzle utama terlebih dahulu.', null, 'arka');
      return;
    }
    if (!this.state.examsPassed?.[this.level]) {
      this.dialog(
        'SEGEL UJIAN BUDAYA',
        `Pusaka ${this.level.toUpperCase()} dijaga oleh kearifan leluhur!\nJawab minimal 2 dari 3 soal berdasarkan Buku Bacaan [G] untuk membuka segel.`,
        () => this.startMissionExam(() => this.collectRelic()),
        'arka',
      );
      return;
    }
    const relic = `pusaka-${this.level}`;
    if (!this.state.inventory.includes(relic)) {
      this.state.inventory.push(relic);
      this.saveManager.addScore(400);
      this.audio.sfx('relic');
    }
    this.refreshObjectStates(); this.refreshObjective();
    this.levelComplete();
  }

  levelComplete() {
    this.uiLocked = true;
    const next = this.data.next;
    this.state.level = next;
    this.state.checkpoint = `${this.level}-complete`;
    saveState(this.state);
    this.audio.sfx('complete');

    this.add.rectangle(480, 270, 960, 540, 0x04070b, 0.8).setDepth(55).setInteractive();
    panel(this, 180, 132, 600, 276, 0x0c1922, 0.99, PAL.goldBright, 12).setDepth(56);
    const frame = this.add.graphics().setDepth(57);
    ornamentFrame(frame, 192, 144, 576, 252, PAL.goldBright);
    drawBatikDivider(frame, 230, 730, 206, PAL.gold);

    text(this, 'BAB SELESAI', 480, 178, 28, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(58);
    text(
      this,
      this.level === 'training'
        ? 'Peta perjalanan Kakek telah ditemukan!\nSaatnya melangkah menuju Candi Batu Jawa.'
        : `Pusaka ${this.level.toUpperCase()} berhasil dijaga!\nTotal Skor: ${this.state.score}  •  Koin: ${this.state.coins}`,
      480, 250, 13, '#e2e9e0', { origin: 0.5, align: 'center', lineSpacing: 7 },
    ).setDepth(58);

    const b = this.add.rectangle(480, 336, 286, 46, PAL.brick).setStrokeStyle(2, PAL.goldBright).setDepth(58).setInteractive({ useHandCursor: true });
    const bt = text(this, next === 'ending' ? 'BUKA RUANG INGATAN' : 'LANJUTKAN PERJALANAN', 480, 336, 12, '#f7f2e4', { origin: 0.5, fontStyle: 'bold' }).setDepth(59);
    b.on('pointerover', () => { b.setFillStyle(0xc46046); bt.setColor('#ffe296'); });
    b.on('pointerout', () => { b.setFillStyle(PAL.brick); bt.setColor('#f7f2e4'); });
    b.on('pointerdown', () => {
      this.audio.sfx('door');
      this.cameras.main.fadeOut(400, 7, 13, 20);
      this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start(next === 'ending' ? 'EndingScene' : 'GameScene'));
    });
  }

  bookPanel() {
    if (this.activeDialogClose) return;
    if (this.uiLocked && !this.bookOverlay.isOpen) return;
    if (this.bookOverlay.isOpen) { this.bookOverlay.destroy(); this.uiLocked = false; return; }
    this.uiLocked = true;
    this.bookOverlay.show(this.level, this.state, this.saveManager, () => {
      this.bookOverlay.destroy(); this.uiLocked = false;
      this.refreshObjective();
    });
  }

  startMissionExam(onPass) {
    this.uiLocked = true;
    this.quizOverlay.showExam(
      this.level,
      this.state,
      this.saveManager,
      () => {
        this.uiLocked = false;
        this.refreshObjective();
        onPass?.();
      },
      () => {
        this.uiLocked = false;
      },
    );
  }

  quizPanel() {
    if (this.activeDialogClose) return;
    if (this.uiLocked && !this.quizOverlay.isOpen) return;
    if (this.quizOverlay.isOpen) { this.quizOverlay.destroy(); this.uiLocked = false; return; }
    this.uiLocked = true;
    this.audio.sfx('npc');
    this.quizOverlay.show(this.state, this.saveManager, () => this.refreshObjective(), () => {
      this.quizOverlay.destroy(); this.uiLocked = false;
    });
  }

  encyclopediaPanel() {
    if (this.activeDialogClose) return;
    if (this.uiLocked && !this.encyclopediaOverlay.isOpen) return;
    if (this.encyclopediaOverlay.isOpen) { this.encyclopediaOverlay.destroy(); this.uiLocked = false; return; }
    this.uiLocked = true;
    this.encyclopediaOverlay.show(this.state, () => {
      this.encyclopediaOverlay.destroy(); this.uiLocked = false;
    });
  }

  shopPanel() {
    if (this.activeDialogClose) return;
    if (this.uiLocked && !this.shopOverlay.isOpen) return;
    if (this.shopOverlay.isOpen) { this.shopOverlay.destroy(); this.uiLocked = false; return; }
    this.uiLocked = true;
    this.shopOverlay.show(this.state, this.saveManager, () => this.refreshObjective(), () => {
      this.shopOverlay.destroy(); this.uiLocked = false;
    });
  }

  inventory() {
    if (this.activeDialogClose) return;
    if (this.uiLocked && !this.inventoryPanel.isOpen) return;
    if (this.inventoryPanel.isOpen) { this.inventoryPanel.destroy(); this.uiLocked = false; return; }
    this.uiLocked = true;
    this.inventoryPanel.show(this.state, () => { this.inventoryPanel.destroy(); this.uiLocked = false; });
  }

  mapPanel() {
    if (this.activeDialogClose) return;
    if (this.uiLocked && !this.mapOverlay.isOpen) return;
    if (this.mapOverlay.isOpen) { this.mapOverlay.destroy(); this.uiLocked = false; return; }
    this.uiLocked = true;
    this.mapOverlay.show(this.data, this.state, () => { this.mapOverlay.destroy(); this.uiLocked = false; });
  }

  hint() {
    if (this.uiLocked) return;
    this.audio.sfx('hint');
    let msg = this.data.help;
    if (this.activeBoss && !this.activeBoss.dead) msg = `Kalahkan ${this.activeBoss.name} dulu! Gunakan Q/L (Jurus Gelombang) dan Shift (Dash)!`;
    else if (this.state.solved[this.level]) msg = this.data.relicObjective;
    else if (this.objectiveSystem.isComplete()) msg = this.data.puzzleObjective;

    const target = this.objects.find((o) => !o.hidden && !o.done && (
      o.kind === 'clue' || o.kind === 'fragment' || o.kind === 'symbol' || o.kind === 'artifact' || o.kind === 'altar' || o.kind === 'puzzle' || o.kind === 'chest' || o.kind === 'relic' || o.kind === 'map'
    ));
    if (target) {
      for (let i = 0; i < 6; i += 1) {
        const sp = this.add.image(this.player.x, this.player.y, 'glow-gold').setScale(0.28).setBlendMode(Phaser.BlendModes.ADD).setDepth(44);
        this.tweens.add({ targets: sp, x: target.x, y: target.y, alpha: 0, delay: i * 90, duration: 520, ease: 'Cubic.easeInOut', onComplete: () => sp.destroy() });
      }
    }

    const usedToken = this.state.tokens > 0;
    if (usedToken) {
      this.saveManager.consumeToken(1);
      this.state.hintsUsed = (this.state.hintsUsed || 0) + 1;
      this.refreshObjective();
    }
    this.dialog(usedToken ? 'PETUNJUK (1 TOKEN)' : 'PETUNJUK GRATIS', `${msg}\n\n${usedToken ? '1 Token Hint digunakan.' : 'Token habis — petunjuk dasar tetap tersedia.'}`, null, 'kakek');
  }

  pause() {
    if (this.uiLocked && !this.pausePanel.isOpen) return;
    if (this.pausePanel.isOpen) { this.pausePanel.destroy(); this.uiLocked = false; return; }
    this.uiLocked = true;
    this.pausePanel.show({
      state: this.state, audio: this.audio,
      resume: () => { this.pausePanel.destroy(); this.uiLocked = false; },
      save: () => { this.autoSave(); this.showToast('CHECKPOINT TERSIMPAN', '#86e2f2'); },
      menu: () => {
        this.pausePanel.destroy(); this.uiLocked = false;
        this.cameras.main.fadeOut(320, 7, 13, 20);
        this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('MenuScene'));
      },
    });
  }

  dialog(titleStr, body, onClose, portrait = null) {
    if (this.activeDialogClose) {
      this.dialogNodes.forEach((n) => n.destroy());
      this.dialogNodes = [];
      this.activeDialogClose = null;
    }
    this.uiLocked = true;
    const shade = this.add.rectangle(480, 270, 960, 540, 0x04070b, 0.7).setDepth(50).setInteractive();
    const box = panel(this, 118, 152, 724, 232, 0x0c1922, 0.99, PAL.goldBright, 12).setDepth(51);
    const frame = this.add.graphics().setDepth(52);
    ornamentFrame(frame, 130, 164, 700, 208, PAL.gold);

    const hasPortrait = Boolean(portrait);
    if (hasPortrait) drawPortrait(frame, portrait, 182, 258);
    const textCenterX = hasPortrait ? 520 : 480;
    const header = text(this, titleStr, textCenterX, 186, 17, '#ffe296', { fontStyle: 'bold' }).setOrigin(0.5).setDepth(53);
    const divider = this.add.graphics().setDepth(53);
    divider.lineStyle(1, PAL.gold, 0.45);
    divider.lineBetween(hasPortrait ? 236 : 176, 206, 790, 206);
    const bodyText = text(this, body, textCenterX, 266, 13, '#e6ece3', {
      align: hasPortrait ? 'left' : 'center', lineSpacing: 6, wordWrap: { width: hasPortrait ? 530 : 620 },
    }).setOrigin(0.5).setDepth(53);
    const closeBg = this.add.rectangle(textCenterX, 344, 208, 34, 0x864937).setStrokeStyle(2, PAL.goldBright).setDepth(53).setInteractive({ useHandCursor: true });
    const closeTxt = text(this, 'LANJUTKAN  [ E / ENTER ]', textCenterX, 344, 10, '#f7f2e4', { origin: 0.5, fontStyle: 'bold' }).setDepth(54);

    this.dialogNodes = [shade, box, frame, header, divider, bodyText, closeBg, closeTxt];
    const dismiss = () => {
      if (!this.activeDialogClose) return;
      this.audio.sfx('click');
      this.dialogNodes.forEach((n) => n.destroy());
      this.dialogNodes = [];
      this.activeDialogClose = null;
      this.uiLocked = false;
      onClose?.();
    };
    this.activeDialogClose = dismiss;
    closeBg.on('pointerover', () => closeBg.setFillStyle(0xa65c45));
    closeBg.on('pointerout', () => closeBg.setFillStyle(0x864937));
    closeBg.on('pointerdown', dismiss);
    shade.on('pointerdown', dismiss);
  }

  autoSave() {
    this.saveManager?.checkpoint(this.level, 'active');
  }
}
