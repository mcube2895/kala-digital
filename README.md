# Remotion Kala — Generator Video Pemasaran KalaDigital (`@kaladigital.id`)

Proyek **Remotion 4** ini dirancang khusus untuk merender video vertikal **TikTok & Instagram Reels (1080×1920, 30fps, durasi 58 detik)** beserta **Sampul / Cover (PNG)** langsung di cloud menggunakan **GitHub Actions** — **tanpa perlu install Node.js di laptop!**

## ✨ Yang Sudah Termasuk
- **Video 1 (`Video1GajiNumpangLewat`) — 58 Detik**:
  - Karakter kartun laki-laki rapi (**Raka**) dengan animasi kedip mata, gerakan bibir, dan 5 ekspresi (`shocked`, `explaining`, `pointing`, `warning`, `excited`).
  - 6 Scene animatif pemasaran produk **Kala Personal Finance & Budgeting Pro** + jembatan **Lead Magnet GRATIS Rp0** menuju `lynk.id/kaladigital.id`.
  - Subtitle kinetik dengan highlight warna emas yang aman dari tombol UI TikTok & IG Reels.
- **Sampul / Cover (`CoverVideo1`) — 1080×1920 PNG**:
  - Dirancang dengan *1:1 Center Safe Zone* agar teks utama, karakter, dan produk tidak terpotong di Grid Profil Instagram.
- **Audio Lengkap Otomatis**:
  - **Voiceover kamu (`public/audio/vo_video1.mp3`)**: Otomatis dinormalisasi agar suaramu jernih dan lantang.
  - **Background Sound (BGM)**: Jika kamu belum upload `public/audio/bgm.mp3`, workflow otomatis membuatkan musik latar upbeat bebas copyright yang **otomatis mengecil (*auto-ducking*)** saat suaramu berbicara!
  - **Studio SFX**: Efek suara halus (*chime*, *alert*, *whoosh*) di setiap perpindahan scene dan momen penting.

---

## 🚀 Cara Render Video di GitHub (Tanpa Install Node.js!)

1. **Buat Repositori Baru di GitHub** (misalnya nama repo: `remotion-kala`, boleh *Private* atau *Public*).
2. **Upload seluruh isi folder `Remotion Kala`** ke repositori GitHub tersebut (termasuk folder `.github/workflows/render-video.yml`).
3. **Upload Rekaman Suara Narasimu** (ikuti panduan teks & detik di [`SKRIP_VOICEOVER_VIDEO_1.md`](./SKRIP_VOICEOVER_VIDEO_1.md)):
   - Masuk ke folder `public/audio/` di GitHub.
   - Klik **Add file → Upload files** dan upload rekamanmu dengan nama **`vo_video1.mp3`** (boleh juga `.wav` atau `.m4a`).
   - *(Opsional)* Jika ingin memakai musik latar pilihanmu sendiri, upload juga **`bgm.mp3`** di folder yang sama.
4. **Jalankan Workflow Render**:
   - Buka tab **Actions** di repositori GitHub kamu.
   - Pilih workflow **Render KalaDigital Remotion Video & Cover**.
   - Jika belum jalan otomatis setelah commit, klik tombol **Run workflow**.
5. **Download Video & Sampul Siap Posting**:
   - Tunggu ~3–5 menit hingga centang hijau ✅.
   - Scroll ke bagian **Artifacts** di bawah ringkasan run, lalu klik **`KalaDigital-Video1-Lengkap`**.
   - Di dalam file ZIP tersebut sudah lengkap:
     - `video1-gaji-numpang-lewat.mp4` (58 detik, sudah lengkap dengan suara narasimu + BGM + SFX!)
     - `sampul-video1.png` (Sampul TikTok & IG Reels siap pasang!)
