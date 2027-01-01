import Phaser from 'phaser';
import '../styles.css';
import { loadState } from './data/gameState.js';
import { AudioManager } from './managers/AudioManager.js';
import { BootScene } from './scenes/BootScene.js';
import { MenuScene } from './scenes/MenuScene.js';
import { GameScene } from './scenes/GameScene.js';
import { PuzzleScene } from './scenes/PuzzleScene.js';
import { EndingScene } from './scenes/EndingScene.js';

const state = loadState();
const audio = new AudioManager(state);
const config = { type: Phaser.AUTO, parent: 'game', width: 960, height: 540, backgroundColor: '#0d131b', pixelArt: true, roundPixels: true, scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH, width: 960, height: 540 }, scene: [BootScene, MenuScene, GameScene, PuzzleScene, EndingScene] };
const game = new Phaser.Game(config);
game.registry.set('state', state); game.registry.set('audio', audio);
window.addEventListener('pointerdown', () => audio.unlock(), { once: true });
window.addEventListener('contextmenu', (e) => { if (e.target?.tagName === 'CANVAS') e.preventDefault(); });
window.mpn = { game, state, audio };
