const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const docx = require('docx');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, ImageRun, WidthType, BorderStyle, AlignmentType } = docx;

function getBase64Img(filename) {
  const p = path.resolve('wa_grup_extracted', filename);
  if (fs.existsSync(p)) {
    const data = fs.readFileSync(p);
    return `data:image/jpeg;base64,${data.toString('base64')}`;
  }
  return '';
}

function getImgBuffer(filename) {
  const p = path.resolve('wa_grup_extracted', filename);
  if (fs.existsSync(p)) {
    return fs.readFileSync(p);
  }
  return null;
}

// 1. Generate Comprehensive HTML for PDF
function generateHTML() {
  const imgLock = getBase64Img('IMG-20261116-WA0010.jpg');
  const imgFouc = getBase64Img('IMG-20261116-WA0021.jpg');
  const imgGeo = getBase64Img('IMG-20261117-WA0010.jpg');
  const imgGps = getBase64Img('IMG-20261117-WA0046.jpg');
  const imgLocPerm = getBase64Img('IMG-20261120-WA0089.jpg');
  const imgAnalitik = getBase64Img('IMG-20261120-WA0079.jpg');
  const imgRombelFilter = getBase64Img('IMG-20261120-WA0074.jpg');
  const imgHasilBelajar0 = getBase64Img('IMG-20261117-WA0021.jpg');
  const imgRealmeNote = getBase64Img('IMG-20261120-WA0068.jpg');
  const imgBroken = getBase64Img('IMG-20261120-WA0067.jpg');
  const imgClassNonaktif = getBase64Img('IMG-20261120-WA0081.jpg');
  const imgClassAktif = getBase64Img('IMG-20261120-WA0080.jpg');

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>PANDUAN TROUBLESHOOTING ASAS BELAJARPLUS</title>
  <style>
    @page {
      size: A4;
      margin: 15mm 15mm 20mm 15mm;
      @bottom-right {
        content: counter(page);
      }
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #1e293b;
      line-height: 1.5;
      font-size: 11pt;
      margin: 0;
      padding: 0;
    }
    h1, h2, h3, h4 {
      color: #0f172a;
      margin-top: 1.2em;
      margin-bottom: 0.5em;
      font-weight: 700;
    }
    h1 {
      font-size: 20pt;
      color: #1e40af;
      text-align: center;
      margin-bottom: 4px;
    }
    .subtitle {
      text-align: center;
      font-size: 12pt;
      color: #64748b;
      margin-top: 0;
      margin-bottom: 25px;
      font-weight: 500;
    }
    .badge {
      display: inline-block;
      padding: 3px 8px;
      border-radius: 4px;
      font-size: 9pt;
      font-weight: 600;
      text-transform: uppercase;
    }
    .badge-danger { background: #fee2e2; color: #b91c1c; }
    .badge-warning { background: #fef3c7; color: #b45309; }
    .badge-success { background: #dcfce7; color: #15803d; }
    .badge-info { background: #e0f2fe; color: #0369a1; }
    
    .alert-box {
      border-left: 4px solid #3b82f6;
      background: #eff6ff;
      padding: 12px 16px;
      border-radius: 0 8px 8px 0;
      margin: 14px 0;
    }
    .alert-danger {
      border-left-color: #ef4444;
      background: #fef2f2;
    }
    .alert-warning {
      border-left-color: #f59e0b;
      background: #fffbeb;
    }
    .alert-success {
      border-left-color: #10b981;
      background: #f0fdf4;
    }
    .alert-title {
      font-weight: 700;
      font-size: 11pt;
      margin-bottom: 4px;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .alert-danger .alert-title { color: #b91c1c; }
    .alert-warning .alert-title { color: #b45309; }
    .alert-success .alert-title { color: #15803d; }
    .alert-box .alert-title { color: #1d4ed8; }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 15px 0;
      font-size: 9.5pt;
    }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 8px 10px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background-color: #f1f5f9;
      color: #0f172a;
      font-weight: 600;
    }
    tr:nth-child(even) td {
      background-color: #f8fafc;
    }

    .case-container {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 16px;
      margin-bottom: 20px;
      page-break-inside: avoid;
    }
    .case-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2px solid #f1f5f9;
      padding-bottom: 8px;
      margin-bottom: 12px;
    }
    .case-title {
      font-size: 13pt;
      font-weight: 700;
      color: #1e293b;
      margin: 0;
    }
    .case-body {
      display: flex;
      gap: 16px;
    }
    .case-media {
      flex: 0 0 240px;
      text-align: center;
    }
    .case-media img {
      max-width: 100%;
      height: auto;
      max-height: 380px;
      border-radius: 6px;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1);
      border: 1px solid #cbd5e1;
    }
    .case-media .media-caption {
      font-size: 8pt;
      color: #64748b;
      margin-top: 6px;
      font-style: italic;
    }
    .case-desc {
      flex: 1;
    }
    .video-card {
      background: #0f172a;
      color: #f8fafc;
      padding: 12px 16px;
      border-radius: 8px;
      margin: 10px 0;
      border-left: 4px solid #38bdf8;
    }
    .video-card-title {
      font-weight: 700;
      color: #38bdf8;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .step-list {
      padding-left: 20px;
      margin: 6px 0;
    }
    .step-list li {
      margin-bottom: 6px;
    }
    .page-break {
      page-break-after: always;
    }
  </style>
</head>
<body>

  <h1>PANDUAN TROUBLESHOOTING ASAS BELAJARPLUS</h1>
  <div class="subtitle">Buku Panduan Praktis Pengawas Ruangan, Proktor, dan Guru Mata Pelajaran<br>Dilengkapi Tangkapan Layar & Analisis Kasus Lapangan Nyata</div>

  <div class="alert-box alert-success">
    <div class="alert-title">🎯 TUJUAN DOKUMEN INI</div>
    Dokumen ini disusun sebagai pegangan cepat bagi Bapak/Ibu Guru dan Pengawas Ruang saat pelaksanaan <b>Asesmen Sumatif Akhir Semester (ASAS)</b> menggunakan platform BelajarPlus. Seluruh solusi yang dituliskan di sini telah teruji di lapangan pada simulasi serentak puluhan sekolah di Jawa Tengah.
  </div>

  <h2>1. SOP 5 MENIT SEBELUM UJIAN DIMULAI (PENCEGAHAN UTAMA)</h2>
  <p>Sebagian besar kendala teknis (layar terkunci dan alarm berbunyi) dapat dicegah 100% jika siswa melakukan pengaturan awal ini sebelum paket soal dibuka:</p>

  <table>
    <thead>
      <tr>
        <th style="width: 25%;">Pengaturan HP Siswa</th>
        <th style="width: 40%;">Langkah yang Harus Dilakukan Siswa</th>
        <th style="width: 35%;">Mengapa Wajib Dilakukan?</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>1. Waktu Tunggu Layar (Screen Timeout)</b></td>
        <td>Buka <i>Pengaturan HP &rarr; Tampilan &rarr; Waktu tunggu layar</i>, ubah menjadi <b>10 Menit atau 30 Menit</b>.</td>
        <td>Mencegah layar HP mati saat siswa sedang membaca soal panjang. Jika layar mati, aplikasi mendeteksi lepas fokus dan memicu layar terkunci.</td>
      </tr>
      <tr>
        <td><b>2. Mode Jangan Ganggu (DND)</b></td>
        <td>Tarik bilah atas HP, aktifkan <b>Mode Jangan Ganggu (Do Not Disturb)</b> atau Senyap Total.</td>
        <td>Mencegah notifikasi WhatsApp, panggilan masuk, atau alarm jam muncul yang dapat mengalihkan fokus aplikasi.</td>
      </tr>
      <tr>
        <td><b>3. Matikan Floating Window / Smart Sidebar</b></td>
        <td>Tutup fitur <i>Smart Sidebar</i> (bilah samping) pada HP Realme, Oppo, Xiaomi, atau Vivo.</td>
        <td>Fitur ini bisa membuka aplikasi lain / AI secara mengambang dan dapat memicu sistem keamanan integritas.</td>
      </tr>
      <tr>
        <td><b>4. Khusus Pengguna iPhone (iOS)</b></td>
        <td>Buka <i>Settings &rarr; Accessibility &rarr; Touch &rarr; AssistiveTouch</i>, ubah ke <b>OFF (Mati)</b>.</td>
        <td>Tombol bulat melayang (AssistiveTouch) bentrok dengan sistem keamanan Safe Exam Browser (AAC) Apple.</td>
      </tr>
    </tbody>
  </table>

  <div class="page-break"></div>

  <h2>2. MATRIKS KILAT TROUBLESHOOTING (1 LEMBAR CETAK CEPAT)</h2>
  <table>
    <thead>
      <tr>
        <th style="width: 20%;">Kendala / Gejala</th>
        <th style="width: 30%;">Akar Masalah</th>
        <th style="width: 50%;">Solusi Lapangan Cepat (1 Menit)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>⛔ Layar Merah "UJIAN TERKUNCI" + Sirine</b> (Android)</td>
        <td>Siswa keluar aplikasi, ada telepon/WA masuk, atau layar HP mati otomatis.</td>
        <td>Input password pengawas. <b>Periksa tombol Shift/Caps:</b> pastikan huruf pertama tidak terketik kapital otomatis (SHA-256 sensitif).</td>
      </tr>
      <tr>
        <td><b>"Password pengawas tidak cocok"</b> padahal merasa benar</td>
        <td>1. Keyboard HP auto-kapital.<br>2. Guru mengganti password di tengah ujian (HP mencache password lama).</td>
        <td>1. Coba ketik password lama.<br>2. <b>Jalur Cepat:</b> Buka <i>Pengaturan HP &rarr; Aplikasi &rarr; Belajar Plus Exam &rarr; Paksa Berhenti (Force Stop) &rarr; Hapus Data (Clear Data)</i>. Buka lagi, alarm hilang total.</td>
      </tr>
      <tr>
        <td><b>Baru buka aplikasi BPE mau login sesi 2 langsung bunyi alarm</b></td>
        <td>Status terkunci dari sesi ujian sebelumnya tersimpan di memori HP.</td>
        <td>Jalankan <b>Hapus Data (Clear Data)</b> aplikasi Belajar Plus Exam dari Pengaturan HP siswa.</td>
      </tr>
      <tr>
        <td><b>iPhone: "Could not Start Assessment Mode..."</b></td>
        <td>Sesi keamanan Apple (AAC) tersangkut atau AssistiveTouch aktif.</td>
        <td>1. Matikan AssistiveTouch di Pengaturan Aksesibilitas.<br>2. <b>Force Restart iPhone:</b> Tekan Vol Atas, Vol Bawah, lalu tahan tombol Power sampai logo Apple  muncul.</td>
      </tr>
      <tr>
        <td><b>iPhone SEB: "Wrong password!" saat tekan tombol daya [⏻]</b></td>
        <td>SEB mencache password saat pertama dibuka; keyboard auto-kapital.</td>
        <td>Ketik dengan huruf kecil semua. Jika buntu, lakukan Force Restart iPhone.</td>
      </tr>
      <tr>
        <td><b>Kirim Jawaban Macet di "Penyebab belum diketahui"</b> (Uraian/Foto)</td>
        <td>Jaringan padat saat submit serentak atau file foto kamera HP terlalu besar (4-8 MB).</td>
        <td><b>DILARANG LOGOUT / HAPUS DATA!</b> Jawaban aman di HP (IndexedDB). Sambungkan HP ke hotspot guru, tekan <i>"Coba kirim lagi"</i> atau buka Beranda BelajarPlus.</td>
      </tr>
      <tr>
        <td><b>Tampilan Berantakan / Logo Raksasa / FOUC</b></td>
        <td>Browser bawaan HP (Vivo/Xiaomi/UC) memblokir CSS dengan Ad-Blocker/Hemat Data.</td>
        <td><b>Wajib gunakan Google Chrome resmi terbaru.</b> Matikan Ad-Blocker dan tarik layar ke bawah untuk muat ulang.</td>
      </tr>
      <tr>
        <td><b>"Anda berada di luar area sekolah"</b> (Geofencing)</td>
        <td>GPS HP belum akurat atau radius sekolah di sistem terlalu sempit.</td>
        <td>1. Di HP siswa: Buka Google Maps sebentar agar GPS akurat.<br>2. Di Admin: Perbesar radius sekolah menjadi 300-500 meter.</td>
      </tr>
    </tbody>
  </table>

  <div class="page-break"></div>

  <h2>3. DETAIL KENDALA APLIKASI ANDROID (BELAJAR PLUS EXAM - BPE)</h2>

  <!-- Case 1: Layar Merah -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus 1: Layar Merah Terkunci & Password Pengawas Ditolak</h3>
      <span class="badge badge-danger">Android BPE</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgLock}" alt="Layar Merah Ujian Terkunci">
        <div class="media-caption">Foto Lapangan: Layar Terkunci Belajar Plus Exam</div>
      </div>
      <div class="case-desc">
        <div class="alert-box alert-danger">
          <div class="alert-title">Gejala di Layar</div>
          Layar berubah menjadi merah pekat dengan teks <b>"⛔ UJIAN TERKUNCI — Terdeteksi keluar dari aplikasi atau melepas sematan layar ujian"</b> diiringi bunyi sirine kencang. Saat dimasukkan password pengawas, muncul peringatan <b>"Password pengawas tidak cocok"</b>.
        </div>
        <b>Akar Masalah Teknis:</b>
        <ol class="step-list">
          <li><b>Auto-Kapital Keyboard HP:</b> Keyboard Android (Gboard/Samsung) otomatis mengaktifkan huruf kapital pada karakter pertama (contoh: terketik <code>Sman1gon</code> padahal password yang disetel guru adalah <code>sman1gon</code>). Enkripsi SHA-256 sangat sensitif huruf besar/kecil.</li>
          <li><b>Password Sempat Diubah Guru di Web:</b> Jika guru mengganti password saat ujian sudah berjalan, perangkat siswa yang terkunci lebih awal masih menyimpan hash password lama di memori HP.</li>
        </ol>
        <b>Langkah Penanganan Pengawas Ruang:</b>
        <ol class="step-list">
          <li><b>Langkah 1:</b> Ketik password pengawas dengan memastikan tombol Shift/Caps di keyboard HP mati (wajib huruf kecil semua).</li>
          <li><b>Langkah 2:</b> Jika gagal, coba ketikkan <b>password lama</b> yang digunakan sebelum perubahan terakhir.</li>
          <li><b>Langkah 3 (Solusi Paling Ampuh & Cepat Jika Alarm Terus Bunyi):</b>
            <br>&bull; Buka <b>Pengaturan HP (Settings) &rarr; Aplikasi &rarr; Belajar Plus Exam</b>.
            <br>&bull; Tekan tombol <b>Paksa Berhenti (Force Stop)</b> &rarr; sirine langsung mati seketika.
            <br>&bull; Masuk ke menu <b>Penyimpanan &rarr; Hapus Data (Clear Data)</b>.
            <br>&bull; Buka kembali Belajar Plus Exam. Aplikasi akan kembali segar (*fresh*), tanpa alarm, dan siswa bisa langsung memulai ujian.</li>
        </ol>
      </div>
    </div>
  </div>

  <!-- Case 2: Broken Image -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus 2: Gambar atau Diagram Soal Tidak Muncul (Ikon Gambar Rusak)</h3>
      <span class="badge badge-warning">Android & Web</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgBroken}" alt="Gambar Soal Rusak">
        <div class="media-caption">Foto Lapangan: Ikon Gambar Rusak pada Soal</div>
      </div>
      <div class="case-desc">
        <div class="alert-box alert-warning">
          <div class="alert-title">Gejala di Layar</div>
          Pada nomor soal yang memiliki ilustrasi/diagram, gambar tidak muncul dan hanya menyisakan nama file dan ikon patah/rusak (misal: <code>000341000...-Rudy_Hartono.jpg</code>).
        </div>
        <b>Akar Masalah:</b>
        <ol class="step-list">
          <li>Koneksi internet siswa sempat terputus saat aplikasi mencoba mengunduh file gambar soal.</li>
          <li>Gambar pada bank soal yang diunggah guru menggunakan link eksternal (bukan unggah berkas langsung) yang sudah kedaluwarsa atau terkena proteksi pemblokiran konten (mixed content HTTP).</li>
        </ol>
        <b>Langkah Penanganan:</b>
        <ol class="step-list">
          <li>Tarik layar ke bawah untuk memuat ulang halaman soal jika koneksi internet sudah normal.</li>
          <li>Jika seluruh siswa di ruangan tidak bisa melihat gambar pada nomor tersebut, pengawas ruangan dapat meminta konfirmasi guru mata pelajaran untuk mengumumkan deskripsi gambar di depan kelas.</li>
        </ol>
      </div>
    </div>
  </div>

  <div class="page-break"></div>

  <h2>4. DETAIL KENDALA iOS / iPHONE (SAFE EXAM BROWSER - SEB)</h2>

  <div class="video-card">
    <div class="video-card-title">📹 BUKTI VIDEO LAPANGAN: KENDALA SEB PADA iPHONE (VID-20261120-WA0096.mp4 & WA0094.mp4)</div>
    <p style="margin: 6px 0 0 0; font-size: 9.5pt;">Di beberapa sekolah (SMAN 1 Cipari, SMAN 2 Grabag), siswa pengguna iPhone mengalami gagal masuk SEB atau tidak bisa keluar dari layar SEB saat ujian selesai.</p>
  </div>

  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus iPhone 1: "Could not Start Assessment Mode..."</h3>
      <span class="badge badge-danger">iOS SEB</span>
    </div>
    <div class="case-desc">
      <div class="alert-box alert-danger">
        <div class="alert-title">Pesan Error di Layar iPhone</div>
        <i>"Could not Start Assessment Mode. Neither Automatic Assessment Configuration nor (Autonomous) Single App Mode are available on this device or activated in settings. Ask your exam support for an eligible exam environment. Sometimes also restarting the device might help."</i>
      </div>
      <b>Penyebab:</b>
      <ul class="step-list">
        <li>Sistem keamanan Apple (AAC) tersangkut karena aplikasi sebelumnya ditutup paksa.</li>
        <li>Fitur <b>AssistiveTouch</b> (tombol lingkaran melayang) di iPhone siswa dalam kondisi aktif. Apple iOS melarang mode asesmen berjalan jika ada overlay/tombol mengambang.</li>
      </ul>
      <b>Solusi Pasti:</b>
      <ol class="step-list">
        <li><b>Matikan AssistiveTouch:</b> Masuk ke <i>Settings &rarr; Accessibility &rarr; Touch &rarr; AssistiveTouch</i>, ubah menjadi OFF.</li>
        <li><b>Force Restart iPhone:</b>
          <br>1. Tekan dan lepas cepat tombol <b>Volume Naik (+)</b>.
          <br>2. Tekan dan lepas cepat tombol <b>Volume Turun (-)</b>.
          <br>3. Tekan dan tahan tombol <b>Power (Samping)</b> terus-menerus selama 10 detik sampai layar mati dan muncul logo Apple .
        </li>
      </ol>
    </div>
  </div>

  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus iPhone 2: "Wrong password!" Saat Keluar SEB</h3>
      <span class="badge badge-warning">iOS SEB</span>
    </div>
    <div class="case-desc">
      <div class="alert-box alert-warning">
        <div class="alert-title">Gejala</div>
        Siswa sudah selesai ujian dan pengawas menekan tombol daya merah <code>[⏻]</code> di pojok kanan bawah SEB, namun selalu ditolak dengan pesan <i>"Wrong password! Try again to enter the quit password"</i>.
      </div>
      <b>Penyebab & Solusi:</b>
      <ul class="step-list">
        <li>SEB membaca password dari file konfigurasi saat pertama kali dibuka. Jika guru mengubah password di tengah jalan, SEB tetap meminta password yang lama.</li>
        <li>Dialog bawaan iOS otomatis membuat huruf pertama kapital. Pastikan matikan tombol Shift pada keyboard.</li>
        <li>Jika darurat dan siswa sudah selesai, lakukan <b>Force Restart iPhone</b> untuk membebaskan layar.</li>
      </ul>
    </div>
  </div>

  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus iPhone 3: Terjebak di Layar Ujian Terkunci (Looping)</h3>
      <span class="badge badge-info">Alur Akses</span>
    </div>
    <div class="case-desc">
      <b>Alur yang Benar Memulai Ujian di iPhone:</b>
      <ol class="step-list">
        <li>Siswa <b>JANGAN</b> membuka aplikasi SEB secara langsung dari beranda HP.</li>
        <li>Buka browser <b>Safari</b> di iPhone, masuk ke portal sekolah (<code>https://[namasekolah].belajarplus.com</code>).</li>
        <li>Masuk ke Kelas Sekolah &rarr; pilih Aktivitas Ujian &rarr; klik tombol <b>"Mulai di Safe Exam Browser"</b>.</li>
        <li>Saat muncul pertanyaan <i>"Buka di Safe Exam Browser?"</i>, pilih <b>Buka</b>. Siswa akan langsung masuk ke halaman soal.</li>
      </ol>
    </div>
  </div>

  <div class="page-break"></div>

  <h2>5. DETAIL PENGIRIMAN JAWABAN & STATUS MONITORING ANALITIK</h2>

  <!-- Case Submit Stuck -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus Submit Uraian: Macet / Berputar di "Penyebab belum diketahui"</h3>
      <span class="badge badge-danger">Kritis</span>
    </div>
    <div class="case-desc">
      <div class="video-card">
        <div class="video-card-title">📹 KASUS NYATA SMAN 1 CANDIMULYO (VID-20261116-WA0034.mp4)</div>
        Sebanyak 12 siswa mengalami tombol submit berputar terus dengan tulisan <i>"Penyebab belum diketahui - Coba kirim lagi"</i> pada ujian uraian.
      </div>
      <div class="alert-box alert-danger">
        <div class="alert-title">⚠️ PANTANGAN SANGAT KERAS (HARAM DILAKUKAN):</div>
        <b>1. JANGAN LOGOUT</b> dari akun siswa.<br>
        <b>2. JANGAN HAPUS DATA / CACHE</b> aplikasi atau browser.<br>
        <b>3. JANGAN UNINSTALL</b> aplikasi BelajarPlus Exam.<br>
        <b>4. JANGAN RESET SESI</b> dari proktor jika siswa belum berganti perangkat!
      </div>
      <p><b>Fakta Teknis:</b> Seluruh jawaban siswa <b>100% AMAN di penyimpanan lokal HP (IndexedDB)</b>. Kendala terjadi karena foto kamera HP berukuran besar (4-8 MB/lembar) mengalami batas waktu (timeout) saat diunggah ke server secara bersamaan.</p>
      <b>Langkah Penyelamatan Cepat:</b>
      <ol class="step-list">
        <li>Hubungkan HP siswa ke koneksi yang lancar (tethering hotspot HP guru/pengawas), lalu klik tombol <b>"Coba kirim lagi"</b> satu kali.</li>
        <li>Jika jam pelajaran sudah habis, siswa boleh menekan tombol <b>"Ke dashboard"</b> dan boleh pulang/istirahat.</li>
        <li>Bawa HP siswa ke ruang proktor/ruang guru yang memiliki internet stabil. Cukup buka aplikasi BelajarPlus hingga masuk ke <b>Dashboard / Beranda</b> (tidak perlu buka soal lagi). Sistem akan menjalankan <b>pemindai antrean otomatis (outbox flush)</b> dan mengirimkan jawaban ke server dalam beberapa detik!</li>
      </ol>
    </div>
  </div>

  <!-- Case Analitik -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Pemantauan Proktor: Arti Status "Perlu Perhatian" di Analitik Pembelajaran</h3>
      <span class="badge badge-info">Menu Admin / Proktor</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgAnalitik}" alt="Analitik Pembelajaran">
        <div class="media-caption">Foto Lapangan: Analitik Pembelajaran SMA ISSUDA</div>
      </div>
      <div class="case-desc">
        <p>Pada menu <b>Analitik Pembelajaran</b>, daftar siswa dengan status <b>Perlu Perhatian</b> terbagi menjadi:</p>
        <ol class="step-list">
          <li><b><code>expired_no_receipt</code> (Waktu habis, penerimaan belum terkonfirmasi):</b>
            <br>Waktu pengerjaan siswa telah habis, tetapi paket jawaban belum sampai ke server (karena HP mati atau layar terkunci sebelum waktu habis).
            <br><i>Solusi:</i> Minta siswa buka kembali ujian di HP yang sama dengan internet aktif &rarr; jawaban otomatis tersubmit. Jika HP siswa mati total, proktor klik tombol <b>"Reset perangkat"</b> agar siswa bisa submit dari HP/PC lain.
          </li>
          <li><b><code>finalize_unconfirmed</code> (Finalisasi belum terkonfirmasi):</b>
            <br>Siswa sudah klik Selesai, tapi koneksi drop saat pengiriman.
            <br><i>Solusi:</i> Stabilkan internet HP siswa, buka kembali ujian, tekan "Coba kirim lagi".
          </li>
          <li><b><code>terminated</code> (Sesi dihentikan):</b>
            <br>Siswa melebihi batas toleransi pelanggaran (misal keluar aplikasi 3x). Jika akibat kendala teknis (ada telepon masuk), proktor klik tombol <b>"Reset perangkat"</b>.
          </li>
        </ol>
      </div>
    </div>
  </div>

  <div class="page-break"></div>

  <h2>6. DETAIL KENDALA PEMBATASAN LOKASI (GEOFENCING) & TAMPILAN (FOUC)</h2>

  <!-- Geofencing -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus Geofencing: "Anda berada di luar area sekolah"</h3>
      <span class="badge badge-danger">Lokasi</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgGeo}" alt="Luar Area Sekolah" style="max-height: 250px; margin-bottom: 8px;">
        <img src="${imgGps}" alt="GPS Kedaluwarsa" style="max-height: 250px;">
        <div class="media-caption">Foto Lapangan: SMAN 1 Tawangsari & Candimulyo</div>
      </div>
      <div class="case-desc">
        <div class="alert-box alert-danger">
          <div class="alert-title">Pesan Peringatan di Layar</div>
          <i>"Anda berada di luar area sekolah. Aktivitas hanya dapat dimulai di area sekolah"</i> atau <i>"Lokasi belum akurat atau sudah kedaluwarsa. Aktifkan GPS lalu coba lagi"</i>.
        </div>
        <b>Akar Masalah:</b>
        <ol class="step-list">
          <li>Akurasi GPS di HP siswa masih rendah (hanya membaca BTS seluler).</li>
          <li>Radius batas lokasi sekolah di pengaturan sistem terlalu sempit (misal disetel 100 meter dari ruang kantor guru, sehingga ruang kelas bagian belakang berada di luar radius).</li>
        </ol>
        <b>Solusi di HP Siswa:</b>
        <ol class="step-list">
          <li>Nyalakan GPS dengan mode <b>Akurasi Tinggi (Google Location Accuracy)</b>.</li>
          <li>Buka aplikasi <b>Google Maps</b> sebentar hingga titik biru tepat di lokasi sekolah tanpa lingkaran bayangan besar di sekelilingnya.</li>
          <li>Buka kembali BelajarPlus dan izinkan akses lokasi saat diminta oleh browser.</li>
        </ol>
        <b>Solusi di Admin / Proktor Sekolah:</b>
        <p>Buka menu <b>Master Data Sekolah &rarr; Pengaturan Lokasi</b>, perbesar radius toleransi sekolah menjadi <b>300 s.d. 500 meter</b> agar seluruh kelas terjangkau.</p>
      </div>
    </div>
  </div>

  <!-- FOUC / Tampilan Hancur -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus Tampilan Hancur: Logo Raksasa & Tombol Abu-abu (FOUC)</h3>
      <span class="badge badge-warning">Tampilan</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgFouc}" alt="Tampilan CSS Rusak">
        <div class="media-caption">Foto Lapangan: SMAN 1 Cipari / Candimulyo</div>
      </div>
      <div class="case-desc">
        <div class="alert-box alert-warning">
          <div class="alert-title">Gejala</div>
          Halaman ujian tampil acak-acakan: logo sekolah raksasa menutupi layar, font berubah menjadi Times New Roman, dan tombol pilihan jawaban berwarna abu-abu polos serta tidak berubah warna saat disentuh.
        </div>
        <b>Akar Masalah:</b>
        <p>Siswa menggunakan browser bawaan HP (Vivo Browser, Xiaomi Mi Browser, UC Browser, atau Phoenix Browser) yang mengaktifkan fitur <b>Ad-Blocker (Pemblokir Iklan)</b> atau <b>Mode Hemat Data (Lite Mode)</b>. Fitur ini salah mengenali file stylesheet (<code>styles.css</code>) aplikasi sebagai iklan dan memblokirnya.</p>
        <b>Solusi:</b>
        <ol class="step-list">
          <li><b>Wajib gunakan Google Chrome resmi.</b> Hindari pemakaian browser bawaan merek HP.</li>
          <li>Ketuk ikon tameng/gembok di bilah alamat, matikan pemblokir iklan untuk situs sekolah.</li>
          <li>Tarik layar ke bawah untuk memuat ulang halaman (*pull-to-refresh*).</li>
        </ol>
      </div>
    </div>
  </div>

  <div class="page-break"></div>

  <h2>7. PENGATURAN NILAI GURU & CATATAN PENGAWASAN KHUSUS (REALME/AI)</h2>

  <!-- Hasil Belajar 0 -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Guru Bingung: Nilai dan Aktivitas Bernilai 0 di Tab Hasil Belajar</h3>
      <span class="badge badge-info">Buku Nilai Guru</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgHasilBelajar0}" alt="Tab Hasil Belajar">
        <div class="media-caption">Foto Lapangan: Penjelasan Pak Ulumuddin MKP</div>
      </div>
      <div class="case-desc">
        <div class="alert-box alert-box">
          <div class="alert-title">Gejala</div>
          Siswa sudah selesai mengerjakan ujian, namun pada tab <b>Hasil Belajar</b> di detail kelas, kolom Aktivitas, Selesai, dan Nilai Akhir tetap menampilkan angka 0.
        </div>
        <b>Penjelasan Teknis:</b>
        <p>Data pengerjaan siswa <b>TIDAK HILANG</b>. Tab Hasil Belajar berfungsi sebagai buku rapor semester yang hanya menghitung aktivitas yang diberi bobot penilaian. Di atas tabel terdapat notifikasi: <i>"Semester ini belum punya pengaturan penilaian. Atur di Pengaturan &rarr; Penilaian"</i>.</p>
        <b>Cara Menampilkan Nilai:</b>
        <ol class="step-list">
          <li>Klik tombol <b>"Buka"</b> pada kotak banner <b>Atur Bobot & KKM</b> di atas tabel nilai.</li>
          <li>Centang aktivitas asesmen/ujian yang ingin dimasukkan ke dalam nilai semester.</li>
          <li>Masukkan nilai batas KKM dan bobot persentasenya, lalu klik <b>Simpan Pengaturan</b>.</li>
          <li>Tabel nilai seluruh siswa akan langsung terhitung dan muncul otomatis!</li>
        </ol>
      </div>
    </div>
  </div>

  <!-- Catatan Realme & AI -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Penting bagi Pengawas: Potensi Kecurangan Fitur Mengambang (HP Realme)</h3>
      <span class="badge badge-danger">Integritas Ujian</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgRealmeNote}" alt="Catatan Realme Floating Window">
        <div class="media-caption">Foto Lapangan: Catatan Tim Trainer Lapangan</div>
      </div>
      <div class="case-desc">
        <div class="alert-box alert-danger">
          <div class="alert-title">Temuan Lapangan Pengawas</div>
          <i>"Bagi siswa yang menggunakan HP merk Realme masih bisa di mode mengambang sehingga masih bisa buka tab lain / AI tanpa terdeteksi pelanggaran."</i>
        </div>
        <b>Penjelasan & Langkah Pengawasan Ruang:</b>
        <p>Sistem operasi bawaan HP Realme (Realme UI) dan beberapa tipe Oppo/Xiaomi memiliki fitur <b>Floating Window / Smart Sidebar</b> yang memungkinkan aplikasi browser atau asisten AI dibuka dalam jendela kecil mengambang di atas aplikasi ujian tanpa melepaskan fokus utama secara langsung.</p>
        <b>Tindakan Wajib Pengawas Ruang:</b>
        <ol class="step-list">
          <li>Lakukan pengawasan visual berkala pada layar HP siswa dari arah belakang atau samping.</li>
          <li>Sebelum ujian dimulai, instruksikan seluruh siswa untuk mematikan fitur <b>Smart Sidebar / Bilah Cerdas Mengambang</b> melalui menu <i>Pengaturan HP &rarr; Fitur Khusus &rarr; Bilah Samping Cerdas (Smart Sidebar) &rarr; OFF</i>.</li>
          <li>Jika terlihat ada jendela mengambang aktif di layar siswa, berikan teguran langsung dan catat sebagai pelanggaran tata tertib ruangan.</li>
        </ol>
      </div>
    </div>
  </div>

  <div class="alert-box alert-success" style="margin-top: 30px;">
    <div class="alert-title">📌 KESIMPULAN & PESAN UNTUK SELURUH PENGAWAS</div>
    Semua sistem BelajarPlus dirancang dengan perlindungan data berlapis (<i>local-first</i>). Jika terjadi kendala jaringan atau teknis di ruangan, kuncinya adalah <b>TETAP TENANG, JANGAN LOGOUT, dan JANGAN HAPUS DATA</b>. Lembar jawaban anak-anak selalu tersimpan aman. Selamat bertugas mendampingi Asesmen Sumatif Akhir Semester!
  </div>

</body>
</html>`;
}

// 2. Generate PDF via Playwright
async function buildPDF() {
  console.log('Building HTML...');
  const htmlContent = generateHTML();
  fs.writeFileSync('PANDUAN_TROUBLESHOOTING_ASAS_GURU_PENGAWAS.html', htmlContent);

  console.log('Rendering PDF via msedge...');
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage();
  await page.setContent(htmlContent, { waitUntil: 'load' });
  await page.pdf({
    path: 'PANDUAN_TROUBLESHOOTING_ASAS_GURU_PENGAWAS.pdf',
    format: 'A4',
    margin: { top: '15mm', bottom: '15mm', left: '12mm', right: '12mm' },
    printBackground: true
  });
  await browser.close();
  console.log('PDF generated OK: PANDUAN_TROUBLESHOOTING_ASAS_GURU_PENGAWAS.pdf');
}

// 3. Generate Native DOCX with docx library
async function buildDOCX() {
  console.log('Building Word Document (.docx)...');

  function makeHeader(text, level = HeadingLevel.HEADING_1) {
    return new Paragraph({
      text: text,
      heading: level,
      spacing: { before: 240, after: 120 }
    });
  }

  function makePara(text, bold = false) {
    return new Paragraph({
      children: [new TextRun({ text: text, bold: bold, font: 'Calibri', size: 22 })],
      spacing: { after: 100 }
    });
  }

  function makeBullet(text, boldPrefix = '') {
    const children = [];
    if (boldPrefix) children.push(new TextRun({ text: boldPrefix, bold: true, font: 'Calibri', size: 22 }));
    children.push(new TextRun({ text: text, font: 'Calibri', size: 22 }));
    return new Paragraph({
      children: children,
      bullet: { level: 0 },
      spacing: { after: 60 }
    });
  }

  function makeImage(filename, width = 240, height = 360) {
    const buf = getImgBuffer(filename);
    if (!buf) return new Paragraph({ text: `[Gambar ${filename} tidak ditemukan]` });
    return new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new ImageRun({
          data: buf,
          transformation: { width: width, height: height }
        })
      ],
      spacing: { before: 120, after: 120 }
    });
  }

  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        new Paragraph({
          text: 'PANDUAN TROUBLESHOOTING ASAS BELAJARPLUS',
          heading: HeadingLevel.TITLE,
          alignment: AlignmentType.CENTER,
          spacing: { after: 60 }
        }),
        new Paragraph({
          text: 'Buku Saku Praktis Pengawas Ruang, Proktor, dan Guru Mata Pelajaran\nDilengkapi Tangkapan Layar & Analisis Kasus Lapangan Nyata',
          alignment: AlignmentType.CENTER,
          spacing: { after: 300 }
        }),

        makeHeader('1. SOP 5 MENIT SEBELUM UJIAN MULAI (PENCEGAHAN UTAMA)', HeadingLevel.HEADING_1),
        makePara('Sebagian besar kendala teknis (layar terkunci dan alarm berbunyi) dapat dicegah 100% jika siswa melakukan pengaturan awal ini sebelum paket soal dibuka:'),
        makeBullet(' Buka Pengaturan HP > Tampilan > Waktu tunggu layar, ubah menjadi 10 Menit atau 30 Menit agar layar tidak mati saat membaca.', '1. Screen Timeout:'),
        makeBullet(' Tarik bilah atas HP, aktifkan Mode Jangan Ganggu (DND) atau Senyap agar notifikasi WA atau telepon tidak memicu kunci.', '2. Mode Jangan Ganggu:'),
        makeBullet(' Matikan fitur Smart Sidebar / Bilah Samping pada HP Realme, Oppo, Xiaomi agar tidak memicu deteksi integritas.', '3. Matikan Floating Sidebar:'),
        makeBullet(' Buka Settings > Accessibility > Touch > AssistiveTouch > Ubah ke OFF (bentrok dengan mode SEB Apple).', '4. Khusus iPhone:'),

        makeHeader('2. DETAIL KENDALA APLIKASI ANDROID (BELAJAR PLUS EXAM - BPE)', HeadingLevel.HEADING_1),
        makeHeader('Kasus 1: Layar Merah Terkunci & Password Ditolak', HeadingLevel.HEADING_2),
        makePara('Gejala: Layar berubah menjadi merah pekat bertuliskan "⛔ UJIAN TERKUNCI" dengan sirine kencang. Saat dimasukkan password pengawas, muncul "Password pengawas tidak cocok".'),
        makeImage('IMG-20261116-WA0010.jpg', 220, 390),
        makeBullet(' Keyboard Android (Gboard/Samsung) otomatis mengaktifkan huruf kapital pertama (misal: terketik Sman1gon bukan sman1gon). SHA-256 sensitif.', 'Akar Masalah 1:'),
        makeBullet(' Jika guru sempat mengganti password saat ujian berjalan, HP siswa yang terkunci duluan masih mencache password lama.', 'Akar Masalah 2:'),
        makeBullet(' Masukkan password dengan huruf kecil semua (matikan Shift pada keyboard HP siswa).', 'Solusi 1:'),
        makeBullet(' Jika gagal, gunakan password lama sebelum diubah oleh guru.', 'Solusi 2:'),
        makeBullet(' Buka Pengaturan HP > Aplikasi > Belajar Plus Exam > Paksa Berhenti (Force Stop) > Penyimpanan > Hapus Data (Clear Data). Buka lagi aplikasi, status terkunci hilang total dan alarm langsung mati!', 'Solusi Pamungkas:'),

        makeHeader('Kasus 2: Gambar atau Diagram Soal Tidak Muncul', HeadingLevel.HEADING_2),
        makePara('Gejala: Soal yang berisi gambar hanya menampilkan ikon patah/rusak dan nama file.'),
        makeImage('IMG-20261120-WA0067.jpg', 220, 390),
        makeBullet(' Koneksi internet siswa sempat drop saat memuat file gambar, atau guru memakai link luar yang terblokir.', 'Penyebab:'),
        makeBullet(' Tarik layar ke bawah untuk reload. Jika semua siswa mengalami hal sama, pengawas konfirmasi guru pengampu untuk umumkan isi gambar di kelas.', 'Solusi:'),

        makeHeader('3. DETAIL KENDALA iOS / iPHONE (SAFE EXAM BROWSER - SEB)', HeadingLevel.HEADING_1),
        makeHeader('Kasus iPhone 1: "Could not Start Assessment Mode..."', HeadingLevel.HEADING_2),
        makePara('Gejala: iPhone menampilkan peringatan bahwa AAC (Automatic Assessment Configuration) tidak dapat dimulai.'),
        makeBullet(' Sesi AAC sebelumnya tersangkut atau tombol AssistiveTouch (tombol melayang) aktif.', 'Penyebab:'),
        makeBullet(' Matikan AssistiveTouch di Settings > Accessibility > Touch > AssistiveTouch.', 'Solusi 1:'),
        makeBullet(' Tekan Vol Atas, Vol Bawah, lalu tahan tombol Power sampai logo Apple  muncul.', 'Solusi 2 (Force Restart):'),

        makeHeader('Kasus iPhone 2: "Wrong Password" Saat Keluar SEB', HeadingLevel.HEADING_2),
        makePara('Gejala: Pengawas menekan tombol daya merah [⏻] di pojok kanan bawah SEB, tapi ditolak dengan pesan "Wrong password!".'),
        makeBullet(' SEB mencache password saat pertama dibuka. Masukkan password lama dan pastikan huruf kecil semua. Jika buntu, lakukan Force Restart iPhone.', 'Solusi:'),

        makeHeader('Kasus iPhone 3: Alur Akses Ujian yang Benar di iPhone', HeadingLevel.HEADING_2),
        makeBullet(' Buka browser Safari biasa (JANGAN buka aplikasi SEB langsung).', 'Langkah 1:'),
        makeBullet(' Masuk ke portal sekolah dan login akun siswa.', 'Langkah 2:'),
        makeBullet(' Buka Kelas Sekolah > pilih Aktivitas Ujian > klik "Mulai di Safe Exam Browser" > pilih "Buka".', 'Langkah 3:'),

        makeHeader('4. DETAIL PENGIRIMAN JAWABAN & MONITORING ANALITIK', HeadingLevel.HEADING_1),
        makeHeader('Kasus Submit Macet di "Penyebab belum diketahui" (Uraian/Foto)', HeadingLevel.HEADING_2),
        makePara('PANTANGAN HARAM: JANGAN logout, JANGAN hapus data, JANGAN uninstall, JANGAN reset sesi siswa!'),
        makePara('Jawaban siswa 100% AMAN di penyimpanan lokal HP (IndexedDB). Keterlambatan terjadi karena antrean submit serentak atau foto kamera berukuran besar (4-8 MB/foto).'),
        makeBullet(' Sambungkan HP ke hotspot guru, tekan "Coba kirim lagi" satu kali.', 'Solusi 1:'),
        makeBullet(' Siswa boleh klik "Ke dashboard" dan pulang/istirahat. Bawa HP ke ruang proktor dengan WiFi stabil, buka Beranda BelajarPlus. Sistem otomatis mengirimkan antrean ke server (auto-flush).', 'Solusi 2:'),

        makeHeader('Pemantauan Analitik Pembelajaran (Proktor)', HeadingLevel.HEADING_2),
        makeImage('IMG-20261120-WA0079.jpg', 360, 240),
        makeBullet(' expired_no_receipt: Waktu habis saat HP tertutup/mati. Minta siswa buka ujian di HP yang sama agar auto-submit jalan. Jika HP mati, klik [Reset perangkat].', 'Status 1:'),
        makeBullet(' finalize_unconfirmed: Putus sinyal saat kirim. Hubungkan WiFi stabil, tekan "Coba kirim lagi".', 'Status 2:'),
        makeBullet(' terminated: Pelanggaran > batas. Jika kendala teknis, klik [Reset perangkat].', 'Status 3:'),

        makeHeader('5. PEMBATASAN LOKASI (GEOFENCING) & TAMPILAN RUSAK (FOUC)', HeadingLevel.HEADING_1),
        makeHeader('Kasus Geofencing: "Anda berada di luar area sekolah"', HeadingLevel.HEADING_2),
        makeImage('IMG-20261117-WA0010.jpg', 220, 390),
        makeBullet(' Buka Google Maps sebentar agar GPS akurat, lalu izinkan akses lokasi di browser/BPE.', 'Solusi HP Siswa:'),
        makeBullet(' Buka Master Data Sekolah > Pengaturan Lokasi, perbesar radius sekolah menjadi 300 s.d. 500 meter.', 'Solusi Admin:'),

        makeHeader('Kasus Tampilan Hancur (FOUC / Logo Raksasa)', HeadingLevel.HEADING_2),
        makeImage('IMG-20261116-WA0021.jpg', 220, 390),
        makeBullet(' Siswa memakai browser bawaan (Vivo/Xiaomi/UC) dengan Ad-Blocker/Hemat Data aktif.', 'Penyebab:'),
        makeBullet(' Wajib gunakan Google Chrome resmi terbaru dan matikan fitur pemblokir iklan.', 'Solusi:'),

        makeHeader('6. PENGATURAN NILAI GURU & CATATAN PENGAWASAN KHUSUS', HeadingLevel.HEADING_1),
        makeHeader('Nilai dan Aktivitas Tampil 0 di Tab Hasil Belajar', HeadingLevel.HEADING_2),
        makeImage('IMG-20261117-WA0021.jpg', 340, 200),
        makeBullet(' Klik tombol "Buka" pada banner Atur Bobot & KKM di atas tabel nilai > centang asesmen > isi KKM & bobot > Simpan. Nilai akan langsung muncul.', 'Solusi:'),

        makeHeader('Penting bagi Pengawas: Potensi Kecurangan Fitur Mengambang (HP Realme)', HeadingLevel.HEADING_2),
        makeImage('IMG-20261120-WA0068.jpg', 340, 170),
        makeBullet(' HP Realme/Oppo/Xiaomi memiliki fitur Smart Sidebar / Floating Window yang bisa membuka tab browser/AI secara mengambang.', 'Temuan:'),
        makeBullet(' Pengawas ruang wajib melakukan inspeksi visual berkala dan menginstruksikan siswa mematikan Bilah Samping Cerdas sebelum ujian.', 'Tindakan:'),

        new Paragraph({
          text: '\nKESIMPULAN: Jangan panik saat ada kendala di ruangan. Jawaban siswa selalu tersimpan aman di perangkat secara local-first. Selamat bertugas!',
          spacing: { before: 200 }
        })
      ]
    }]
  });

  const buf = await Packer.toBuffer(doc);
  fs.writeFileSync('PANDUAN_TROUBLESHOOTING_ASAS_GURU_PENGAWAS.docx', buf);
  console.log('DOCX generated OK: PANDUAN_TROUBLESHOOTING_ASAS_GURU_PENGAWAS.docx, size:', buf.length);
}

async function main() {
  await buildPDF();
  await buildDOCX();

  // Copy to Google Drive
  const driveDir = 'G:\\My Drive\\Trainer\\B+';
  if (fs.existsSync(driveDir)) {
    console.log('Copying to Google Drive...');
    fs.copyFileSync('PANDUAN_TROUBLESHOOTING_ASAS_GURU_PENGAWAS.pdf', path.join(driveDir, 'PANDUAN_TROUBLESHOOTING_ASAS_GURU_PENGAWAS.pdf'));
    fs.copyFileSync('PANDUAN_TROUBLESHOOTING_ASAS_GURU_PENGAWAS.docx', path.join(driveDir, 'PANDUAN_TROUBLESHOOTING_ASAS_GURU_PENGAWAS.docx'));
    fs.copyFileSync('PANDUAN_TROUBLESHOOTING_ASAS_GURU_PENGAWAS.html', path.join(driveDir, 'PANDUAN_TROUBLESHOOTING_ASAS_GURU_PENGAWAS.html'));
    console.log('Successfully copied all files to Google Drive!');
  }
}

main().catch(err => {
  console.error('Build error:', err);
  process.exit(1);
});

