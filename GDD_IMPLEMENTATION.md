# Pemetaan Implementasi GDD

Dokumen ini membedakan rancangan GDD dari bukti implementasi prototype yang tersedia di repository.

| Area GDD | Status | Implementasi / bukti |
|---|---|---|
| Phaser + Vite + JavaScript | Implemented | `package.json`, `vite.config.js`, `src/main.js` |
| Pixel art top-down dan palet Nusantara | Implemented | `src/utils/draw.js`, `src/scenes/GameScene.js`, `src/scenes/MenuScene.js`; procedural tiles, masonry, relief, candi, gerbang, karpet, pohon, kolam, reruntuhan, altar |
| Layout map mengikuti blueprint GDD | Implemented | `GameScene.drawTraining()`, `drawJawa()`, `drawBali()`, `drawSumatra()`, dan `drawFinal()` memetakan ruang utama, side-room, courtyard, puzzle room, pusaka room, garden, ruin, central chamber, dan altar |
| Arka, gerak empat arah, run | Implemented | `src/entities/Player.js`, `src/systems/InputSystem.js`, `src/utils/draw.js` |
| Collision dan batas area | Partially Implemented | `Player.move()` menerapkan batas ruang dan daftar obstacle; collision dekorasi granular masih fase berikutnya |
| Prolog rumah Arka | Implemented | `GameScene.drawTraining()`, objek petunjuk, kotak, peta |
| Puzzle kombinasi tiga simbol | Implemented | `PuzzleScene.combination()` |
| Jejak Batu Jawa dan tiga fragmen | Implemented | `GameScene.drawJawa()`, `GameScene.createObjects()` |
| Sliding relief puzzle | Implemented | `PuzzleScene.sliding()` dengan validasi adjacency, Reset, dan solusi |
| Simbol Penjaga Bali | Implemented | `GameScene.drawBali()`, `PuzzleScene.sequence()` |
| Jejak Bata Merah Sumatera | Implemented | `GameScene.drawSumatra()`, `PuzzleScene.placement()` |
| Ruang Ingatan dan ending | Implemented | `GameScene.drawFinal()`, `PuzzleScene.finalPuzzle()`, `EndingScene.js` |
| Inventory dan item progres | Implemented | `src/ui/InventoryPanel.js`, `SaveManager.js`, `gameState.js` |
| Hint 1 gratis, Hint 2 token, Hint 3 | Implemented | `PuzzleScene.showHint()` membedakan harga 0/1/2 token; `GameScene.hint()` memberi hint konteks level |
| Objective panel dan feedback | Implemented | `src/systems/ObjectiveSystem.js`, `GameScene.refreshObjective()`, dialog, level complete |
| Dialogue / cutscene teks | Implemented | `GameScene.dialog()`, BootScene prolog |
| Gameplay animation dan ambience visual | Implemented | `GameScene.update()`, `createAmbientFx()`, `drawPlayer()`; idle/walk/run/interact/pick-up, glow objek, firefly, obor, ripple kolam, daun, aura altar |
| Local Storage auto-save / Continue | Implemented | `src/data/gameState.js`, `GameScene.autoSave()`, `MenuScene.continueGame()` |
| Reset puzzle tanpa reset progres | Implemented | `PuzzleScene.bottom()` hanya me-restart puzzle aktif |
| Audio manager terpusat | Implemented | `src/managers/AudioManager.js` |
| BGM, SFX, ambience sintetis | Implemented | Web Audio API oscillator; tema per wilayah dan audio feedback |
| Pengaturan volume dan mute | Implemented | `MenuScene.settings()`, state `settings` |
| Pause, Settings, Credits | Implemented | `GameScene.pause()`, `MenuScene` |
| Map screen terpisah | Implemented | `src/ui/MapPanel.js`, dibuka dengan `M` dan berisi room route, jalur kritis, checkpoint, pusaka, token |
| Virtual joystick analog | Partially Implemented | Kontrol touch empat arah dan tombol aksi tersedia; analog drag joystick belum dibuat |
| Tiled JSON tilemap | Partially Implemented | Dunia memakai grid internal/procedural yang kompatibel secara konsep; file Tiled JSON belum dipakai |
| NPC friendly / collectibles opsional | Planned | Struktur item dan area siap diperluas, tetapi NPC/collectible opsional belum menjadi critical feature |

## Hasil pengujian

- `npm run build` — berhasil, Vite menghasilkan `dist/` tanpa error build.
- Browser smoke test — berhasil membuka splash/menu, memulai New Game, menampilkan dialog prolog, menggerakkan Arka dengan keyboard, menampilkan prompt interaksi, membuka panel Map, Inventory, dan Pause, serta menjalankan audio feedback tanpa error runtime.
- Puzzle UI — seluruh tipe puzzle memiliki layar terpisah, validasi solusi, feedback benar/salah, reset puzzle, hint bertingkat, dan tombol kembali.
- Audio — jalur `AudioManager.unlock()` dipanggil pada interaksi pertama; SFX dan theme scheduler menggunakan Web Audio API.
- Belum ada automated end-to-end runner di repository; pengujian puzzle lengkap dan inspeksi tiap browser target masih perlu ditambah pada fase produksi berikutnya.
