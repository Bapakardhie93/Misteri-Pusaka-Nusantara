export class ObjectiveSystem {
  constructor(state, definition) {
    this.state = state;
    this.definition = definition;
  }

  count() {
    const level = this.definition.id;
    if (level === 'training') return this.state.clues.length;
    if (level === 'jawa') return this.state.inventory.filter((item) => item.startsWith('frag')).length;
    if (level === 'bali') return this.state.inventory.filter((item) => item.startsWith('symbol')).length;
    if (level === 'sumatra') return this.state.inventory.filter((item) => item.startsWith('artifact')).length;
    if (level === 'final') return this.state.inventory.filter((item) => item.startsWith('altar')).length;
    return 0;
  }

  shortText() {
    if (this.state.solved[this.definition.id]) return this.definition.relicObjective;
    if (this.isComplete()) return this.definition.puzzleObjective;
    return this.definition.objective;
  }

  text() {
    return `${this.shortText()} (${this.count()}/${this.definition.total})`;
  }

  progress() {
    return Array.from({ length: this.definition.total }, (_, index) => index < this.count());
  }

  isComplete() {
    return this.count() >= this.definition.total;
  }
}
