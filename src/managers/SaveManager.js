import { addUnique, loadState, resetState, saveState } from '../data/gameState.js';

export class SaveManager {
  constructor(state) {
    this.state = state;
  }

  save() {
    saveState(this.state);
    return this.state;
  }

  checkpoint(level, label = 'active') {
    this.state.level = level;
    this.state.checkpoint = `${level}-${label}`;
    return this.save();
  }

  reset() {
    this.state = resetState();
    return this.state;
  }

  hasItem(item) {
    return this.state.inventory.includes(item);
  }

  addItem(item) {
    this.state.inventory = addUnique(this.state.inventory, item);
    return this.save();
  }

  addScore(points) {
    this.state.score = (this.state.score || 0) + points;
    return this.state.score;
  }

  addCoins(amount) {
    this.state.coins = (this.state.coins || 0) + amount;
    this.addScore(amount * 5);
    return this.state.coins;
  }

  spendCoins(amount) {
    if ((this.state.coins || 0) < amount) return false;
    this.state.coins -= amount;
    this.save();
    return true;
  }

  addClue(clue, noteText = '') {
    if (!this.state.clues.includes(clue)) {
      this.state.clues.push(clue);
      if (noteText) {
        this.state.clueNotes ||= [];
        this.state.clueNotes.push({ id: clue, text: noteText });
      }
      this.state.tokens += 1;
      this.addScore(100);
      this.save();
      return true;
    }
    return false;
  }

  addNote(id, noteText) {
    this.state.clueNotes ||= [];
    if (!this.state.clueNotes.some((entry) => entry.id === id)) {
      this.state.clueNotes.push({ id, text: noteText });
      this.save();
    }
  }

  addCollectible(id) {
    if (!this.state.collectibles.includes(id)) {
      this.state.collectibles.push(id);
      this.state.tokens += 1;
      this.addScore(250);
      this.save();
      return true;
    }
    return false;
  }

  consumeToken(amount = 1) {
    if (this.state.tokens < amount) return false;
    this.state.tokens -= amount;
    this.save();
    return true;
  }

  markSolved(level) {
    this.state.solved[level] = true;
    this.state.doors[level] = true;
    this.state.puzzlesSolved = (this.state.puzzlesSolved || 0) + 1;
    this.addScore(300);
    return this.save();
  }

  getSnapshot() {
    return JSON.parse(JSON.stringify(this.state));
  }
}

export function createSaveManager(state) {
  return new SaveManager(state || loadState());
}
