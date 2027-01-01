import Phaser from 'phaser';

export class InteractionSystem {
  constructor(scene) {
    this.scene = scene;
    this.objects = [];
    this.near = null;
  }

  register(object) {
    this.objects.push(object);
    return object;
  }

  nearest(playerX, playerY, radius = 74) {
    let result = null;
    let distance = radius;
    for (const object of this.objects) {
      if (object.hidden) continue;
      const next = Phaser.Math.Distance.Between(playerX, playerY, object.x, object.y);
      if (next < distance) {
        distance = next;
        result = object;
      }
    }
    this.near = result;
    return result;
  }

  update(playerX, playerY, time = 0) {
    const near = this.nearest(playerX, playerY);
    for (const object of this.objects) {
      if (object.hidden) {
        object.glow.setVisible(false);
        object.icon.setVisible(false);
        object.labelNode.setVisible(false);
        object.beacon?.setVisible(false);
        continue;
      }
      const focused = object === near;
      const done = Boolean(object.done);
      const bob = done ? 0 : Math.sin(time * 0.004 + object.x * 0.05) * 2.5;
      object.icon.y = object.y + bob;

      object.glow.setVisible(true);
      object.glow.setAlpha(done ? 0.02 : focused ? 0.28 : 0.08 + Math.sin(time * 0.004 + object.y) * 0.03);
      object.glow.setScale(focused ? 1.25 + Math.sin(time * 0.009) * 0.1 : 1);

      object.icon.setAlpha(done ? 0.45 : focused ? 1 : 0.94);
      object.icon.setScale(focused ? 1.1 : 1);

      if (object.beacon) {
        object.beacon.setVisible(!done);
        object.beacon.y = object.y - 28 + Math.sin(time * 0.006 + object.x) * 3;
        object.beacon.setAlpha(focused ? 1 : 0.72);
      }

      object.labelNode.setVisible(focused);
      object.labelNode.y = object.y - 38;
    }
    return near;
  }

  clear() {
    this.objects.forEach((object) => {
      object.icon.destroy();
      object.labelNode.destroy();
      object.glow.destroy();
      object.beacon?.destroy();
    });
    this.objects = [];
    this.near = null;
  }
}
