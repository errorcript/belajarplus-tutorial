const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const localAssetDir = path.join(__dirname, 'extracted_assets');
const outputDir = 'H:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS\\01_DOKUMEN_PANDUAN_PDF';

function getBase64Img(filename) {
  const p = path.join(localAssetDir, filename);
  if (fs.existsSync(p)) {
    const ext = path.extname(filename).replace('.', '');
    const data = fs.readFileSync(p).toString('base64');
    return `data:image/${ext};base64,${data}`;
  }
  return '';
}

const img1 = getBase64Img('IMG_01_Android_Layar_Merah_Terkunci.jpg');
const img2 = getBase64Img('IMG_02_CSS_Rusak_Candimulyo.jpg');
const img3 = getBase64Img('IMG_03_Di_Luar_Area_Sekolah_Radius.jpg');
const img4 = getBase64Img('IMG_04_Status_Expired_No_Receipt.jpg');
const img5 = getBase64Img('IMG_05_Bobot_KKM_Nilai_0.jpg');
const img6 = getBase64Img('IMG_06_Kelas_Muncul_Kembali.jpg');

const cleanCss = `
  @page {
    size: A4 portrait;
    margin: 12mm 13mm 14mm 13mm;
    @bottom-right {
      content: "Halaman " counter(page);
      font-size: 8pt;
      color: #64748b;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    @bottom-left {
      content: "Panduan Resmi Troubleshooting ASAS BelajarPlus 2026";
      font-size: 8pt;
      color: #94a3b8;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
  }

  * { box-sizing: border-box; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    color: #1e293b;
    line-height: 1.42;
    font-size: 9pt;
    margin: 0;
    padding: 0;
    background: #ffffff;
  }

  .doc-header {
    border-bottom: 2px solid #e2e8f0;
    padding-bottom: 8px;
    margin-bottom: 12px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }
  .doc-title { margin: 0; font-size: 15pt; color: #1e3a8a; font-weight: 800; letter-spacing: -0.3px; }
  .doc-subtitle { margin: 2px 0 0 0; font-size: 9pt; color: #475569; font-weight: 500; }
  .doc-tag { background: #dbeafe; color: #1e40af; font-size: 7.5pt; font-weight: 700; padding: 3px 7px; border-radius: 4px; text-transform: uppercase; }

  .alert-box {
    border-left: 4px solid #3b82f6;
    background: #f0f9ff;
    padding: 7px 11px;
    border-radius: 0 5px 5px 0;
    margin: 8px 0 12px 0;
    font-size: 8.5pt;
  }
  .alert-danger { border-left-color: #ef4444; background: #fef2f2; }
  .alert-warning { border-left-color: #f59e0b; background: #fffbeb; }
  .alert-success { border-left-color: #10b981; background: #f0fdf4; }
  .alert-title { font-weight: 700; margin-bottom: 2px; display: flex; align-items: center; gap: 5px; }
  .alert-danger .alert-title { color: #b91c1c; }
  .alert-warning .alert-title { color: #b45309; }
  .alert-success .alert-title { color: #15803d; }
  .alert-box .alert-title { color: #0369a1; }

  h2 { font-size: 11pt; color: #1e40af; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 3px; margin-top: 12px; margin-bottom: 7px; text-transform: uppercase; letter-spacing: 0.3px; page-break-after: avoid; }

  .case-container {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    padding: 9px 11px;
    margin-bottom: 10px;
    page-break-inside: avoid;
    box-shadow: 0 1px 2px rgba(0,0,0,0.03);
  }
  .case-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #f1f5f9;
    padding-bottom: 4px;
    margin-bottom: 7px;
  }
  .case-title { font-size: 10pt; font-weight: 700; color: #0f172a; margin: 0; }
  
  .badge {
    display: inline-block;
    padding: 2px 5px;
    border-radius: 3px;
    font-size: 6.5pt;
    font-weight: 700;
    text-transform: uppercase;
  }
  .badge-danger { background: #fee2e2; color: #991b1b; }
  .badge-warning { background: #fef3c7; color: #92400e; }
  .badge-success { background: #dcfce7; color: #166534; }
  .badge-info { background: #e0f2fe; color: #075985; }

  .case-body {
    display: flex;
    gap: 11px;
    align-items: flex-start;
  }
  .case-media {
    flex: 0 0 165px;
    text-align: center;
  }
  .case-media img {
    width: 100%;
    max-height: 180px;
    object-fit: contain;
    border-radius: 4px;
    border: 1px solid #cbd5e1;
    background: #f8fafc;
  }
  .case-media .media-caption {
    font-size: 6.5pt;
    color: #64748b;
    margin-top: 2px;
    font-style: italic;
  }
  .case-desc { flex: 1; }

  .video-chip {
    display: inline-flex;
    align-items: center;
    background: #eff6ff;
    border: 1px solid #bfdbfe;
    color: #1e40af;
    padding: 1px 5px;
    border-radius: 3px;
    font-size: 7pt;
    font-weight: 600;
    margin-bottom: 4px;
  }

  table { width: 100%; border-collapse: collapse; margin: 7px 0; font-size: 8pt; page-break-inside: avoid; }
  th, td { border: 1px solid #cbd5e1; padding: 4px 7px; text-align: left; vertical-align: top; }
  th { background-color: #f8fafc; color: #0f172a; font-weight: 700; }
  tr:nth-child(even) td { background-color: #fbfcfe; }

  code {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    background: #f1f5f9;
    padding: 1px 3px;
    border-radius: 3px;
    font-size: 7.5pt;
    color: #b91c1c;
  }

  .step-list { padding-left: 15px; margin: 2px 0 0 0; }
  .step-list li { margin-bottom: 2.5px; }
  .page-break { page-break-before: always; }
`;

// ==========================================
// 1. HTML MODE STANDAR (LENGKAP + PROTOKOL NILAI 0)
// ==========================================
const htmlStandar = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <title>PANDUAN TROUBLESHOOTING ASAS - MODE STANDAR</title>
  <style>${cleanCss}</style>
</head>
<body>

  <div class="doc-header">
    <div>
      <h1 class="doc-title">PANDUAN TROUBLESHOOTING ASAS BELAJARPLUS</h1>
      <div class="doc-subtitle">Modul 1: Khusus Mode Standar (Google Chrome, Safari, Microsoft Edge)</div>
    </div>
    <div class="doc-tag">Update 24 Nov 2026 (13:20 WIB)</div>
  </div>

  <div class="alert-box">
    <div class="alert-title">🌐 ARSITEKTUR CLIENT-SIDE & KETAHANAN DATA UJIAN</div>
    Saat siswa klik <b>Mulai</b>, proses pengerjaan berjalan 100% lokal di memori HP (<code>IndexedDB</code>). Jawaban tersimpan otomatis setiap detik. Auto-submit dijalankan oleh timer browser siswa. Jawaban siswa <b>TIDAK PERNAH HILANG</b> selama peramban tidak di-clear data atau logout.
  </div>

  <h2>A. KENDALA TAMPILAN, NAVIGASI & KONEKSI</h2>

  <!-- Case 1: CSS Rusak -->
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">1. Tampilan Rusak / CSS Gagal Muat (HTML Mentah)</span>
      <span class="badge badge-warning">Kendala Tampilan</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${img2}" alt="CSS Rusak">
        <div class="media-caption">Gambar 1.1: Tampilan CSS gagal termuat</div>
      </div>
      <div class="case-desc">
        <div class="video-chip">📹 Rujukan Video: VID_02_Tampilan_CSS_Rusak_HTML_Mentah.mp4</div>
        <p style="margin:2px 0 3px 0;"><strong>Gejala:</strong> Tampilan lembar ujian berantakan, tombol pilihan jawaban A/B/C/D dan tombol nomor navigasi soal macet tidak bisa ditekan.</p>
        <p style="margin:0 0 3px 0;"><strong>Akar Masalah:</strong> Koneksi Wi-Fi tersendat saat mengunduh bundle CSS dari server CDN di awal sesi.</p>
        <strong>Solusi 1 Menit:</strong>
        <ol class="step-list">
          <li>Tarik layar ke bawah pada peramban HP untuk melakukan <em>Hard Refresh / Reload</em>.</li>
          <li>Jika masih berantakan, sambungkan sebentar ke hotspot guru / data seluler agar berkas CSS terunduh rapi. Draf jawaban siswa tetap aman.</li>
        </ol>
      </div>
    </div>
  </div>

  <!-- Case 2: Patch TASK-136 Navigasi -->
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">2. Halaman Tinjau Menutup Sendiri & Navigasi Nomor Melompat</span>
      <span class="badge badge-success">Patch Resmi 24 Nov (Commit 0906cb1b)</span>
    </div>
    <div class="case-body" style="display:block;">
      <p style="margin:0 0 3px 0;"><strong>Gejala:</strong> Di layar sentuh HP (Safari iOS / Android WebKit), menekan tombol "Ke halaman tinjau" langsung menutup kembali ke soal, klik nomor soal melompat (misal klik No. 4 melompat ke No. 27), atau klik "Berikutnya" mengubah opsi jawaban tujuan.</p>
      <p style="margin:0 0 3px 0;"><strong>Akar Masalah:</strong> Layar sentuh ponsel mengirimkan klik susulan (<em>synthetic click</em>) beberapa milidetik setelah <code>pointerup</code> mengenai elemen baru saat transisi.</p>
      <p style="margin:0;"><strong>Solusi Lapangan:</strong> Server telah memasang perisai <em>capture shield</em> dan menaikkan toleransi gerak ke 16 px. <strong>Cukup minta siswa melakukan RELOAD / REFRESH halaman peramban</strong> agar memuat kode baru.</p>
    </div>
  </div>

  <!-- Case 3: Radius Lokasi -->
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">3. Peringatan "Anda Berada di Luar Area Sekolah"</span>
      <span class="badge badge-warning">Izin Peramban</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${img3}" alt="Radius Lokasi">
        <div class="media-caption">Gambar 1.2: Validasi geofence sekolah</div>
      </div>
      <div class="case-desc">
        <p style="margin:0 0 3px 0;"><strong>Gejala:</strong> Soal terkunci dan muncul notifikasi berada di luar area sekolah.</p>
        <p style="margin:0 0 3px 0;"><strong>Akar Masalah:</strong> Izin GPS di browser HP belum aktif, atau radius sekolah diatur terlalu sempit.</p>
        <strong>Solusi Lapangan:</strong>
        <ol class="step-list">
          <li><strong>HP Siswa:</strong> Klik ikon gembok/setelan di sebelah URL &gt; Izin &gt; Ubah Lokasi menjadi <code>Izinkan (Allow)</code> &gt; Reload halaman.</li>
          <li><strong>Proktor Sekolah:</strong> Jika kendala massal, buka <em>Pengaturan Sekolah &gt; Lokasi</em>, perluas radius toleransi menjadi <strong>300 - 500 meter</strong>.</li>
        </ol>
      </div>
    </div>
  </div>

  <div class="page-break"></div>

  <h2>B. KENDALA PENGIRIMAN & MONITORING ANALITIK</h2>

  <!-- Case 4: Coba Kirim Lagi -->
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">4. Jawaban Mengantre di Perangkat ("Coba Kirim Lagi")</span>
      <span class="badge badge-danger">Outbox Antrean</span>
    </div>
    <div class="case-body">
      <div class="case-media" style="flex:0 0 150px;">
        <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:5px; padding:8px; font-size:7pt; text-align:left;">
          <strong style="color:#b91c1c;">⚠️ DILARANG KERAS:</strong><br>
          &bull; Jangan Logout<br>
          &bull; Jangan Clear Cache<br>
          &bull; Jangan Reset Sesi<br>
          <span style="font-size:6.5pt; color:#64748b;">(Draf lokal bisa terputus)</span>
        </div>
      </div>
      <div class="case-desc">
        <div class="video-chip">📹 Rujukan Video: VID_04_Jawaban_Tertahan_Coba_Kirim_Lagi.mp4</div>
        <p style="margin:2px 0 3px 0;"><strong>Gejala:</strong> Muncul tombol kuning <em>"Coba kirim lagi"</em> atau <em>"Penyebab belum diketahui"</em> di akhir ujian.</p>
        <p style="margin:0 0 3px 0;"><strong>Akar Masalah:</strong> Kepadatan Wi-Fi saat ratusan siswa serentak mengirimkan foto esai resolusi tinggi (4-8 MB/foto) memicu network timeout. Jawaban 100% aman di <code>IndexedDB</code>.</p>
        <strong>Solusi Lapangan:</strong>
        <ol class="step-list">
          <li>Sambungkan HP ke hotspot stabil &gt; tekan tombol <strong>"Coba kirim lagi"</strong> satu kali.</li>
          <li><strong>Trik Outbox Flush:</strong> Cukup buka Beranda/Dashboard sekolah dengan internet aktif, sistem secara otomatis mengeksekusi pengiriman antrean ke server.</li>
        </ol>
      </div>
    </div>
  </div>

  <!-- Case 5: PROTOKOL PEMULIHAN NILAI 0 KARENA PINDAH HP -->
  <div class="case-container" style="border: 1.5px solid #ef4444;">
    <div class="case-header" style="background:#fef2f2; margin:-9px -11px 7px -11px; padding:6px 11px;">
      <span class="case-title" style="color:#b91c1c;">5. PROTOKOL DARURAT: SISWA TERKIRIM NILAI 0 / KOSONG (PINDAH PERANGKAT)</span>
      <span class="badge badge-danger">SOP Penting 24 Nov</span>
    </div>
    <div class="case-body" style="display:block;">
      <p style="margin:0 0 4px 0;"><strong>Mengapa Nilai Terkirim 0?</strong> Siswa mengerjakan di HP lama di sekolah sampai waktu habis. Saat pulang ke rumah, siswa login menggunakan HP baru. Karena waktu sudah habis (<code>expires_at</code>), sistem langsung memicu auto-submit dari HP baru yang memori lokalnya kosong! Jawaban asli siswa tertinggal di HP lama.</p>
      
      <div style="background:#f0fdf4; border:1px solid #86efac; border-radius:4px; padding:6px 10px; margin-bottom:6px;">
        <strong style="color:#166534; font-size:8.5pt;">LANGKAH PEMULIHAN JAWABAN (JIKA HP LAMA MASIH ADA):</strong>
        <ol class="step-list" style="color:#14532d;">
          <li><strong>Guru Tambah Waktu Ujian:</strong> Di pengaturan aktivitas kelas, mundurkan jam tutup (<code>close_at</code>) atau tambah durasi agar sesi tidak kedaluwarsa.</li>
          <li><strong>Guru Klik "Buka Ulang" (Reopen Submission):</strong> Lembar nilai 0 otomatis dipindahkan ke <em>Tempat Sampah Submission</em> (aman 30 hari).</li>
          <li><strong>Guru Klik "Reset Perangkat":</strong> Untuk melepas ikatan ID gawai.</li>
          <li><strong>Siswa Buka Kembali Ujian HANYA DARI HP LAMA:</strong> Sistem membaca draf di IndexedDB HP lama &gt; semua jawaban muncul kembali &gt; siswa masuk halaman Tinjau &gt; klik <strong>"Kirim lembar jawaban"</strong>. <u>Nilai asli terhitung utuh!</u></li>
        </ol>
      </div>

      <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:4px; padding:5px 8px; font-size:7.5pt;">
        <strong>PERBEDAAN UTAMA DUA TOMBOL PROKTOR:</strong><br>
        &bull; <code>Reset Perangkat</code>: Dipakai saat ujian <strong>sedang berjalan</strong> untuk izin ganti HP baru.<br>
        &bull; <code>Buka Ulang</code>: Dipakai saat ujian <strong>sudah terlanjur terkirim/selesai</strong> untuk membatalkan pengumpulan dan membuka hak pengerjaan kembali.
      </div>
    </div>
  </div>

  <!-- Case 6: SOP Ganti HP ke Depan -->
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">6. SOP Proktor & Guru Jika Ada Siswa Ganti Perangkat ke Depan</span>
      <span class="badge badge-info">SOP Pencegahan</span>
    </div>
    <div class="case-body" style="display:block;">
      <ul class="step-list" style="margin:0;">
        <li><strong>Jangan Menunggu Waktu Habis untuk Pindah HP:</strong> Jika baterai sekarat atau layar mulai macet, segera tangani selagi waktu ujian masih ada.</li>
        <li><strong>Jika HP Lama Masih Bisa Disentuh:</strong> Minta siswa langsung tekan <strong>"Kirim lembar jawaban"</strong> dari HP lama terlebih dahulu (meski baru separuh jalan). Jawaban aman di server &gt; guru klik Buka Ulang &gt; klik Reset Perangkat &gt; siswa lanjutkan di HP baru.</li>
        <li><strong>Jika HP Lama Mati Mendadak & Waktu Habis:</strong> Urutan wajib: (1) Guru klik Buka Ulang, (2) Guru tambah durasi waktu, (3) Guru klik Reset Perangkat, (4) Siswa ujian susulan di HP baru.</li>
      </ul>
    </div>
  </div>

</body>
</html>`;

// ==========================================
// 2. HTML MODE TERKUNCI (CLEAN & COMPACT)
// ==========================================
const htmlTerkunci = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <title>PANDUAN TROUBLESHOOTING ASAS - MODE TERKUNCI</title>
  <style>${cleanCss}</style>
</head>
<body>

  <div class="doc-header">
    <div>
      <h1 class="doc-title">PANDUAN TROUBLESHOOTING ASAS BELAJARPLUS</h1>
      <div class="doc-subtitle">Modul 2: Khusus Mode Terkunci (Android BPE & iOS Safe Exam Browser)</div>
    </div>
    <div class="doc-tag">Update 24 Nov 2026 (13:20 WIB)</div>
  </div>

  <div class="alert-box alert-danger">
    <div class="alert-title">🔒 KARAKTERISTIK SISTEM MODE TERKUNCI (KIOSK MODE)</div>
    Layar HP dikunci penuh (*screen pinning* Android / *AAC* iOS). Dilarang keluar aplikasi, buka WA/notifikasi, atau split-screen. Jika fokus hilang &gt; 1.5 detik, aplikasi mengaktifkan status terkunci permanen di <code>SharedPreferences</code> memori HP.
  </div>

  <h2>A. KENDALA ANDROID (BELAJARPLUS EXAM / BPE)</h2>

  <!-- Case 1: Android Layar Merah -->
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">1. Layar Merah "⛔ UJIAN TERKUNCI" & Alarm Sirine Meraung</span>
      <span class="badge badge-danger">Insiden Android</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${img1}" alt="Android Layar Merah">
        <div class="media-caption">Gambar 2.1: Layar merah status lockout</div>
      </div>
      <div class="case-desc">
        <p style="margin:0 0 3px 0;"><strong>Pemicu Alarm:</strong> Kehilangan fokus &gt; 1.5s akibat notifikasi WA/telepon masuk, alarm HP, jendela mengambang (*Smart Sidebar*), atau <strong>layar mati (Screen Timeout)</strong> karena membaca soal kelamaan tanpa menyentuh layar.</p>
        <p style="margin:0 0 3px 0;"><strong>Kenapa Password Pengawas Ditolak?</strong></p>
        <ul class="step-list" style="margin-bottom:5px;">
          <li><strong>Terikat Mapel Pertama:</strong> HP terkunci dengan hash password mapel pertama saat insiden terjadi (bukan password mapel baru).</li>
          <li><strong>Auto-Kapitalisasi Keyboard:</strong> Keyboard HP otomatis mengkapitalkan huruf pertama (SHA-256 case sensitive).</li>
          <li><strong>Password Diubah di Web:</strong> Siswa yang terkunci sebelum sandi diubah masih menyimpan hash lama.</li>
        </ul>
        <div style="background:#dcfce7; border:1px solid #86efac; border-radius:4px; padding:5px 8px; font-size:7.5pt;">
          <strong style="color:#166534;">JURUS 10 DETIK (CLEAR DATA APLIKASI - PALING AMPUH):</strong><br>
          Buka <strong>Pengaturan HP &gt; Aplikasi &gt; Belajar Plus Exam &gt; Paksa Berhenti (Force Stop) &gt; Penyimpanan &gt; Hapus Data (Clear Data)</strong>. Buka aplikasi kembali, alarm mati dan aplikasi langsung segar siap dipakai ujian.
        </div>
      </div>
    </div>
  </div>

  <h2>B. KENDALA IPHONE / IOS (SAFE EXAM BROWSER)</h2>

  <!-- Case 2: AAC Error -->
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">2. iPhone: Error "Could not Start Assessment Mode"</span>
      <span class="badge badge-warning">Konflik Aksesibilitas</span>
    </div>
    <div class="case-body" style="display:block;">
      <div class="video-chip">📹 Rujukan Video: VID_01_iPhone_SEB_Gagal_Assessment_Mode.mp4</div>
      <p style="margin:2px 0 3px 0;"><strong>Akar Masalah:</strong> Sesi keamanan Apple iOS (*Automatic Assessment Configuration* / AAC) tersangkut (*hanging*), atau bentrok dengan tombol bulat melayang <strong>AssistiveTouch</strong>.</p>
      <strong>Langkah Solusi Cepat:</strong>
      <ol class="step-list">
        <li>Matikan <strong>AssistiveTouch</strong> di <em>Settings &gt; Accessibility &gt; Touch</em>.</li>
        <li>Nyalakan ulang (Restart) iPhone siswa &gt; buka kembali link ujian via Safari biasa.</li>
      </ol>
    </div>
  </div>

  <div class="page-break"></div>

  <!-- Case 3: Terjebak di SEB -->
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">3. iPhone: Terjebak di Layar SEB & Tombol Keluar "Wrong Password!"</span>
      <span class="badge badge-danger">Looping SEB</span>
    </div>
    <div class="case-body" style="display:block;">
      <div class="video-chip">📹 Rujukan Video: VID_03_iPhone_Terjebak_SEB_Wrong_Password.mp4</div>
      <p style="margin:2px 0 3px 0;"><strong>Akar Masalah:</strong> Siswa membuka link awal dari dalam SEB. Konfigurasi SEB BelajarPlus menolak unduh konfigurasi baru di dalam dirinya sendiri (<code>downloadAndOpenSebConfig: false</code>). Sandi keluar juga terikat pada berkas konfigurasi awal.</p>
      <div style="background:#fee2e2; border:1px solid #fca5a5; border-radius:4px; padding:5px 8px; margin:4px 0; font-size:7.5pt;">
        <strong style="color:#991b1b;">CARA DARURAT KELUAR (FORCE HARD RESTART IPHONE):</strong><br>
        Tekan dan lepas cepat <strong>Volume Naik (+)</strong> &gt; Tekan dan lepas cepat <strong>Volume Turun (-)</strong> &gt; Tekan dan tahan tombol <strong>Power (Samping)</strong> selama ~10 detik sampai muncul logo Apple .
      </div>
      <p style="margin:3px 0 0 0;"><strong>Alur Mulai yang Benar:</strong> Buka <strong>Safari biasa</strong> &gt; Login ke web sekolah &gt; Klik "Mulai di Safe Exam Browser" &gt; Pilih "Buka".</p>
    </div>
  </div>

  <!-- Case 4: Patch iPhone Esai -->
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">4. iPhone: Keyboard Virtual Menutupi Tombol Navigasi Bawah</span>
      <span class="badge badge-success">Patch Resmi 24 Nov (Commit 33ce8669, 8ac9c43f)</span>
    </div>
    <div class="case-body" style="display:block;">
      <p style="margin:0 0 3px 0;"><strong>Kendala Sebelumnya:</strong> Saat mengetik esai di Safari iPhone, keyboard virtual menggeser layar ke atas sehingga tombol navigasi tersembunyi/macet.</p>
      <p style="margin:0;"><strong>Solusi yang Telah Diterapkan:</strong> Dokumen luar dikunci (<code>overflow: hidden</code>), viewport dibuat responsif internal, dan <strong>ditambahkan tombol baru "Selesai mengetik"</strong> di atas keyboard untuk menutup keyboard dengan aman.</p>
    </div>
  </div>

  <h2>C. PROTOKOL PENCEGAHAN 5 MENIT SEBELUM UJIAN</h2>
  <table>
    <thead>
      <tr>
        <th style="width:25%;">Pemeriksaan</th>
        <th style="width:45%;">Tindakan Wajib Siswa</th>
        <th style="width:30%;">Tujuan Teknis</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>1. Waktu Tunggu Layar</strong></td>
        <td>Ubah Screen Timeout HP ke <strong>10 Menit atau 30 Menit</strong>.</td>
        <td>Mencegah alarm berbunyi saat siswa lama membaca soal.</td>
      </tr>
      <tr>
        <td><strong>2. Mode Jangan Ganggu</strong></td>
        <td>Aktifkan mode <strong>Do Not Disturb (DND)</strong> di bilah status.</td>
        <td>Mencegah pop-up notifikasi WA memicu layar merah.</td>
      </tr>
      <tr>
        <td><strong>3. Aplikasi Mengambang</strong></td>
        <td>Matikan Smart Sidebar, Edge Panel, Game Booster.</td>
        <td>Mencegah deteksi overlay multi-window.</td>
      </tr>
    </tbody>
  </table>

</body>
</html>`;

// ==========================================
// 3. HTML KARTU SAKU 1 LEMBAR (2 HALAMAN PAS)
// ==========================================
const htmlKartuSaku = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <title>KARTU SAKU PENGAWAS RUANGAN ASAS</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 7mm 8mm 7mm 8mm;
    }
    * { box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #0f172a;
      line-height: 1.22;
      font-size: 7.2pt;
      margin: 0;
      padding: 0;
    }
    .header-box {
      background: #1e3a8a;
      color: white;
      padding: 5px 9px;
      border-radius: 4px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 4px;
    }
    .header-box h1 { margin: 0; font-size: 10.5pt; color: white; font-weight: 800; }
    .header-box .sub { font-size: 6.5pt; opacity: 0.9; }
    .badge-rev { background: #f59e0b; color: #78350f; font-weight: 800; padding: 2px 5px; border-radius: 3px; font-size: 6pt; }

    .banner-prinsip {
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      border-radius: 3px;
      padding: 3px 5px;
      margin-bottom: 4px;
      font-size: 6.8pt;
      color: #1e40af;
    }

    h2 { font-size: 8pt; color: #1e3a8a; margin: 4px 0 2px 0; border-left: 3px solid #3b82f6; padding-left: 4px; text-transform: uppercase; }

    table { width: 100%; border-collapse: collapse; margin-bottom: 4px; }
    th, td { border: 1px solid #cbd5e1; padding: 3px 4px; text-align: left; vertical-align: top; }
    th { background: #f1f5f9; color: #0f172a; font-weight: 700; font-size: 6.8pt; }
    
    .dilarang { background: #fee2e2; color: #991b1b; font-weight: 700; padding: 1px 2px; border-radius: 2px; font-size: 6pt; display: inline-block; }
    .solusi { color: #15803d; font-weight: 600; }
    .page-break { page-break-before: always; }
  </style>
</head>
<body>

  <!-- HALAMAN 1 -->
  <div class="header-box">
    <div>
      <h1>KARTU SAKU DARURAT PENGAWAS RUANGAN ASAS</h1>
      <div class="sub">PANDUAN SOLUSI CEPAT 1 MENIT &bull; PLATFORM CBT BELAJARPLUS</div>
    </div>
    <div class="badge-rev">UPDATE 24 NOV 2026 (13:20 WIB)</div>
  </div>

  <div class="banner-prinsip">
    <strong>PRINSIP DASAR:</strong> Jawaban tersimpan otomatis di memori HP (<code>IndexedDB</code>). Jawaban <strong>TIDAK PERNAH HILANG</strong> selama HP tidak di-clear data browser atau logout. Pengawas harap tenang saat Wi-Fi drop!
  </div>

  <h2>BAGIAN I: MODE TERKUNCI (ANDROID BPE & IPHONE SEB)</h2>
  <table>
    <thead>
      <tr style="background:#e2e8f0;">
        <th style="width:25%;">Gejala Kendala</th>
        <th style="width:47%;">Solusi Cepat Pengawas (1 Menit)</th>
        <th style="width:28%;">DILARANG KERAS</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>
          <strong>Android Layar Merah & Sirine Bunyi</strong><br>
          <span style="font-size:6pt; color:#64748b;">(Notifikasi / Layar mati)</span>
        </td>
        <td>
          <ol style="margin:0; padding-left:10px;" class="solusi">
            <li>Coba sandi pengawas: pastikan <strong>huruf kecil semua</strong> (Shift mati).</li>
            <li><strong>Jurus 10 Detik:</strong> Buka Pengaturan HP &gt; Aplikasi &gt; Belajar Plus Exam &gt; <strong>Paksa Berhenti (Force Stop)</strong> &gt; Penyimpanan &gt; <strong>Hapus Data (Clear Data)</strong> &gt; Buka kembali.</li>
          </ol>
        </td>
        <td>
          <span class="dilarang">DILARANG</span> Panik atau cuma restart HP (sirine tetap akan bunyi jika data belum di-clear).
        </td>
      </tr>
      <tr>
        <td>
          <strong>Password Pengawas Ditolak</strong><br>
          <span style="font-size:6pt; color:#64748b;">("Password tidak cocok")</span>
        </td>
        <td>
          <span class="solusi">Masukkan password ujian pertama</span> tempat siswa terkunci (bukan mapel baru). Periksa huruf pertama keyboard HP agar tidak otomatis kapital.
        </td>
        <td>
          <span class="dilarang">DILARANG</span> Mencoba sandi acak berulang kali tanpa mengecek caps lock keyboard.
        </td>
      </tr>
      <tr>
        <td>
          <strong>iPhone: "Could not Start Assessment Mode"</strong>
        </td>
        <td>
          <ol style="margin:0; padding-left:10px;" class="solusi">
            <li>Matikan <strong>AssistiveTouch</strong> (tombol bulat melayang) di <em>Settings &gt; Accessibility &gt; Touch</em>.</li>
            <li>Nyalakan ulang (Restart) iPhone &gt; buka link lagi via Safari.</li>
          </ol>
        </td>
        <td>
          <span class="dilarang">DILARANG</span> Menekan tombol berulang kali saat overlay melayang masih aktif.
        </td>
      </tr>
      <tr>
        <td>
          <strong>iPhone Terjebak di SEB & Sandi Keluar Salah</strong>
        </td>
        <td>
          <span class="solusi"><strong>Hard Restart iPhone:</strong></span> Tekan Vol Naik cepat &gt; Vol Turun cepat &gt; Tahan tombol Power 10 detik sampai muncul logo Apple . Buka ujian kembali dari <strong>Safari biasa</strong> (bukan dari dalam SEB).
        </td>
        <td>
          <span class="dilarang">DILARANG</span> Membuka link ujian awal dari dalam aplikasi SEB.
        </td>
      </tr>
      <tr>
        <td>
          <strong>iPhone: Keyboard Esai Tutupi Navigasi</strong>
        </td>
        <td>
          <span class="solusi">Tekan tombol baru <strong>"Selesai mengetik"</strong></span> di atas keyboard. Tombol navigasi bawah langsung muncul rapi.
        </td>
        <td>
          <span class="dilarang">DILARANG</span> Menutup paksa aplikasi Safari saat sedang mengetik esai.
        </td>
      </tr>
    </tbody>
  </table>

  <h2>BAGIAN II: MODE STANDAR (PERAMBAN WEB CHROME / SAFARI)</h2>
  <table>
    <thead>
      <tr style="background:#e2e8f0;">
        <th style="width:25%;">Gejala Kendala</th>
        <th style="width:47%;">Solusi Cepat Pengawas (1 Menit)</th>
        <th style="width:28%;">DILARANG KERAS</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>
          <strong>Tampilan Berantakan / CSS Rusak</strong><br>
          <span style="font-size:6pt; color:#64748b;">(HTML mentah, tombol macet)</span>
        </td>
        <td>
          <span class="solusi">Tarik layar ke bawah (Refresh / Reload)</span>. Jika masih rusak, sambungkan sebentar ke hotspot guru / paket data lalu reload agar CSS terunduh rapi.
        </td>
        <td>
          <span class="dilarang">DILARANG</span> Menutup akun atau menganggap soal ujian eror.
        </td>
      </tr>
      <tr>
        <td>
          <strong>Halaman Tinjau / Navigasi Melompat</strong>
        </td>
        <td>
          <span class="solusi">Cukup <strong>Reload / Muat Ulang Halaman Peramban</strong></span>. Server sudah merilis patch proteksi klik susulan (TASK-136). Reload akan memuat kode terbaru.
        </td>
        <td>
          <span class="dilarang">DILARANG</span> Menekan tombol navigasi berkali-kali secara cepat.
        </td>
      </tr>
      <tr>
        <td>
          <strong>"Berada di Luar Area Sekolah"</strong>
        </td>
        <td>
          Aktifkan GPS HP. Pada browser, klik ikon setelan di samping link URL &gt; ubah Lokasi menjadi <strong>Izinkan (Allow)</strong>. Jika massal, minta proktor perlebar radius di pengaturan admin.
        </td>
        <td>
          <span class="dilarang">DILARANG</span> Menolak siswa ujian karena masalah GPS HP.
        </td>
      </tr>
      <tr>
        <td>
          <strong>Jawaban Tertahan "Coba Kirim Lagi"</strong>
        </td>
        <td>
          Sambungkan HP ke hotspot stabil &gt; tekan <strong>"Coba kirim lagi"</strong> satu kali. Atau cukup buka Dashboard/Beranda sekolah, sistem otomatis mengirimkan jawaban tertunda.
        </td>
        <td>
          <span class="dilarang">DILARANG KERAS</span> Logout, Clear Data Browser, atau Reset Sesi Proktor (Jawaban bisa putus!).
        </td>
      </tr>
      <tr>
        <td>
          <strong>Siswa Terkirim Nilai 0 (Pindah HP di Rumah)</strong>
        </td>
        <td>
          <span class="solusi"><strong>Protokol Pemulihan 4 Langkah:</strong></span> (1) Guru tambah waktu ujian, (2) Guru klik <strong>Buka Ulang</strong>, (3) Guru klik <strong>Reset Perangkat</strong>, (4) Siswa buka ujian <u>HANYA DARI HP LAMA</u> &gt; klik Kirim &gt; nilai asli pulih 100%!
        </td>
        <td>
          <span class="dilarang">DILARANG</span> Membuka ujian dari HP baru saat draf jawaban masih tertinggal di HP lama.
        </td>
      </tr>
      <tr>
        <td>
          <strong>Ganti Perangkat (HP Rusak/Mati)</strong>
        </td>
        <td>
          Jika HP lama masih hidup, minta siswa tekan <em>Kirim lembar jawaban</em> dulu dari HP lama. Setelah itu proktor klik <strong>Buka Ulang</strong> &gt; klik <strong>Reset Perangkat</strong> &gt; siswa lanjut di HP baru.
        </td>
        <td>
          <span class="dilarang">PERHATIAN</span> Jangan tunggu waktu habis baru ganti HP.
        </td>
      </tr>
    </tbody>
  </table>

  <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:2px 5px; text-align:center; font-size:6pt; color:#64748b;">
    Pusat Komando Trainer BelajarPlus &bull; Dokumen Rujukan & Video Lengkap: Folder <code>02_LAMPIRAN_VIDEO_BUKTI</code>
  </div>

</body>
</html>`;

// ==========================================
// 4. HTML PANDUAN LENGKAP (MASTER GUIDE)
// ==========================================
const htmlLengkap = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <title>PANDUAN LENGKAP TROUBLESHOOTING ASAS BELAJARPLUS</title>
  <style>${cleanCss}</style>
</head>
<body>

  <div class="doc-header">
    <div>
      <h1 class="doc-title">PANDUAN LENGKAP TROUBLESHOOTING ASAS</h1>
      <div class="doc-subtitle">Buku Induk Solusi Taktis, Root Cause Analysis & Log Patch Resmi 24 November 2026</div>
    </div>
    <div class="doc-tag">Edisi Master Trainer</div>
  </div>

  <div class="alert-box">
    <div class="alert-title">📖 TENTANG BUKU PANDUAN INDUK INI</div>
    Dokumen ini memuat rangkuman investigasi teknis dan solusi operasional yang disusun langsung berdasarkan rekaman video bukti lapangan, tangkapan layar insiden simulasi, rilis patch arsitektur sistem resmi, serta <strong>Protokol Pemulihan Nilai 0 & SOP Ganti Perangkat</strong> dari Mas Ulumuddin (CTO/Lead Tech BelajarPlus) per Selasa, 24 November 2026 (13:20 WIB).
  </div>

  <h2>BAB I: ARSITEKTUR CLIENT-SIDE & KETAHANAN DATA UJIAN</h2>
  <p>Sistem ujian BelajarPlus dirancang dengan arsitektur <em>Client-Side Storage (Offline-First)</em> untuk menjamin kelancaran puluhan ribu siswa serentak tanpa membebani server:</p>
  <ol class="step-list">
    <li><strong>Penyimpanan Lembar Jawaban:</strong> Saat siswa klik <em>Mulai</em>, soal dimuat ke memori HP. Setiap jawaban yang dipilih atau esai yang diketik disimpan seketika ke database lokal peramban (<code>IndexedDB</code>).</li>
    <li><strong>Client-Side Countdown:</strong> Timer hitung mundur berjalan mandiri di browser HP siswa (server tidak melakukan ping tiap detik).</li>
    <li><strong>Pengumpulan Otomatis (Auto-Submit):</strong> Saat timer mencapai <code>00:00</code>, browser HP siswa otomatis memaketkan jawaban ke server. Jika HP sedang mati/sleep, jawaban tersimpan aman dan terkirim otomatis saat browser dibuka kembali.</li>
  </ol>

  <h2>BAB II: RILIS PATCH RESMI 24 NOVEMBER 2026 & UJI SIMULASI INTERNAL</h2>
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">Catatan Patch Perbaikan Kode (Selasa Siang, 24 Nov 2026)</span>
      <span class="badge badge-success">Production Ready</span>
    </div>
    <div class="case-body" style="display:block;">
      <ul class="step-list" style="margin:0;">
        <li><strong>TASK-136 & 137 (Commit 0906cb1b, 4052aaa6):</strong> Menghilangkan klik susulan (<em>synthetic click</em>) pada layar sentuh ponsel. Halaman tinjau tidak menutup sendiri dan nomor navigasi tidak melompat.</li>
        <li><strong>Keyboard Esai iPhone (Commit 33ce8669, 8ac9c43f):</strong> Mengunci scroll luar (<code>overflow: hidden</code>) dan menambahkan tombol <strong>"Selesai mengetik"</strong> di atas keyboard agar tombol navigasi bawah tidak tersembunyi.</li>
        <li><strong>Grace Period Web (Commit 81f45271):</strong> Diberi toleransi 10 detik di mode standar agar saran ejaan peramban saat mengetik esai di laptop tidak dianggap pelanggaran keluar layar.</li>
        <li><strong>Anti-Autofill (Commit ea5c444c):</strong> Proteksi <code>autocomplete="off"</code> ketat agar popup rekomendasi akun Google tidak menutupi soal.</li>
        <li><strong>Sinkronisasi Tinjau Acak (Commit 74d69bd3):</strong> Nomor urut soal dan label opsi acak sinkron konsisten antara lembar kerja dan tinjau.</li>
      </ul>
    </div>
  </div>

  <h2>BAB III: PANDUAN CHECKLIST SIMULASI INTERNAL TRAINER</h2>
  <table>
    <thead>
      <tr>
        <th style="width:25%;">Fitur Diuji</th>
        <th style="width:50%;">Langkah Verifikasi Lapangan</th>
        <th style="width:25%;">Hasil Diharapkan</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Halaman Tinjau</strong></td>
        <td>Buka ujian di HP layar sentuh &gt; tekan "Ke halaman tinjau".</td>
        <td>Tinjau tetap terbuka (tidak menutup sendiri).</td>
      </tr>
      <tr>
        <td><strong>Navigator Soal</strong></td>
        <td>Buka daftar nomor soal &gt; tekan cepat No. 4.</td>
        <td>Langsung ke No. 4 tanpa melompat ke nomor lain.</td>
      </tr>
      <tr>
        <td><strong>Transisi PG</strong></td>
        <td>Pilih jawaban A/B/C/D &gt; tekan "Berikutnya".</td>
        <td>Opsi di soal tujuan tidak terubah otomatis.</td>
      </tr>
      <tr>
        <td><strong>Esai iPhone</strong></td>
        <td>Ketik esai di Safari &gt; tekan tombol "Selesai mengetik".</td>
        <td>Keyboard tertutup, navigasi bawah terlihat rapi.</td>
      </tr>
      <tr>
        <td><strong>Grace Period Web</strong></td>
        <td>Ketik esai di laptop sambil klik/pindah kursor di kolom input.</td>
        <td>Tidak memicu alarm pelanggaran.</td>
      </tr>
    </tbody>
  </table>

  <div class="page-break"></div>

  <h2>BAB IV: PROTOKOL DARURAT SISWA NILAI 0 & SOP GANTI PERANGKAT</h2>
  <div class="case-container" style="border: 1.5px solid #ef4444;">
    <div class="case-header" style="background:#fef2f2; margin:-9px -11px 7px -11px; padding:6px 11px;">
      <span class="case-title" style="color:#b91c1c;">PANDUAN PEMULIHAN LEMBAR JAWABAN NILAI 0 (KASUS SISWA PINDAH GAWAI DI RUMAH)</span>
      <span class="badge badge-danger">SOP Resmi CTO</span>
    </div>
    <div class="case-body" style="display:block;">
      <p style="margin:0 0 4px 0;"><strong>Kronologi Insiden:</strong> Siswa selesai mengerjakan di HP lama di sekolah hingga waktu ujian habis. Karena belum tersubmit, di rumah siswa membuka ujian dari HP baru. Sistem mendeteksi <code>expires_at</code> lewat dan mengeksekusi auto-submit dari HP baru yang memori lokalnya kosong melompong $\rightarrow$ nilai terkirim 0!</p>
      
      <div style="background:#f0fdf4; border:1px solid #86efac; border-radius:4px; padding:6px 10px; margin-bottom:6px;">
        <strong style="color:#166534; font-size:8.5pt;">LANGKAH PEMULIHAN JAWABAN (JIKA HP LAMA MASIH ADA):</strong>
        <ol class="step-list" style="color:#14532d;">
          <li><strong>Guru Tambah Waktu Ujian:</strong> Mundurkan jam tutup (<code>close_at</code>) atau tambah durasi di kelas.</li>
          <li><strong>Guru Klik "Buka Ulang" (Reopen Submission):</strong> Nilai 0 dipindahkan ke <em>Tempat Sampah Submission</em> (aman 30 hari).</li>
          <li><strong>Guru Klik "Reset Perangkat":</strong> Untuk melepas ikatan ID perangkat.</li>
          <li><strong>Siswa Buka Ujian HANYA DARI HP LAMA:</strong> Sistem membaca kembali draf IndexedDB HP lama &gt; semua jawaban muncul utuh &gt; siswa masuk halaman Tinjau &gt; klik <strong>"Kirim lembar jawaban"</strong>. Nilai asli pulih 100%!</li>
        </ol>
      </div>

      <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:4px; padding:5px 8px; font-size:7.5pt;">
        <strong>PERBEDAAN UTAMA DUA TOMBOL PROKTOR:</strong><br>
        &bull; <code>Reset Perangkat</code>: Dipakai saat ujian <strong>sedang berjalan</strong> untuk izin ganti HP baru.<br>
        &bull; <code>Buka Ulang</code>: Dipakai saat ujian <strong>sudah terlanjur terkirim/selesai</strong> untuk membatalkan pengumpulan dan membuka hak pengerjaan kembali.
      </div>
    </div>
  </div>

  <h2>BAB V: TROUBLESHOOTING MODE TERKUNCI (ANDROID & IOS)</h2>

  <!-- Case Terkunci 1 -->
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">1. Android: Layar Merah "⛔ UJIAN TERKUNCI" & Alarm Sirine Meraung</span>
      <span class="badge badge-danger">Android BPE</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${img1}" alt="Android Layar Merah">
        <div class="media-caption">Gambar 5.1: Status lockout permanen</div>
      </div>
      <div class="case-desc">
        <p style="margin:0 0 3px 0;"><strong>Pemicu Alarm:</strong> Kehilangan fokus &gt; 1.5s (notifikasi WA, telepon, alarm, screen timeout kelamaan membaca soal, sematan layar terlepas).</p>
        <p style="margin:0 0 3px 0;"><strong>Password Ditolak:</strong> Karena password terikat pada ujian pertama, auto-kapitalisasi keyboard HP, atau password diubah di tengah jalan.</p>
        <div style="background:#dcfce7; border:1px solid #86efac; border-radius:4px; padding:5px 8px; font-size:7.5pt;">
          <strong style="color:#166534;">JURUS 10 DETIK (CLEAR DATA):</strong><br>
          Pengaturan HP &gt; Aplikasi &gt; Belajar Plus Exam &gt; <strong>Paksa Berhenti (Force Stop)</strong> &gt; Penyimpanan &gt; <strong>Hapus Data (Clear Data)</strong> &gt; Buka kembali. Alarm seketika mati.
        </div>
      </div>
    </div>
  </div>

  <!-- Case Terkunci 2 & 3 -->
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">2. iPhone: Error Assessment Mode & Terjebak di Layar SEB</span>
      <span class="badge badge-warning">iPhone SEB</span>
    </div>
    <div class="case-body" style="display:block;">
      <div class="video-chip">📹 Rujukan Video: VID_01_iPhone_SEB_Gagal_Assessment_Mode.mp4 & VID_03_iPhone_Terjebak_SEB_Wrong_Password.mp4</div>
      <ul class="step-list" style="margin:2px 0 0 0;">
        <li><strong>"Could not Start Assessment Mode":</strong> Matikan <strong>AssistiveTouch</strong> (tombol bulat melayang) di <em>Settings &gt; Accessibility &gt; Touch</em>, lalu <strong>Restart iPhone</strong>.</li>
        <li><strong>Terjebak di SEB & Password Keluar Salah:</strong> Lakukan <strong>Hard Restart iPhone</strong> (Tekan Vol Naik, Vol Turun, Tahan tombol Power samping 10 detik sampai muncul logo Apple ). Mulai ujian selalu dari <strong>Safari biasa</strong>.</li>
      </ul>
    </div>
  </div>

  <div class="page-break"></div>

  <h2>BAB VI: TROUBLESHOOTING MODE STANDAR (PERAMBAN WEB)</h2>

  <!-- Case Standar 1 & 2 -->
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">1. Tampilan CSS Rusak & Jawaban Mengantre ("Coba Kirim Lagi")</span>
      <span class="badge badge-info">Web Browser</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${img2}" alt="CSS Rusak">
        <div class="media-caption">Gambar 6.1: CSS gagal termuat</div>
      </div>
      <div class="case-desc">
        <div class="video-chip">📹 Rujukan Video: VID_02_Tampilan_CSS_Rusak_HTML_Mentah.mp4 & VID_04_Jawaban_Tertahan_Coba_Kirim_Lagi.mp4</div>
        <p style="margin:2px 0 3px 0;"><strong>CSS Rusak:</strong> Lakukan reload halaman peramban atau tethering sebentar ke hotspot guru.</p>
        <p style="margin:0 0 3px 0;"><strong>Jawaban Mengantre:</strong> Kepadatan Wi-Fi saat ratusan siswa serentak mengirimkan foto esai. Cukup tekan tombol <strong>"Coba kirim lagi"</strong> satu kali atau buka Beranda sekolah (<em>background outbox flush</em>).</p>
        <strong style="color:#b91c1c;">DILARANG KERAS:</strong> Jangan Logout, Jangan Clear Cache, Jangan Reset Sesi!
      </div>
    </div>
  </div>

  <!-- Case Standar 3: Expired No Receipt -->
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">2. Monitoring Analitik: Status "Expired No Receipt" (*expired_no_receipt*)</span>
      <span class="badge badge-info">Monitoring Analitik</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${img4}" alt="Expired No Receipt">
        <div class="media-caption">Gambar 6.2: Monitoring status penerimaan</div>
      </div>
      <div class="case-desc">
        <p style="margin:0 0 3px 0;"><strong>Akar Masalah:</strong> Timer browser HP dibekukan sistem operasi saat layar mati/sleep pada jam akhir ujian.</p>
        <p style="margin:0;"><strong>Solusi:</strong> Buka kembali browser di HP siswa dengan internet lancar. Timer lokal langsung mengeksekusi <strong>Auto-Submit seketika</strong> dan status berubah menjadi Selesai.</p>
      </div>
    </div>
  </div>

  <h2>BAB VII: PENGATURAN KELAS, BOBOT RAPOR & ANALITIK PROKTOR</h2>

  <!-- Admin 1: Kelas Nonaktif -->
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">1. Kelas Ujian Hilang dari Monitoring Analitik Pembelajaran</span>
      <span class="badge badge-warning">Aktivasi Kelas</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${img6}" alt="Kelas Muncul Kembali">
        <div class="media-caption">Gambar 7.1: Menu E-Learning &gt; Kelas</div>
      </div>
      <div class="case-desc">
        <p style="margin:0 0 3px 0;"><strong>Penyebab:</strong> Status kelas di basis data ter-set Nonaktif sehingga tersaring keluar dari monitor.</p>
        <p style="margin:0;"><strong>Solusi Cepat:</strong> Masuk menu <em>E-Learning &gt; Kelas &gt; cari kelas ujian &gt; klik titik tiga / ikon daya &gt; pilih Aktifkan</em>. Kembali ke Analitik dan klik Refresh.</p>
      </div>
    </div>
  </div>

  <!-- Admin 2: Bobot KKM -->
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">2. Nilai Akhir & Aktivitas Bernilai 0 di Tab Hasil Belajar</span>
      <span class="badge badge-warning">Pengaturan Rapor</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${img5}" alt="Bobot KKM Nilai 0">
        <div class="media-caption">Gambar 7.2: Kotak Atur Bobot & KKM</div>
      </div>
      <div class="case-desc">
        <p style="margin:0 0 3px 0;"><strong>Penyebab:</strong> Semester tersebut belum disetel komponen rapor (Bobot & KKM).</p>
        <p style="margin:0;"><strong>Solusi:</strong> Klik tombol <strong>"Buka"</strong> pada kotak <em>Atur Bobot & KKM</em> tepat di atas tabel &gt; centang aktivitas ujian &gt; tentukan bobot &gt; klik Simpan. Nilai seluruh siswa akan langsung terhitung otomatis.</p>
      </div>
    </div>
  </div>

  <!-- Admin 3: Menjodohkan -->
  <div class="case-container">
    <div class="case-header">
      <span class="case-title">3. Penyimpanan Kunci Soal Menjodohkan (Matching)</span>
      <span class="badge badge-info">Pembuatan Soal</span>
    </div>
    <div class="case-body" style="display:block;">
      <div class="video-chip">📹 Rujukan Video: VID_05_Bug_Simpan_Soal_Menjodohkan.mp4</div>
      <p style="margin:2px 0 0 0;">Pada pembuatan soal tipe menjodohkan, guru harus menekan tombol simpan <strong>per butir soal terlebih dahulu</strong> sebelum menekan tombol simpan massal seluruh aktivitas agar kunci jawaban tidak hilang.</p>
    </div>
  </div>

</body>
</html>`;

async function compileCleanPdfs() {
  console.log('Starting compilation with clean 2-column side-by-side design...');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const context = await browser.newContext();

  const tasks = [
    { title: 'Mode Standar', html: htmlStandar, pdfName: '01_TROUBLESHOOTING_ASAS_MODE_STANDAR.pdf', htmlName: '01_TROUBLESHOOTING_ASAS_MODE_STANDAR.html' },
    { title: 'Mode Terkunci', html: htmlTerkunci, pdfName: '02_TROUBLESHOOTING_ASAS_MODE_TERKUNCI.pdf', htmlName: '02_TROUBLESHOOTING_ASAS_MODE_TERKUNCI.html' },
    { title: 'Panduan Lengkap ASAS', html: htmlLengkap, pdfName: '03_PANDUAN_LENGKAP_TROUBLESHOOTING_ASAS_BELAJARPLUS.pdf', htmlName: '03_PANDUAN_LENGKAP_TROUBLESHOOTING_ASAS_BELAJARPLUS.html' },
    { title: 'Kartu Saku Pengawas 1 Lembar', html: htmlKartuSaku, pdfName: '04_KARTU_SAKU_DARURAT_PENGAWAS_1_LEMBAR.pdf', htmlName: '04_KARTU_SAKU_DARURAT_PENGAWAS_1_LEMBAR.html' }
  ];

  for (const t of tasks) {
    console.log(`Compiling: ${t.title}...`);
    const page = await context.newPage();
    fs.writeFileSync(path.join(outputDir, t.htmlName), t.html, 'utf8');
    await page.setContent(t.html, { waitUntil: 'networkidle' });
    const pdfPath = path.join(outputDir, t.pdfName);
    await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
      margin: { top: '8mm', bottom: '10mm', left: '8mm', right: '8mm' }
    });
    const s = fs.statSync(pdfPath);
    console.log(`✓ ${t.pdfName} (${s.size} bytes)`);
    await page.close();
  }

  await browser.close();
  console.log('Clean PDF generation finished successfully with Nilai 0 SOP & Recovery!');
}

compileCleanPdfs().catch(err => {
  console.error(err);
  process.exit(1);
});
