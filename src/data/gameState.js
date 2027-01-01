const STORAGE_KEY = 'mpn-progress-v3';

const freshState = () => ({
  level: 'training',
  checkpoint: 'training-start',
  inventory: ['catatan-kakek'],
  clues: [],
  clueNotes: [],
  tokens: 3,
  coins: 0,
  score: 0,
  bestCombo: 1,
  jarsSmashed: 0,
  collectibles: [],
  defeated: 0,
  hintsUsed: 0,
  puzzlesSolved: 0,
  // RPG Upgrade stats (spent in Warung Pusaka with Koin!)
  maxHealth: 4,
  attackPower: 1,
  dashLevel: 1,
  magnetLevel: 1,
  bossDefeated: { jawa: false, bali: false, sumatra: false, final: false },
  wingSolved: { jawa: false, bali: false, sumatra: false },
  arenaCleared: { jawa: false, bali: false, sumatra: false },
  booksRead: { training: false, jawa: false, bali: false, sumatra: false, final: false },
  examsPassed: { training: false, jawa: false, bali: false, sumatra: false, final: false },
  answeredQuizzes: [],
  solved: { training: false, jawa: false, bali: false, sumatra: false, final: false },
  doors: { training: false, jawa: false, bali: false, sumatra: false },
  settings: { master: 0.85, music: 0.58, sfx: 0.88, ambience: 0.48, muted: false },
  firstRun: true,
});

export const loadState = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!saved) return freshState();
    const base = freshState();
    return {
      ...base,
      ...saved,
      inventory: Array.isArray(saved.inventory) ? saved.inventory : base.inventory,
      clues: Array.isArray(saved.clues) ? saved.clues : base.clues,
      clueNotes: Array.isArray(saved.clueNotes) ? saved.clueNotes : base.clueNotes,
      collectibles: Array.isArray(saved.collectibles) ? saved.collectibles : base.collectibles,
      answeredQuizzes: Array.isArray(saved.answeredQuizzes) ? saved.answeredQuizzes : base.answeredQuizzes,
      bossDefeated: { ...base.bossDefeated, ...(saved.bossDefeated || {}) },
      wingSolved: { ...base.wingSolved, ...(saved.wingSolved || {}) },
      arenaCleared: { ...base.arenaCleared, ...(saved.arenaCleared || {}) },
      booksRead: { ...base.booksRead, ...(saved.booksRead || {}) },
      examsPassed: { ...base.examsPassed, ...(saved.examsPassed || {}) },
      solved: { ...base.solved, ...(saved.solved || {}) },
      doors: { ...base.doors, ...(saved.doors || {}) },
      settings: { ...base.settings, ...(saved.settings || {}) },
    };
  } catch {
    return freshState();
  }
};

export const saveState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota or privacy restrictions.
  }
};

export const resetState = () => {
  const next = freshState();
  saveState(next);
  return next;
};

export const addUnique = (arr, value) => (arr.includes(value) ? arr : [...arr, value]);
export { STORAGE_KEY };
