import Phaser from 'phaser';
import { drawPlayer } from '../utils/draw.js';

export class Player {
  constructor(scene, x = 480, y = 420) {
    this.scene = scene;
    this.container = scene.add.container(x, y).setDepth(10);
    this.graphics = scene.add.graphics();
    this.container.add(this.graphics);
    this.direction = 'down';
    this.action = 'idle';
    this.baseSpeed = 165;
    this.dashSpeed = 490;
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.dashDirX = 0;
    this.dashDirY = 1;
    this.lastGhostAt = 0;
    this.lastStepAt = 0;
    this.invulnUntil = 0;
    this.knockVx = 0;
    this.knockVy = 0;
    this.bounds = { minX: 68, maxX: 892, minY: 118, maxY: 470 };
  }

  setPosition(x, y) {
    this.container.setPosition(x, y);
  }

  get x() { return this.container.x; }
  get y() { return this.container.y; }

  get dashCooldownMax() {
    const lvl = this.scene.state?.dashLevel || 1;
    return Math.max(480, 1200 - (lvl - 1) * 260);
  }

  get dashReadyRatio() {
    return Phaser.Math.Clamp(1 - this.dashCooldown / this.dashCooldownMax, 0, 1);
  }

  get isDashing() {
    return this.dashTimer > 0;
  }

  faceToward(tx, ty) {
    const dx = tx - this.x;
    const dy = ty - this.y;
    if (Math.abs(dx) > Math.abs(dy)) this.direction = dx < 0 ? 'left' : 'right';
    else this.direction = dy < 0 ? 'up' : 'down';
  }

  setAction(action, duration = 300) {
    this.action = action;
    if (duration > 0) {
      this.scene.time.delayedCall(duration, () => {
        if (this.action === action) this.action = 'idle';
      });
    }
  }

  triggerDash(axis) {
    if (this.dashCooldown > 0 || this.dashTimer > 0) return false;
    let dx = axis?.x || 0;
    let dy = axis?.y || 0;
    if (dx === 0 && dy === 0) {
      if (this.direction === 'left') dx = -1;
      else if (this.direction === 'right') dx = 1;
      else if (this.direction === 'up') dy = -1;
      else dy = 1;
    }
    const len = Math.hypot(dx, dy) || 1;
    this.dashDirX = dx / len;
    this.dashDirY = dy / len;
    this.dashTimer = 175;
    this.dashCooldown = this.dashCooldownMax;
    const bonusSpeed = (this.scene.state?.dashLevel || 1) - 1;
    this.dashSpeed = 500 + bonusSpeed * 75;
    this.invulnUntil = Math.max(this.invulnUntil, this.scene.time.now + 260);
    this.scene.audio.sfx('dash');
    return true;
  }

  isInvulnerable(now) {
    return now < this.invulnUntil;
  }

  applyKnockback(vx, vy, invulnMs = 950) {
    this.knockVx = vx;
    this.knockVy = vy;
    this.invulnUntil = this.scene.time.now + invulnMs;
  }

  spawnDust(count = 1, tint = 0xf4e4bc) {
    for (let i = 0; i < count; i += 1) {
      const dust = this.scene.add.circle(
        this.x + Phaser.Math.Between(-6, 6),
        this.y + 18 + Phaser.Math.Between(-3, 3),
        Phaser.Math.Between(2, 4),
        tint,
        0.42,
      ).setDepth(3);
      this.scene.tweens.add({
        targets: dust,
        alpha: 0,
        scale: 1.9,
        y: dust.y - 8,
        duration: 280,
        onComplete: () => dust.destroy(),
      });
    }
  }

  spawnGhost() {
    const g = this.scene.add.graphics().setDepth(this.container.depth - 1);
    g.setPosition(this.x, this.y);
    drawPlayer(g, true, true, this.direction, 0, this.action, false, true);
    g.setAlpha(0.42);
    this.scene.tweens.add({
      targets: g,
      alpha: 0,
      scale: 0.92,
      duration: 220,
      onComplete: () => g.destroy(),
    });
  }

  update(input, time, delta = 16.7, obstacles = [], overrideAxis = null) {
    const dt = Math.min(delta, 50) / 1000;
    this.dashCooldown = Math.max(0, this.dashCooldown - delta);
    const axis = overrideAxis || input.getAxis();
    const hurt = this.isInvulnerable(time) && !this.isDashing && Math.floor(time / 70) % 2 === 0;

    if (this.dashTimer > 0) {
      this.dashTimer = Math.max(0, this.dashTimer - delta);
      this.move(this.dashDirX * this.dashSpeed * dt, this.dashDirY * this.dashSpeed * dt, obstacles);
      if (time - this.lastGhostAt > 36) {
        this.spawnGhost();
        this.spawnDust(1, 0xffe296);
        this.lastGhostAt = time;
      }
      drawPlayer(this.graphics, true, true, this.direction, 0, this.action, false, true);
      this.container.setDepth(10 + Math.round(this.y / 20));
      return;
    }

    const moving = Math.abs(axis.x) > 0.05 || Math.abs(axis.y) > 0.05;
    const frame = Math.floor(time / 115) % 4;

    if (Math.hypot(this.knockVx, this.knockVy) > 5) {
      this.move(this.knockVx * dt, this.knockVy * dt, obstacles);
      this.knockVx *= Math.pow(0.05, dt);
      this.knockVy *= Math.pow(0.05, dt);
    } else {
      this.knockVx = 0;
      this.knockVy = 0;
    }

    if (moving) {
      const length = Math.hypot(axis.x, axis.y) || 1;
      const dx = (axis.x / length) * this.baseSpeed * dt;
      const dy = (axis.y / length) * this.baseSpeed * dt;
      if (Math.abs(axis.x) > Math.abs(axis.y)) this.direction = axis.x < 0 ? 'left' : 'right';
      else this.direction = axis.y < 0 ? 'up' : 'down';
      this.move(dx, dy, obstacles);
      drawPlayer(this.graphics, true, false, this.direction, frame, this.action, hurt, false);
      if (time - this.lastStepAt > 220) {
        this.scene.audio.sfx('step', this.scene.data?.surface || 'stone');
        this.spawnDust(1);
        this.lastStepAt = time;
      }
    } else {
      drawPlayer(this.graphics, false, false, this.direction, frame, this.action, hurt, false);
    }

    this.container.setDepth(10 + Math.round(this.y / 20));
  }

  isBlocked(x, y, obstacles) {
    const r = 10;
    return obstacles.some((rect) => (
      x + r > rect.x &&
      x - r < rect.x + rect.width &&
      y + 16 > rect.y &&
      y + 2 < rect.y + rect.height
    ));
  }

  move(dx, dy, obstacles) {
    const b = this.bounds;
    const nextX = Phaser.Math.Clamp(this.x + dx, b.minX, b.maxX);
    if (!this.isBlocked(nextX, this.y, obstacles)) {
      this.container.x = nextX;
    }
    const nextY = Phaser.Math.Clamp(this.y + dy, b.minY, b.maxY);
    if (!this.isBlocked(this.x, nextY, obstacles)) {
      this.container.y = nextY;
    }
  }
}
