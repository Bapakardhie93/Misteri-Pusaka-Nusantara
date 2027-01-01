import { CHAPTER_BOOKS, CHAPTER_EXAMS, CULTURE_QUIZ } from '../data/cultureData.js';
import { PAL, drawBatikDivider, drawBhinnekaRibbon, ornamentFrame, panel, text } from '../utils/draw.js';

function shuffleOptions(q) {
  const paired = q.options.map((label, i) => ({ label, isCorrect: i === q.answer }));
  for (let i = paired.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [paired[i], paired[j]] = [paired[j], paired[i]];
  }
  return {
    ...q,
    options: paired.map((p) => p.label),
    answer: paired.findIndex((p) => p.isCorrect),
  };
}

/**
 * Panel interaktif Kuis Budaya Nusantara:
 * - Mode bebas ('practice'): 1 soal acak dari NPC Kuis untuk bonus koin & token.
 * - Mode Ujian Misi ('exam'): 6 soal analitis & mendetail dari Buku Bacaan bab aktif!
 *   Minimal benar 4 dari 6 (>= 4/6) untuk lulus & membuka Pusaka.
 *   Opsi jawaban diacak setiap percobaan & disertai Pembahasan Mendalam + tombol LANJUT.
 */
export class QuizPanel {
  constructor(scene) {
    this.scene = scene;
    this.nodes = [];
    this.isOpen = false;
  }

  pickQuestion(state) {
    const answered = state.answeredQuizzes || [];
    const remaining = CULTURE_QUIZ.filter((q) => !answered.includes(q.id));
    if (remaining.length > 0) return remaining[Math.floor(Math.random() * remaining.length)];
    return CULTURE_QUIZ[Math.floor(Math.random() * CULTURE_QUIZ.length)];
  }

  /** Start the mandatory 6-question chapter mission exam! */
  showExam(level, state, saveManager, onPass, onClose) {
    const raw = CHAPTER_EXAMS[level] || CHAPTER_EXAMS.training;
    const questions = raw.map(shuffleOptions);
    this.renderExamStep(level, questions, 0, [], state, saveManager, onPass, onClose);
  }

  renderExamStep(level, questions, idx, results, state, saveManager, onPass, onClose) {
    this.destroy();
    this.isOpen = true;
    const add = (node) => { this.nodes.push(node); return node; };
    const book = CHAPTER_BOOKS[level] || CHAPTER_BOOKS.training;
    const q = questions[idx];
    const total = questions.length;
    const passNeed = Math.ceil(total * 0.65); // 4 out of 6
    const correctCount = results.filter(Boolean).length;
    let answered = false;
    const hasReadBook = Boolean(state.booksRead?.[level]);

    add(this.scene.add.rectangle(480, 270, 960, 540, 0x04070c, 0.88).setDepth(65).setInteractive());
    add(panel(this.scene, 88, 34, 784, 472, 0x0b1620, 0.99, PAL.goldBright, 12).setDepth(66));
    add(this.scene.add.tileSprite(480, 270, 772, 460, 'pattern-parang').setDepth(67).setAlpha(0.28));

    const frame = add(this.scene.add.graphics().setDepth(67));
    ornamentFrame(frame, 100, 46, 760, 448, PAL.goldBright);
    drawBhinnekaRibbon(frame, 296, 40, 368, 6);
    drawBatikDivider(frame, 146, 814, 118, PAL.gold);

    add(text(this.scene, `UJIAN BUDAYA MENDALAM  •  ${book.region}`, 480, 68, 18, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(68));
    add(text(this.scene, `SOAL ${idx + 1}/${total}   •   BENAR: ${correctCount}   •   SYARAT LULUS: ${passNeed}/${total}`, 480, 94, 9.5, '#a8e2c4', { origin: 0.5, fontStyle: 'bold' }).setDepth(68));

    // 6 color-coded progress dots
    for (let i = 0; i < total; i += 1) {
      const dx = 480 - ((total - 1) * 28) / 2 + i * 28;
      const col = i < results.length ? (results[i] ? PAL.ok : PAL.danger) : i === idx ? PAL.goldBright : 0x384b52;
      add(this.scene.add.circle(dx, 132, 6, col).setStrokeStyle(1.5, 0xffffff, 0.65).setDepth(68));
    }

    add(text(this.scene, q.question, 480, 174, 13.5, '#f7f2e4', {
      origin: 0.5, align: 'center', fontStyle: 'bold', wordWrap: { width: 690 }, lineSpacing: 5,
    }).setDepth(68));

    const feedbackBox = add(this.scene.add.graphics().setDepth(68).setVisible(false));
    const feedback = add(text(this.scene, '', 480, 396, 9.5, '#ffe296', {
      origin: 0.5, align: 'center', wordWrap: { width: 680 }, lineSpacing: 4,
    }).setDepth(69));

    const nextBtn = add(this.scene.add.rectangle(480, 456, 200, 34, 0x1f5c42, 0.98)
      .setStrokeStyle(2, PAL.goldBright).setDepth(68).setInteractive({ useHandCursor: true }).setVisible(false));
    const nextLbl = add(text(this.scene, idx + 1 < total ? 'SOAL BERIKUTNYA  →' : 'LIHAT HASIL UJIAN  →', 480, 456, 10, '#f7f2e4', { origin: 0.5, fontStyle: 'bold' }).setDepth(69).setVisible(false));

    const letters = ['A', 'B', 'C', 'D'];
    const optionBtns = [];

    q.options.forEach((opt, optIdx) => {
      const col = optIdx % 2;
      const row = Math.floor(optIdx / 2);
      const bx = 304 + col * 352;
      const by = 248 + row * 72;

      const bg = add(this.scene.add.rectangle(bx, by, 336, 58, 0x162936, 0.96)
        .setStrokeStyle(2, PAL.gold, 0.85).setDepth(68).setInteractive({ useHandCursor: true }));
      const badge = add(text(this.scene, letters[optIdx], bx - 146, by, 12, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(69));
      const lbl = add(text(this.scene, opt, bx + 12, by, 10.5, '#f7f2e4', {
        origin: 0.5, align: 'left', wordWrap: { width: 274 }, lineSpacing: 3,
      }).setDepth(69));
      optionBtns.push({ bg, badge, lbl });

      bg.on('pointerover', () => { if (!answered) { this.scene.audio.sfx('hover'); bg.setFillStyle(0x254454); } });
      bg.on('pointerout', () => { if (!answered) bg.setFillStyle(0x162936); });
      bg.on('pointerdown', () => {
        if (answered) return;
        answered = true;
        const ok = optIdx === q.answer;
        const nextResults = [...results, ok];

        feedbackBox.clear();
        feedbackBox.fillStyle(ok ? 0x14382c : 0x3b1b1a, 0.92);
        feedbackBox.fillRoundedRect(130, 368, 700, 56, 8);
        feedbackBox.lineStyle(1.5, ok ? PAL.ok : PAL.danger, 0.85);
        feedbackBox.strokeRoundedRect(130, 368, 700, 56, 8);
        feedbackBox.setVisible(true);

        if (ok) {
          bg.setFillStyle(0x1f4f3b).setStrokeStyle(2.5, PAL.ok);
          this.scene.audio.sfx('correct');
          feedback.setText(`✦ TEPAT!  Pembahasan: ${q.fact}`).setColor('#b4f0b8');
        } else {
          bg.setFillStyle(0x5c2420).setStrokeStyle(2.5, PAL.danger);
          optionBtns[q.answer].bg.setFillStyle(0x1f4f3b).setStrokeStyle(2.5, PAL.ok);
          this.scene.audio.sfx('wrong');
          feedback.setText(`✕ Jawaban tepat: ${letters[q.answer]}. ${q.fact}`).setColor('#ffd2c2');
        }

        nextBtn.setVisible(true);
        nextLbl.setVisible(true);
        nextBtn.on('pointerdown', () => {
          this.scene.audio.sfx('click');
          if (idx + 1 < total) {
            this.renderExamStep(level, questions, idx + 1, nextResults, state, saveManager, onPass, onClose);
          } else {
            this.renderExamResult(level, nextResults.filter(Boolean).length, total, passNeed, state, saveManager, onPass, onClose);
          }
        });
      });
    });

    // Kisi-kisi helper button
    const kisiBtn = add(this.scene.add.rectangle(238, 456, 206, 34, hasReadBook ? 0x6b3222 : 0x22323c, 0.98)
      .setStrokeStyle(2, hasReadBook ? PAL.goldBright : 0x5c7270).setDepth(68).setInteractive({ useHandCursor: true }));
    add(text(this.scene, hasReadBook ? '📖 INTIP BUKU KISI-KISI' : '📖 BUKA BUKU BACAAN', 238, 456, 9.5, '#fff4dc', { origin: 0.5, fontStyle: 'bold' }).setDepth(69));
    kisiBtn.on('pointerdown', () => {
      if (this.scene.bookOverlay) {
        this.scene.bookOverlay.show(level, state, saveManager, () => {});
      }
    });

    const closeBg = add(this.scene.add.rectangle(724, 456, 178, 34, 0x1b303a, 0.98)
      .setStrokeStyle(2, PAL.blue).setDepth(68).setInteractive({ useHandCursor: true }));
    add(text(this.scene, 'KEMBALI  [ ESC ]', 724, 456, 9.5, '#f7f2e4', { origin: 0.5, fontStyle: 'bold' }).setDepth(69));
    closeBg.on('pointerdown', () => {
      this.scene.audio.sfx('click');
      this.destroy();
      onClose?.();
    });
  }

  renderExamResult(level, score, total, passNeed, state, saveManager, onPass, onClose) {
    this.destroy();
    this.isOpen = true;
    const passed = score >= passNeed;
    const perfect = score === total;
    const grade = score === total
      ? 'SARJANA NUSANTARA (SEMPURNA!)'
      : score === total - 1
        ? 'PENJELAJAH ULUNG'
        : passed
          ? 'LULUS UJIAN'
          : 'PERLU BELAJAR LAGI';
    const add = (node) => { this.nodes.push(node); return node; };

    add(this.scene.add.rectangle(480, 270, 960, 540, 0x04070c, 0.88).setDepth(65).setInteractive());
    add(panel(this.scene, 158, 106, 644, 328, 0x0c1922, 0.99, passed ? PAL.ok : PAL.danger, 12).setDepth(66));
    const frame = add(this.scene.add.graphics().setDepth(67));
    ornamentFrame(frame, 170, 118, 620, 304, passed ? PAL.goldBright : PAL.danger);

    if (passed) {
      this.scene.audio.sfx('relic');
      state.examsPassed ||= {};
      state.examsPassed[level] = true;
      const rewardScore = perfect ? 500 : score === total - 1 ? 350 : 220;
      const rewardCoins = perfect ? 50 : score === total - 1 ? 35 : 20;
      saveManager.addScore(rewardScore);
      saveManager.addCoins(rewardCoins);
      if (perfect) state.tokens += 2;
      else if (score === total - 1) state.tokens += 1;
      saveManager.save();
    } else {
      this.scene.audio.sfx('wrong');
    }

    add(text(this.scene, passed ? `★ ${grade}` : 'BELUM LULUS — COBA LAGI', 480, 162, 20, passed ? '#ffe296' : '#f2a48a', { origin: 0.5, fontStyle: 'bold' }).setDepth(68));
    add(text(
      this.scene,
      passed
        ? `Skor Akhir: ${score} / ${total} Benar\n\nHadiah: +${perfect ? 50 : score === total - 1 ? 35 : 20} Koin  •  +${perfect ? 500 : score === total - 1 ? 350 : 220} Poin${perfect ? '  •  +2 Token Hint!' : score === total - 1 ? '  •  +1 Token Hint' : ''}\n\nWawasanmu tentang Nusantara terbukti mantap.\nSegel Pusaka kini terbuka!`
        : `Skor Akhir: ${score} / ${total} Benar  (syarat lulus minimal ${passNeed}/${total})\n\nBuka kembali Buku Bacaan [G] (4 halaman) untuk mempelajari\nfakta & kisi-kisi analitis, lalu ulangi ujian!`,
      480, 258, 12, '#e6ede6', { origin: 0.5, align: 'center', lineSpacing: 6 },
    ).setDepth(68));

    const btn = add(this.scene.add.rectangle(480, 372, 260, 40, passed ? 0x1f5c42 : 0x7b3a2c)
      .setStrokeStyle(2, PAL.goldBright).setDepth(68).setInteractive({ useHandCursor: true }));
    add(text(this.scene, passed ? 'LANJUTKAN MISI' : 'ULANGI UJIAN (ACAK BARU)', 480, 372, 11, '#f7f2e4', { origin: 0.5, fontStyle: 'bold' }).setDepth(69));
    btn.on('pointerdown', () => {
      this.scene.audio.sfx('click');
      this.destroy();
      if (passed) onPass?.();
      else this.showExam(level, state, saveManager, onPass, onClose);
    });
  }

  /** Free practice quiz mode triggered by NPCs */
  show(state, saveManager, onUpdate, closeCallback) {
    this.destroy();
    this.isOpen = true;
    const add = (node) => { this.nodes.push(node); return node; };
    const q = shuffleOptions(this.pickQuestion(state));
    let answered = false;

    add(this.scene.add.rectangle(480, 270, 960, 540, 0x04070c, 0.84).setDepth(65).setInteractive());
    add(panel(this.scene, 118, 54, 724, 432, 0x0b1620, 0.99, PAL.goldBright, 12).setDepth(66));
    add(this.scene.add.tileSprite(480, 270, 712, 420, 'pattern-batik').setDepth(67).setAlpha(0.45));

    const frame = add(this.scene.add.graphics().setDepth(67));
    ornamentFrame(frame, 130, 66, 700, 408, PAL.goldBright);
    drawBhinnekaRibbon(frame, 310, 60, 340, 5);
    drawBatikDivider(frame, 174, 786, 134, PAL.gold);

    add(text(this.scene, `KUIS BUDAYA  •  ${q.region}`, 480, 92, 19, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(68));
    add(text(this.scene, 'Jawab benar untuk hadiah +25 Koin, +1 Token Hint & +200 Poin!', 480, 118, 10, '#a8c8be', { origin: 0.5 }).setDepth(68));

    add(text(this.scene, q.question, 480, 174, 14, '#f7f2e4', {
      origin: 0.5, align: 'center', fontStyle: 'bold', wordWrap: { width: 620 }, lineSpacing: 5,
    }).setDepth(68));

    const feedback = add(text(this.scene, '', 480, 386, 10.5, '#ffe296', {
      origin: 0.5, align: 'center', wordWrap: { width: 620 }, lineSpacing: 4,
    }).setDepth(69));

    const letters = ['A', 'B', 'C', 'D'];
    const optionBtns = [];

    q.options.forEach((opt, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = 326 + col * 308;
      const by = 248 + row * 68;

      const bg = add(this.scene.add.rectangle(bx, by, 286, 54, 0x162936, 0.96)
        .setStrokeStyle(2, PAL.gold, 0.85).setDepth(68).setInteractive({ useHandCursor: true }));
      const badge = add(text(this.scene, letters[idx], bx - 118, by, 13, '#ffe296', { origin: 0.5, fontStyle: 'bold' }).setDepth(69));
      const lbl = add(text(this.scene, opt, bx + 12, by, 11.5, '#f7f2e4', { origin: 0.5, wordWrap: { width: 214 } }).setDepth(69));
      optionBtns.push({ bg, badge, lbl });

      bg.on('pointerover', () => { if (!answered) { this.scene.audio.sfx('hover'); bg.setFillStyle(0x254454); } });
      bg.on('pointerout', () => { if (!answered) bg.setFillStyle(0x162936); });
      bg.on('pointerdown', () => {
        if (answered) return;
        answered = true;
        const correct = idx === q.answer;
        if (correct) {
          bg.setFillStyle(0x1f4f3b).setStrokeStyle(2.5, PAL.ok);
          this.scene.audio.sfx('correct');
          state.answeredQuizzes ||= [];
          const firstTime = !state.answeredQuizzes.includes(q.id);
          if (firstTime) {
            state.answeredQuizzes.push(q.id);
            saveManager.addCoins(25);
            state.tokens += 1;
            saveManager.addScore(200);
          } else {
            saveManager.addCoins(10);
            saveManager.addScore(80);
          }
          saveManager.save();
          onUpdate?.();
          feedback.setText(`✦ BENAR! ${q.fact}\n${firstTime ? '(+25 Koin, +1 Token, +200 Poin)' : '(+10 Koin, +80 Poin)'}`).setColor('#b4f0b8');
        } else {
          bg.setFillStyle(0x5c2420).setStrokeStyle(2.5, PAL.danger);
          optionBtns[q.answer].bg.setFillStyle(0x1f4f3b).setStrokeStyle(2.5, PAL.ok);
          this.scene.audio.sfx('wrong');
          feedback.setText(`Belum tepat. Jawaban benar: ${q.options[q.answer]}.\n${q.fact}`).setColor('#f2a48a');
        }
      });
    });

    const nextBtn = add(this.scene.add.rectangle(376, 444, 186, 34, 0x7b4738, 0.98)
      .setStrokeStyle(2, PAL.goldBright).setDepth(68).setInteractive({ useHandCursor: true }));
    add(text(this.scene, 'SOAL BERIKUTNYA', 376, 444, 10, '#f7f2e4', { origin: 0.5, fontStyle: 'bold' }).setDepth(69));
    nextBtn.on('pointerover', () => nextBtn.setFillStyle(0xa05b46));
    nextBtn.on('pointerout', () => nextBtn.setFillStyle(0x7b4738));
    nextBtn.on('pointerdown', () => {
      this.scene.audio.sfx('click');
      this.show(state, saveManager, onUpdate, closeCallback);
    });

    const closeBg = add(this.scene.add.rectangle(586, 444, 186, 34, 0x1b303a, 0.98)
      .setStrokeStyle(2, PAL.blue).setDepth(68).setInteractive({ useHandCursor: true }));
    add(text(this.scene, 'TUTUP  [ ESC ]', 586, 444, 10, '#f7f2e4', { origin: 0.5, fontStyle: 'bold' }).setDepth(69));
    closeBg.on('pointerover', () => closeBg.setFillStyle(0x2f4f5e));
    closeBg.on('pointerout', () => closeBg.setFillStyle(0x1b303a));
    closeBg.on('pointerdown', () => {
      this.scene.audio.sfx('click');
      this.destroy();
      closeCallback?.();
    });
  }

  destroy() {
    this.nodes.forEach((n) => n?.destroy?.());
    this.nodes = [];
    this.isOpen = false;
  }
}
