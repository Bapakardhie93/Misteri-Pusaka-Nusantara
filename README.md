# Misteri Pusaka Nusantara

Prototype web playable 2D top-down pixel art berbasis Phaser.js. Prototype ini mengikuti core loop GDD: **Explore → Observe → Collect → Analyze → Solve → Unlock → Discover**.

Audit teknis dan hasil smoke test tersedia di [AUDIT.md](./AUDIT.md).

## Keterangan Kelompok 3

| Nama | NIM | Peran |
|---|---|---|
| Widya Amelia | 202410370110053 | Ketua Kelompok |
| Satriya Dwi Mahardhika | 202410370110248 | Analyst |
| Julianda Wardojo | 202410370110416 | Analyst |
| Rhiwhuga Dwi. S | 202410370110161 | User Experience |
| Abdul Halim | 202410370110016 | User Experience |
| M. Shobahush Sururi. S | 202410370110412 | Designer |

Tanggal pembaruan GDD: 28 Oktober 2026.

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka alamat Vite yang tampil di terminal. Build produksi:

```bash
npm run build
npm run preview
```

`vite.config.js` memakai `base: './'`, sehingga folder `dist/` dapat dipublikasikan ke GitHub Pages melalui workflow static hosting.

## Kontrol

- Desktop: `WASD` / Arrow Keys bergerak, `E` / `Space` interaksi, `K` serang dengan keris, `I` / `Tab` inventory, `H` hint, `M` peta, `Esc` pause, `Shift` run.
- Mobile: tombol arah virtual, `AKSI`, `PETUNJUK`, `TAS`, dan `JEDA` pada canvas. Layout HUD menggunakan panel terpisah agar teks tidak menimpa tombol.
- `M`: buka peta perjalanan Nusantara yang menampilkan jalur lima bab.
- Puzzle: klik/tap simbol, tile, artefak, atau slot. Semua puzzle memiliki Reset.

## Isi prototype

Alur utama yang dapat dimainkan:

1. Prolog Rumah Arka — tiga petunjuk dan kombinasi tiga simbol.
2. Jejak Batu Jawa — tiga fragmen dan sliding relief.
3. Simbol Penjaga Bali — empat simbol dan sequence puzzle.
4. Jejak Bata Merah Sumatera — tiga artefak dan placement puzzle.
5. Ruang Ingatan — tiga altar dan pesan terakhir.

Progres, inventory, status puzzle, token hint, pusaka, dan preferensi audio disimpan di Local Storage. Lobby memakai musik `public/audio/lobby-pusanusa.wav`, Alur 1 memakai `public/audio/alur1-pusanusa.wav`, Alur 2 memakai `public/audio/alur2-pusanusa.wav`, Alur 3 memakai `public/audio/alur3-pusanusa.wav`, Alur 4 memakai `public/audio/alur4-pusanusa.wav`, dan Alur 5 memakai `public/audio/alur5-pusanusa.wav`; semuanya di-loop melalui Web Audio tanpa jeda. Musik gameplay level lain, efek UI, langkah, pintu, puzzle, pusaka, serta ambience tetap menggunakan sintesis Web Audio API.

## Struktur

```text
src/
├── data/gameState.js, levels.js, puzzleDefinitions.js
├── entities/Player.js
├── managers/AudioManager.js
├── managers/SaveManager.js
├── scenes/BootScene.js
├── scenes/MenuScene.js
├── scenes/GameScene.js
├── scenes/PuzzleScene.js
├── scenes/EndingScene.js
├── systems/InputSystem.js, InteractionSystem.js, ObjectiveSystem.js
├── ui/InventoryPanel.js, MapPanel.js, PausePanel.js
├── utils/draw.js
└── main.js
```

Visual dibuat prosedural melalui Phaser Graphics: Arka dengan keris, ular, penjaga bayangan, batu, dinding, relief, tanaman, gerbang, peti, altar, pusaka, peta rute, dan UI pixel-style. Rintangan dapat dihindari atau dikalahkan dengan keris, sementara puzzle tetap menjadi inti progres. Asset media tambahan adalah musik lobby, Alur 1, Alur 2, Alur 3, Alur 4, dan Alur 5 WAV yang diberikan pengguna.

## Lisensi aset

Kode dan aset prosedural dalam prototype ini dibuat untuk proyek Misteri Pusaka Nusantara. Phaser.js digunakan sebagai dependency open-source. GDD sumber tetap disertakan di root dan tidak diubah.

## Deployment GitHub Pages

Jalankan `npm run build`, lalu deploy isi `dist/` sebagai static site. Karena tidak ada backend, database, API key, atau request server khusus, build dapat berjalan pada hosting static.
