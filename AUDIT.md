# Audit Project — Misteri Pusaka Nusantara

Tanggal audit: 1 Januari 2027 15:27 WIB  
Commit yang diaudit: `c4bbec0`

## Ringkasan

Project berada dalam kondisi runnable dan branch lokal sudah sinkron dengan `origin/main`. Game adalah web game 2D top-down pixel-art berbasis Phaser.js dengan lima bab utama, pertarungan keris, musuh ular/penjaga, puzzle budaya, buku bacaan, kuis, ensiklopedia, sayap rahasia, arena gelombang, boss, inventory, shop, map, audio sintetis, dan penyimpanan progres di Local Storage.

## Metode audit

- Inspeksi struktur folder, dependency, scene, sistem input, data level, dan penyimpanan progres.
- `git fetch` dan pengecekan sinkronisasi branch.
- `npm run build` untuk verifikasi bundling production.
- Smoke test browser pada Boot, Menu, gameplay Rumah Joglo, dialog pembuka, Buku Budaya, dan Ensiklopedia Budaya.
- Pemeriksaan console browser selama smoke test.
- Pemeriksaan server lokal dengan HTTP `200 OK`.

## Hasil pengujian

| Pemeriksaan | Status | Keterangan |
|---|---|---|
| Git status | PASS | Lokal bersih dan sinkron dengan `origin/main`. |
| Server Vite | PASS | `http://127.0.0.1:5173/` merespons `200 OK`. |
| Production build | PASS | `npm run build` selesai tanpa error. |
| Boot dan menu | PASS | Splash screen dan menu utama tampil. |
| Masuk gameplay | PASS | Rumah Joglo, karakter, HUD, objek, dan dialog tampil. |
| Buku Budaya | PASS | Panel bacaan terbuka dan menampilkan halaman budaya. |
| Ensiklopedia | PASS | Panel 8 wilayah Nusantara terbuka dan dapat menampilkan entri Jawa. |
| Console runtime | PASS | Tidak ada error/warning runtime pada smoke test. |
| Automated tests | NOT AVAILABLE | Belum ada script test otomatis di `package.json`. |

Build menghasilkan peringatan non-blocking karena bundle JavaScript production berukuran sekitar 1.43 MB setelah minifikasi. Ini tidak menggagalkan game, tetapi code splitting dapat dipertimbangkan untuk optimasi load awal.

## Inventaris fitur

### Alur permainan

1. Prolog Rumah Joglo: cari tiga petunjuk, buka kotak, baca peta.
2. Jejak Batu Jawa: kumpulkan fragmen, susun relief, lawan Buto Batu, ambil Pusaka I.
3. Simbol Penjaga Bali: amati empat prasasti, susun simbol, lawan Barong Bayangan, ambil Pusaka II.
4. Jejak Bata Merah Sumatera: kumpulkan artefak, cocokkan pedestal, lawan Panglima Bata, ambil Pusaka III.
5. Ruang Ingatan: aktifkan tiga altar dan selesaikan segel pesan terakhir.

### Sistem aksi

- Gerak 8 arah dengan WASD/panah.
- Dash dengan Shift, termasuk invulnerability singkat dan efek bayangan.
- Combo tebas keris dengan K/J/klik.
- Gelombang keris dengan Q/L/U/klik kanan.
- Skill Pusaka dengan R setelah syarat pusaka terpenuhi.
- Musuh ular, guardian, spirit, dan empat tipe boss.
- Perangkap duri, kendi biasa, kendi ledak, peti harta, buff Bara/Kilat/Tirta, drop koin, dan drop hati.

### Sistem budaya dan pembelajaran

- Buku bacaan/kisi-kisi untuk setiap bab.
- Ujian budaya per bab dengan enam soal analitis.
- Kuis budaya bebas dari NPC.
- Ensiklopedia delapan wilayah: Jawa, Bali, Sumatera, Kalimantan, Sulawesi, Papua, Maluku, dan NTT.
- Koleksi benda budaya dan trivia Nusantara.

### Sistem progres

- Level, checkpoint, inventory, clue, collectible, score, token, coin, combo, upgrade, boss, arena, buku, ujian, dan puzzle disimpan di Local Storage.
- Audio memiliki pengaturan master, musik, SFX, ambience, dan mute.
- Shop menyediakan upgrade HP, attack, dash, dan magnet.

## Arsitektur teknis

```text
src/
├── main.js                 Bootstrap Phaser dan registry state/audio
├── scenes/                 Boot, Menu, Game, Puzzle, Ending
├── entities/               Player dan Enemy
├── systems/                Input, Interaction, Objective
├── managers/               AudioManager dan SaveManager
├── data/                   State, level, puzzle, dan data budaya
├── ui/                     Inventory, Map, Pause, Shop, Book, Quiz, Encyclopedia
└── utils/                  Drawing prosedural dan texture baking
```

Rendering memakai `Phaser.Graphics` dan texture prosedural, sehingga project tidak bergantung pada asset eksternal berlisensi. Phaser dikemas melalui Vite dengan canvas 960×540 dan mode `FIT`.

## Cara menjalankan

```bash
npm install
npm run dev
```

Buka alamat Vite yang tampil di terminal. Untuk verifikasi production:

```bash
npm run build
npm run preview
```

## Kontrol utama

| Tombol | Fungsi |
|---|---|
| WASD / Arrow | Bergerak |
| Shift | Dash |
| K / J | Tebas keris |
| Q / L / U | Gelombang keris |
| R | Skill Pusaka |
| E / Space / Enter | Interaksi |
| G | Buka buku |
| N | Ensiklopedia |
| I / Tab | Inventory |
| B | Warung Pusaka |
| H | Hint |
| M | Peta |
| Esc | Pause |

## Temuan dan rekomendasi

### Sudah baik

- Core loop GDD sudah diterjemahkan menjadi alur yang dapat dimainkan.
- Visual konsisten dengan tema Nusantara dan POV top-down yang diminta.
- Game dapat berjalan tanpa backend, API key, atau asset eksternal.
- State loader memiliki fallback untuk data Local Storage yang rusak atau tidak lengkap.
- Build production reproducible melalui `package-lock.json`.

### Prioritas lanjutan

1. Tambahkan automated smoke test untuk memastikan scene Boot → Menu → Game tidak kembali mengalami blank screen.
2. Tambahkan linting dan type checking ringan agar error properti seperti konflik getter dapat tertangkap sebelum runtime.
3. Pertimbangkan lazy loading untuk panel Buku, Quiz, dan Ensiklopedia karena bundle production sudah melewati 1 MB.
4. Lakukan playthrough manual penuh dari Prolog sampai Ending, termasuk seluruh boss, tiga sayap rahasia, arena, dan lima ujian.
5. Jika ingin deployment otomatis, tambahkan GitHub Actions untuk menjalankan build dan publish `dist/` ke GitHub Pages. Saat audit ini dilakukan, workflow GitHub Pages belum tersedia.
6. Rapikan dokumentasi GDD yang tersimpan lebih dari satu salinan apabila repository akan dipakai sebagai submission final.

## Kesimpulan

Project saat ini layak disebut playable prototype yang stabil untuk demo dan pengembangan lanjutan. Jalur awal game dan panel budaya utama sudah terverifikasi secara langsung. Risiko terbesar bukan kegagalan runtime yang terdeteksi, melainkan belum adanya automated test, belum dilakukan playthrough penuh lima bab secara otomatis, dan ukuran bundle production yang masih besar.
