export class InputSystem {
  constructor(scene) {
    this.scene = scene;
    this.keys = scene.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT,SHIFT,E,SPACE,ENTER,I,TAB,H,M,N,G,R,K,J,L,Q,U,B,ESC');
    this.actionHandlers = {};
    this.boundEvents = [];
    this.bindDefaults();
  }

  bindDefaults() {
    this.on('interact', () => this.scene.handleConfirmKey?.() ?? this.scene.interact());
    this.on('inventory', () => this.scene.inventory());
    this.on('encyclopedia', () => this.scene.encyclopediaPanel?.());
    this.on('book', () => this.scene.bookPanel?.());
    this.on('pusakaSkill', () => this.scene.usePusakaSkill?.());
    this.on('hint', () => this.scene.hint());
    this.on('map', () => this.scene.mapPanel());
    this.on('shop', () => this.scene.shopPanel?.());
    this.on('attack', () => this.scene.attack());
    this.on('special', () => this.scene.specialAttack?.());
    this.on('dash', () => this.scene.dash?.());
    this.on('pause', () => this.scene.handleEscapeKey?.() ?? this.scene.pause());

    const bind = (event, action) => {
      const callback = (e) => {
        if (event === 'keydown-TAB' || event === 'keydown-SPACE') e?.preventDefault?.();
        this.emit(action);
      };
      this.scene.input.keyboard.on(event, callback);
      this.boundEvents.push([event, callback]);
    };

    bind('keydown-E', 'interact');
    bind('keydown-SPACE', 'interact');
    bind('keydown-ENTER', 'interact');
    bind('keydown-I', 'inventory');
    bind('keydown-TAB', 'inventory');
    bind('keydown-N', 'encyclopedia');
    bind('keydown-G', 'book');
    bind('keydown-R', 'pusakaSkill');
    bind('keydown-H', 'hint');
    bind('keydown-M', 'map');
    bind('keydown-B', 'shop');
    bind('keydown-K', 'attack');
    bind('keydown-J', 'attack');
    bind('keydown-Q', 'special');
    bind('keydown-L', 'special');
    bind('keydown-U', 'special');
    bind('keydown-SHIFT', 'dash');
    bind('keydown-ESC', 'pause');
  }

  on(action, callback) {
    this.actionHandlers[action] ||= [];
    this.actionHandlers[action].push(callback);
  }

  emit(action, payload) {
    (this.actionHandlers[action] || []).forEach((callback) => callback(payload));
  }

  getAxis() {
    let x = 0;
    let y = 0;
    if (this.keys.A.isDown || this.keys.LEFT.isDown) x -= 1;
    if (this.keys.D.isDown || this.keys.RIGHT.isDown) x += 1;
    if (this.keys.W.isDown || this.keys.UP.isDown) y -= 1;
    if (this.keys.S.isDown || this.keys.DOWN.isDown) y += 1;
    return { x, y };
  }

  isRunning() {
    return this.keys.SHIFT.isDown;
  }

  destroy() {
    this.boundEvents.forEach(([event, callback]) => this.scene.input.keyboard.off(event, callback));
    this.boundEvents = [];
    this.actionHandlers = {};
  }
}
