export type NarratorExpression =
  | 'shocked'
  | 'explaining'
  | 'pointing'
  | 'warning'
  | 'excited';

export interface CaptionCue {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  highlight?: string;
  expression: NarratorExpression;
}

/**
 * Skrip narasi tersinkronisasi dengan audio asli vo_video1.m4a (75 detik)
 * Total durasi video: 76 detik (2280 frames @ 30fps)
 */
export const VIDEO1_CAPTIONS: CaptionCue[] = [
  // SCENE 1: HOOK (0 - 8.0s)
  {
    id: 1,
    startSec: 0.2,
    endSec: 4.0,
    text: 'Baru tanggal 15... tapi saldo rekening udah tinggal segini?!',
    highlight: 'tanggal 15',
    expression: 'shocked',
  },
  {
    id: 2,
    startSec: 4.1,
    endSec: 7.8,
    text: 'Tiap bulan rasanya gaji cuma numpang lewat doang ya!',
    highlight: 'numpang lewat',
    expression: 'shocked',
  },

  // SCENE 2: PAIN & INSIGHT (8.0 - 18.0s)
  {
    id: 3,
    startSec: 8.0,
    endSec: 12.8,
    text: 'Aslinya, bukan karena gajimu kurang — tapi karena nggak langsung dibagi posnya.',
    highlight: 'nggak langsung dibagi',
    expression: 'explaining',
  },
  {
    id: 4,
    startSec: 12.9,
    endSec: 17.8,
    text: 'Akhirnya bocor halus ke kopi, checkout impulsif, sampai cicilan yang menumpuk!',
    highlight: 'bocor halus',
    expression: 'warning',
  },

  // SCENE 3: SETUP & DASHBOARD OTOMATIS (18.0 - 33.5s)
  {
    id: 5,
    startSec: 18.0,
    endSec: 22.8,
    text: 'Makanya, mulai gajian besok pakai sistem otomatis ini dari KalaDigital.',
    highlight: 'sistem otomatis',
    expression: 'pointing',
  },
  {
    id: 6,
    startSec: 22.9,
    endSec: 27.8,
    text: 'Kamu cukup ketik angka gajimu di kotak kuning — mau 5 juta atau 8 juta...',
    highlight: 'kotak kuning',
    expression: 'pointing',
  },
  {
    id: 7,
    startSec: 27.9,
    endSec: 33.3,
    text: 'Kebutuhan, jajan, tabungan, cicilan, dan grafik 12 bulan langsung kebagi otomatis!',
    highlight: 'langsung kebagi otomatis',
    expression: 'excited',
  },

  // SCENE 4: ALARM OVER BUDGET (33.5 - 46.5s)
  {
    id: 8,
    startSec: 33.6,
    endSec: 38.0,
    text: 'Yang paling ampuh: ada rem otomatis biar kamu nggak kalap belanja!',
    highlight: 'rem otomatis',
    expression: 'explaining',
  },
  {
    id: 9,
    startSec: 38.1,
    endSec: 42.2,
    text: 'Tinggal catat jajan di jurnal harian — butuh kurang dari 2 menit sehari kok!',
    highlight: '2 menit sehari',
    expression: 'pointing',
  },
  {
    id: 10,
    startSec: 42.3,
    endSec: 46.3,
    text: 'Begitu jatah jajan lewat batas, alarm OVER BUDGET langsung nyala merah!',
    highlight: 'OVER BUDGET',
    expression: 'warning',
  },

  // SCENE 5: 7 TAB LENGKAP (46.5 - 60.5s)
  {
    id: 11,
    startSec: 46.6,
    endSec: 51.0,
    text: 'Total ada 7 tab otomatis plus 7 grafik visual dalam satu file rapi.',
    highlight: '7 tab otomatis',
    expression: 'pointing',
  },
  {
    id: 12,
    startSec: 51.1,
    endSec: 55.6,
    text: 'Mulai dari target Dana Darurat, hitung kapan bebas utang, sampai Kekayaan Bersih.',
    highlight: 'bebas utang',
    expression: 'excited',
  },
  {
    id: 13,
    startSec: 55.7,
    endSec: 60.3,
    text: 'Bisa dipakai di Excel laptop maupun Google Sheets di HP — tanpa jago rumus!',
    highlight: 'Excel & Google Sheets',
    expression: 'explaining',
  },

  // SCENE 6: OFFER & LYNK.ID CTA (60.5 - 76.0s)
  {
    id: 14,
    startSec: 60.6,
    endSec: 65.5,
    text: 'Mumpung promo peluncuran, cuma 49 ribu aja — sekali bayar pakai selamanya!',
    highlight: 'cuma 49 ribu',
    expression: 'excited',
  },
  {
    id: 15,
    startSec: 65.6,
    endSec: 70.0,
    text: 'Mau coba yang versi GRATIS nol rupiah dulu? Ada juga di paling atas etalase!',
    highlight: 'GRATIS nol rupiah',
    expression: 'pointing',
  },
  {
    id: 16,
    startSec: 70.1,
    endSec: 75.2,
    text: 'Langsung klik link di bio @kaladigital.id sekarang sebelum harga normal!',
    highlight: '@kaladigital.id',
    expression: 'excited',
  },
];
