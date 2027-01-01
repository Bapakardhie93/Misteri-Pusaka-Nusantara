export const PUZZLE_DEFINITIONS = {
  combination: {
    title: 'KOMBINASI KOTAK KAKEK',
    subtitle: 'Cocokkan tiga tanda dari catatan Kakek untuk membuka kunci.',
    hints: [
      'Baca kembali tiga petunjuk yang telah dicatat di tas Arka.',
      'Urutannya dimulai dari tanda terbit di timur dan ditutup tanda yang mengalir.',
      'Urutan benar: Matahari → Burung → Air.',
    ],
    solution: [0, 1, 2],
    symbols: [
      { id: 0, label: 'MATAHARI', key: 'sun' },
      { id: 1, label: 'BURUNG', key: 'bird' },
      { id: 2, label: 'AIR', key: 'water' },
    ],
  },
  sliding: {
    title: 'SLIDING RELIEF CANDI',
    subtitle: 'Geser keping batu hingga nomor 1–8 tersusun berurutan dan ruang kosong di kanan bawah.',
    hints: [
      'Fokus menyusun baris atas (1–2–3) terlebih dahulu.',
      'Setelah baris atas rapi, susun baris tengah (4–5–6).',
      'Gunakan ruang kosong sebagai jalur putar bagi keping 7 dan 8.',
    ],
  },
  sequence: {
    title: 'URUTAN SIMBOL PENJAGA',
    subtitle: 'Susun empat simbol mengikuti jejak prasasti di sekitar taman.',
    hints: [
      'Setiap prasasti di taman menyebut posisinya — buka TAS untuk membacanya.',
      'Simbol pembuka adalah cahaya pagi, penutupnya adalah unsur hijau taman.',
      'Urutan benar: Matahari → Air → Burung → Daun.',
    ],
    solution: [0, 2, 1, 3],
    symbols: [
      { id: 0, label: 'MATAHARI', key: 'sun' },
      { id: 1, label: 'BURUNG', key: 'bird' },
      { id: 2, label: 'AIR', key: 'water' },
      { id: 3, label: 'DAUN', key: 'leaf' },
    ],
  },
  placement: {
    title: 'PENEMPATAN ARTEFAK',
    subtitle: 'Pilih artefak lalu letakkan pada pedestal yang memiliki bentuk ukiran serupa.',
    hints: [
      'Perhatikan ikon siluet kecil pada tiap artefak dan pedestal.',
      'Cakra berbentuk lingkaran cocok di pedestal berukir lingkar.',
      'Pasangan: Topeng → Pedestal 2, Genta → Pedestal 3, Cakra → Pedestal 1.',
    ],
    // artifact index (0: Topeng, 1: Genta, 2: Cakra) -> pedestal index (0, 1, 2)
    mapping: [1, 2, 0],
    artifacts: [
      { id: 0, label: 'TOPENG', key: 'mask' },
      { id: 1, label: 'GENTA', key: 'bell' },
      { id: 2, label: 'CAKRA', key: 'chakra' },
    ],
  },
  final: {
    title: 'SEGEL TIGA ALTAR INGATAN',
    subtitle: 'Aktifkan ketiga wilayah sesuai urutan perjalanan Arka, lalu satukan simbol.',
    hints: [
      'Ingat rute pada Peta Nusantara dari barat/tengah menuju penutup.',
      'Pusaka I ditemukan di Jawa, Pusaka II di Bali, Pusaka III di Sumatera.',
      'Urutan: Altar Jawa → Altar Bali → Altar Sumatera → Satukan Simbol.',
    ],
    solution: [0, 1, 2, 3],
  },
};

export function getPuzzleDefinition(type) {
  return PUZZLE_DEFINITIONS[type] || PUZZLE_DEFINITIONS.combination;
}
