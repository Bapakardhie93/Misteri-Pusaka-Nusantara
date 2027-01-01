import Phaser from 'phaser';
import { drawBoss, drawGuardian, drawSnake, drawSpirit } from '../utils/draw.js';

export class Enemy {
  constructor(scene, { x, y, type = 'snake', name = 'Penjaga', patrolRange = 54, bossKind = 'bali', maxHealth = null }) {
    this.scene = scene;
    this.type = type;
    this.bossKind = bossKind;
    this.isBoss = type === 'boss';
    this.name = name;
    this.homeX = x;
    this.homeY = y;
    this.patrolRange = patrolRange;
    this.patrolDir = Math.random() > 0.5 ? 1 : -1;
    this.orbitPhase = Math.random() * Math.PI * 2;
    this.container = scene.add.container(x, y).setDepth(9);
    this.graphics = scene.add.graphics();
    this.hpBar = scene.add.graphics();
    this.container.add([this.graphics, this.hpBar]);

    this.maxHealth = maxHealth || (this.isBoss ? (bossKind === 'final' ? 18 : bossKind === 'jawa' ? 10 : 12) : type === 'guardian' ? 4 : type === 'spirit' ? 3 : 2);
    this.health = this.maxHealth;
    this.speed = this.isBoss ? 58 : type === 'guardian' ? 46 : type === 'spirit' ? 74 : 56;
    this.radius = this.isBoss ? 34 : type === 'guardian' ? 22 : type === 'spirit' ? 16 : 18;
    this.hitCooldown = 0;
    this.hurtUntil = 0;
    this.attackTimer = this.isBoss ? 1400 : 1800 + Math.random() * 800;
    this.chargeTimer = 0;
    this.chargeVx = 0;
    this.chargeVy = 0;
    this.knockVx = 0;
    this.knockVy = 0;
    this.dead = false;
    this.telegraph = false;
    this.updateSprite(0);
    this.drawHp();
  }

  get x() { return this.container.x; }
  get y() { return this.container.y; }

  get enraged() {
    return this.isBoss && this.health <= this.maxHealth * 0.5;
  }

  drawHp() {
    this.hpBar.clear();
    if (this.dead || this.isBoss || this.health === this.maxHealth) return;
    for (let i = 0; i < this.maxHealth; i += 1) {
      const px = -((this.maxHealth * 8 - 2) / 2) + i * 8;
      this.hpBar.fillStyle(0x090e13, 0.85);
      this.hpBar.fillRect(px - 1, -34, 8, 6);
      this.hpBar.fillStyle(i < this.health ? 0xe86850 : 0x38464c, 1);
      this.hpBar.fillRect(px, -33, 6, 4);
    }
  }

  update(time, delta = 16.7, player, obstacles = []) {
    if (this.dead) return;
    const dt = Math.min(delta, 50) / 1000;
    this.hitCooldown = Math.max(0, this.hitCooldown - delta);
    this.attackTimer -= delta;

    // Active dash/charge lunge
    if (this.chargeTimer > 0) {
      this.chargeTimer -= delta;
      this.tryMove(this.chargeVx * dt, this.chargeVy * dt, obstacles);
      const dist = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);
      if (dist <= this.radius + 18 && this.hitCooldown <= 0) {
        this.hitCooldown = 950;
        this.scene.damagePlayer(1, this);
      }
      this.container.setDepth(10 + Math.round(this.y / 20));
      this.updateSprite(time);
      return;
    }

    if (Math.hypot(this.knockVx, this.knockVy) > 5) {
      this.tryMove(this.knockVx * dt, this.knockVy * dt, obstacles);
      this.knockVx *= Math.pow(0.05, dt);
      this.knockVy *= Math.pow(0.05, dt);
    } else {
      const distance = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
      const distPx = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);

      if (this.isBoss) {
        const rage = this.enraged;
        this.telegraph = this.attackTimer < 420;
        if (distPx > this.radius + 40) {
          const sp = rage ? this.speed * 1.28 : this.speed;
          this.tryMove(Math.cos(distance) * sp * dt, Math.sin(distance) * sp * dt, obstacles);
        }
        if (this.attackTimer <= 0) {
          if (Math.random() < 0.55) {
            // Radial spirit orb burst!
            const count = rage ? 10 : 6;
            const color = this.bossKind === 'final' ? 0x86e2f2 : this.bossKind === 'sumatra' ? 0xff7b42 : 0xffe26a;
            for (let i = 0; i < count; i += 1) {
              const a = (i / count) * Math.PI * 2 + time * 0.001;
              this.scene.spawnEnemyOrb(this.x, this.y, a, rage ? 175 : 138, color);
            }
            this.scene.audio.sfx('wave');
            this.attackTimer = rage ? 1500 : 2100;
          } else {
            // Telegraphed boss lunge charge!
            this.chargeTimer = 360;
            this.chargeVx = Math.cos(distance) * (rage ? 310 : 250);
            this.chargeVy = Math.sin(distance) * (rage ? 310 : 250);
            this.scene.audio.sfx('dash');
            this.attackTimer = rage ? 1650 : 2250;
          }
        }
      } else if (this.type === 'snake') {
        this.telegraph = distPx < 220 && this.attackTimer < 380;
        if (distPx < 230 && distPx > 105) {
          this.tryMove(Math.cos(distance) * this.speed * dt, Math.sin(distance) * this.speed * dt, obstacles);
        } else if (distPx >= 230) {
          const targetOffset = this.patrolDir * this.patrolRange;
          if (Math.abs(this.x - (this.homeX + targetOffset)) < 6) this.patrolDir *= -1;
          this.tryMove(this.patrolDir * this.speed * 0.45 * dt, Math.sin(time * 0.002 + this.homeX) * 6 * dt, obstacles);
        }
        // Spit green poison orb!
        if (distPx < 270 && this.attackTimer <= 0) {
          this.scene.spawnEnemyOrb(this.x, this.y, distance, 145, 0x76e885);
          this.attackTimer = 2400 + Math.random() * 800;
        }
      } else if (this.type === 'spirit') {
        // Swift orbiting fire-spirit (Kala Api)
        this.telegraph = distPx < 250 && this.attackTimer < 420;
        this.orbitPhase += dt * 1.4;
        const targetDist = 135;
        const moveX = (Math.cos(distance) * (distPx > targetDist ? 0.85 : -0.35) + Math.cos(distance + Math.PI / 2) * 0.72) * this.speed * dt;
        const moveY = (Math.sin(distance) * (distPx > targetDist ? 0.85 : -0.35) + Math.sin(distance + Math.PI / 2) * 0.72) * this.speed * dt;
        if (distPx < 290) this.tryMove(moveX, moveY, []);
        else this.tryMove(Math.cos(this.orbitPhase) * 32 * dt, Math.sin(this.orbitPhase) * 24 * dt, []);
        if (distPx < 290 && this.attackTimer <= 0) {
          this.scene.spawnEnemyOrb(this.x, this.y, distance - 0.14, 162, 0xff7b42);
          this.scene.spawnEnemyOrb(this.x, this.y, distance + 0.14, 162, 0xffe26a);
          this.attackTimer = 2600 + Math.random() * 800;
        }
      } else {
        // Guardian charger
        this.telegraph = distPx < 160 && this.attackTimer < 420;
        if (distPx < 220 && distPx > this.radius + 16) {
          this.tryMove(Math.cos(distance) * this.speed * dt, Math.sin(distance) * this.speed * dt, obstacles);
        } else if (distPx >= 220) {
          const targetOffset = this.patrolDir * this.patrolRange;
          if (Math.abs(this.x - (this.homeX + targetOffset)) < 6) this.patrolDir *= -1;
          this.tryMove(this.patrolDir * this.speed * 0.45 * dt, Math.sin(time * 0.002 + this.homeX) * 6 * dt, obstacles);
        }
        if (distPx < 170 && this.attackTimer <= 0) {
          this.chargeTimer = 260;
          this.chargeVx = Math.cos(distance) * 235;
          this.chargeVy = Math.sin(distance) * 235;
          this.attackTimer = 2300 + Math.random() * 700;
        }
      }

      if (distPx <= this.radius + 18 && this.hitCooldown <= 0) {
        this.hitCooldown = 1050;
        this.scene.damagePlayer(1, this);
      }
    }

    this.container.setDepth(10 + Math.round(this.y / 20));
    this.updateSprite(time);
  }

  tryMove(dx, dy, obstacles) {
    const nextX = Phaser.Math.Clamp(this.x + dx, 76, 884);
    const nextY = Phaser.Math.Clamp(this.y + dy, 128, 466);
    const blockedX = obstacles.some((r) => Phaser.Geom.Rectangle.Contains(r, nextX, this.y));
    const blockedY = obstacles.some((r) => Phaser.Geom.Rectangle.Contains(r, this.x, nextY));
    if (!blockedX) this.container.x = nextX;
    if (!blockedY) this.container.y = nextY;
    if (blockedX) this.patrolDir *= -1;
  }

  updateSprite(time) {
    const hurt = time < this.hurtUntil;
    const frame = Math.floor(time / 120);
    if (this.isBoss) drawBoss(this.graphics, this.bossKind, hurt, frame, this.telegraph, this.enraged);
    else if (this.type === 'guardian') drawGuardian(this.graphics, 1, hurt, frame, this.telegraph);
    else if (this.type === 'spirit') drawSpirit(this.graphics, 1, hurt, frame, this.telegraph);
    else drawSnake(this.graphics, 1, hurt, frame, this.telegraph);
  }

  takeDamage(amount = 1, fromX = this.x, fromY = this.y) {
    if (this.dead) return false;
    this.health -= amount;
    this.hurtUntil = this.scene.time.now + 220;
    const angle = Phaser.Math.Angle.Between(fromX, fromY, this.x, this.y);
    const kb = this.isBoss ? 90 : 250;
    this.knockVx = Math.cos(angle) * kb;
    this.knockVy = Math.sin(angle) * kb;
    this.drawHp();

    for (let i = 0; i < (this.isBoss ? 12 : 8); i += 1) {
      const sp = this.scene.add.rectangle(this.x, this.y, 4, 4, i % 2 === 0 ? 0xffe296 : 0xff7b4d).setDepth(28);
      const a = Math.random() * Math.PI * 2;
      const dist = Phaser.Math.Between(22, this.isBoss ? 62 : 46);
      this.scene.tweens.add({
        targets: sp,
        x: sp.x + Math.cos(a) * dist,
        y: sp.y + Math.sin(a) * dist,
        alpha: 0,
        duration: 260,
        onComplete: () => sp.destroy(),
      });
    }

    if (this.health <= 0) {
      this.dead = true;
      this.scene.audio.sfx(this.isBoss ? 'boom' : 'hit');
      this.scene.tweens.add({
        targets: this.container,
        alpha: 0,
        scale: this.isBoss ? 1.8 : 1.5,
        duration: this.isBoss ? 480 : 240,
        onComplete: () => this.container.destroy(),
      });
      this.scene.onEnemyDefeated(this);
      return true;
    }
    this.scene.audio.sfx('hit');
    return false;
  }
}
