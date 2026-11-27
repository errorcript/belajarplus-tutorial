const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const docx = require('docx');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, ImageRun, WidthType, BorderStyle, AlignmentType } = docx;

// Target folders
const localTargetDir = path.resolve('PANDUAN_ASAS_BELAJARPLUS');
const driveTargetDir = 'G:\\My Drive\\Trainer\\B+\\PANDUAN_ASAS_BELAJARPLUS';

if (!fs.existsSync(localTargetDir)) fs.mkdirSync(localTargetDir, { recursive: true });
if (!fs.existsSync(driveTargetDir)) {
  try { fs.mkdirSync(driveTargetDir, { recursive: true }); } catch (e) {}
}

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
  if (fs.existsSync(p)) return fs.readFileSync(p);
  return null;
}

const images = {
  lock: getBase64Img('IMG-20261116-WA0010.jpg'),
  fouc: getBase64Img('IMG-20261116-WA0021.jpg'),
  geo: getBase64Img('IMG-20261117-WA0010.jpg'),
  gps: getBase64Img('IMG-20261117-WA0046.jpg'),
  analitik: getBase64Img('IMG-20261120-WA0079.jpg'),
  hasil0: getBase64Img('IMG-20261117-WA0021.jpg'),
  realme: getBase64Img('IMG-20261120-WA0068.jpg'),
  broken: getBase64Img('IMG-20261120-WA0067.jpg'),
  rombel: getBase64Img('IMG-20261120-WA0074.jpg')
};

// ==========================================
// 1. HTML GENERATORS
// ==========================================

function baseStyles() {
  return `
    @page { size: A4; margin: 15mm 15mm 20mm 15mm; @bottom-right { content: counter(page); } }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: #1e293b; line-height: 1.5; font-size: 10.5pt; margin: 0; padding: 0; }
    h1 { font-size: 19pt; color: #1e40af; text-align: center; margin-bottom: 4px; margin-top: 0.5em; }
    .subtitle { text-align: center; font-size: 11pt; color: #64748b; margin-top: 0; margin-bottom: 20px; font-weight: 500; }
    .badge { display: inline-block; padding: 3px 8px; border-radius: 4px; font-size: 8.5pt; font-weight: 600; text-transform: uppercase; }
    .badge-primary { background: #dbeafe; color: #1e40af; }
    .badge-danger { background: #fee2e2; color: #b91c1c; }
    .badge-warning { background: #fef3c7; color: #b45309; }
    .badge-success { background: #dcfce7; color: #15803d; }
    .badge-dark { background: #0f172a; color: #f8fafc; }
    
    .alert-box { border-left: 4px solid #3b82f6; background: #eff6ff; padding: 10px 14px; border-radius: 0 8px 8px 0; margin: 12px 0; }
    .alert-danger { border-left-color: #ef4444; background: #fef2f2; }
    .alert-warning { border-left-color: #f59e0b; background: #fffbeb; }
    .alert-success { border-left-color: #10b981; background: #f0fdf4; }
    .alert-title { font-weight: 700; font-size: 10.5pt; margin-bottom: 4px; display: flex; align-items: center; gap: 6px; }
    .alert-danger .alert-title { color: #b91c1c; }
    .alert-warning .alert-title { color: #b45309; }
    .alert-success .alert-title { color: #15803d; }
    .alert-box .alert-title { color: #1d4ed8; }

    table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 9pt; }
    th, td { border: 1px solid #cbd5e1; padding: 7px 9px; text-align: left; vertical-align: top; }
    th { background-color: #f1f5f9; color: #0f172a; font-weight: 600; }
    tr:nth-child(even) td { background-color: #f8fafc; }

    .case-container { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px; margin-bottom: 16px; page-break-inside: avoid; }
    .case-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #f1f5f9; padding-bottom: 6px; margin-bottom: 10px; }
    .case-title { font-size: 12pt; font-weight: 700; color: #1e293b; margin: 0; }
    .case-body { display: flex; gap: 14px; }
    .case-media { flex: 0 0 210px; text-align: center; }
    .case-media img { max-width: 100%; height: auto; max-height: 320px; border-radius: 6px; border: 1px solid #cbd5e1; box-shadow: 0 2px 4px rgba(0,0,0,0.08); }
    .case-media .media-caption { font-size: 7.5pt; color: #64748b; margin-top: 5px; font-style: italic; }
    .case-desc { flex: 1; }
    .step-list { padding-left: 18px; margin: 5px 0; }
    .step-list li { margin-bottom: 5px; }
    .page-break { page-break-after: always; }
  `;
}

// HTML: MODE STANDAR
function getHTMLModeStandar() {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>PANDUAN ASAS - KHUSUS MODE STANDAR</title>
  <style>${baseStyles()}</style>
</head>
<body>
  <h1>PANDUAN ASAS — KHUSUS MODE STANDAR</h1>
  <div class="subtitle">Buku Panduan Pengawas Ruang & Proktor: Ujian Berbasis Web Browser Biasa<br><b>Platform BelajarPlus &bull; Tahun Ajaran 2026/2027</b></div>

  <div class="alert-box alert-box">
    <div class="alert-title">🌐 DEFINISI & KARAKTERISTIK MODE STANDAR</div>
    <b>Mode Standar</b> adalah mode pengerjaan ujian yang berjalan di peramban web biasa (Google Chrome di Android/Laptop/PC, atau Safari di iPhone/iPad) <b>tanpa mewajibkan aplikasi Kiosk khusus</b> (Belajar Plus Exam / Safe Exam Browser). Mode ini memberikan fleksibilitas tinggi bagi sekolah yang menggunakan perangkat beragam, namun pengawasan integritas dilakukan via pemantauan tab peramban dan pengawasan visual ruangan.
  </div>

  <h2>1. ATURAN PENGAWASAN & PERILAKU DI MODE STANDAR</h2>
  <table>
    <thead>
      <tr>
        <th style="width: 25%;">Tindakan Siswa</th>
        <th style="width: 35%;">Respon Sistem BelajarPlus</th>
        <th style="width: 40%;">Tindakan Pengawas Ruangan</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>Pindah Tab / Buka Aplikasi Lain</b></td>
        <td>Tercatat sebagai <b>1 Pelanggaran</b> di rekaman analitik pengerjaan siswa.</td>
        <td>Pengawas akan melihat counter pelanggaran bertambah. Berikan teguran lisan.</td>
      </tr>
      <tr>
        <td><b>Klik / Geser Mouse di Luar Halaman (< 1 Detik)</b></td>
        <td><b>Aman (Tidak dihitung pelanggaran).</b> Sistem memiliki toleransi &lt; 1 detik untuk klik scrollbar atau gestur trackpad laptop.</td>
        <td>Tidak perlu tindakan jika tidak sengaja menggeser kursor.</td>
      </tr>
      <tr>
        <td><b>Unggah Foto Lembar Jawaban Uraian</b></td>
        <td><b>Aman (Diberi toleransi waktu 3 menit).</b> Saat siswa memilih file atau mengambil foto, sistem tidak mencatat pelanggaran.</td>
        <td>Pastikan siswa segera kembali ke halaman soal setelah foto terambil.</td>
      </tr>
      <tr>
        <td><b>iPhone / iPad (Safari)</b></td>
        <td><b>Penting:</b> iOS akan menjeda JavaScript saat layar mati atau ganti tab. Auto-submit bisa tertunda jika waktu habis saat layar mati.</td>
        <td>Wajib minta siswa iPhone untuk tidak mengunci layar HP selama ujian berjalan.</td>
      </tr>
    </tbody>
  </table>

  <h2>2. SOP WAJIB SEBELUM UJIAN MODE STANDAR DIMULAI</h2>
  <ol class="step-list">
    <li><b>Wajib Pakai Google Chrome Resmi:</b> Instruksikan seluruh siswa Android dan Laptop untuk membuka portal melalui <b>Google Chrome resmi terbaru</b>. Dilarang menggunakan browser bawaan HP (Vivo Browser, Xiaomi Mi Browser, UC Browser, atau Opera Mini).</li>
    <li><b>Atur Waktu Tunggu Layar (Screen Timeout):</b> Ubah ke <b>10 Menit s.d. 30 Menit</b> agar layar tidak mati saat membaca teks soal panjang.</li>
    <li><b>Aktifkan Mode Jangan Ganggu (DND):</b> Agar notifikasi chat dan panggilan masuk tidak mengganggu fokus layar.</li>
    <li><b>Matikan Fitur Bilah Samping / Floating Window:</b> Terutama bagi pengguna HP Realme, Oppo, dan Xiaomi (lihat Bagian 4).</li>
  </ol>

  <div class="page-break"></div>

  <h2>3. TROUBLESHOOTING KENDALA DI MODE STANDAR</h2>

  <!-- Case FOUC -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus 1: Tampilan Rusak / Logo Raksasa / Tombol Tidak Berwarna (FOUC)</h3>
      <span class="badge badge-warning">Tampilan</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${images.fouc}" alt="Tampilan Rusak">
        <div class="media-caption">Foto: Tampilan CSS gagal muat di browser HP</div>
      </div>
      <div class="case-desc">
        <div class="alert-box alert-warning">
          <div class="alert-title">Gejala</div>
          Halaman ujian terbuka tetapi layout berantakan: logo sekolah raksasa memenuhi layar, font Times New Roman, dan tombol pilihan jawaban berwarna abu-abu polos tidak merespons.
        </div>
        <b>Penyebab:</b>
        <p>Siswa menggunakan browser bawaan merek HP yang mengaktifkan fitur <b>Ad-Blocker (Pemblokir Iklan)</b> atau <b>Mode Hemat Data (Data Saver)</b> yang memblokir berkas tampilan (<code>styles.css</code>).</p>
        <b>Solusi Cepat:</b>
        <ol class="step-list">
          <li>Salin alamat ujian, buka menggunakan <b>Google Chrome</b> resmi.</li>
          <li>Jika sudah di Chrome: matikan mode hemat data atau matikan Ad-Blocker, lalu tarik layar dari atas ke bawah untuk muat ulang (*pull-to-refresh*).</li>
        </ol>
      </div>
    </div>
  </div>

  <!-- Case Geofencing -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus 2: "Anda berada di luar area sekolah" / GPS Kedaluwarsa</h3>
      <span class="badge badge-danger">Lokasi</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${images.geo}" alt="Luar Area Sekolah" style="max-height: 180px; margin-bottom: 6px;">
        <img src="${images.gps}" alt="GPS Belum Akurat" style="max-height: 180px;">
        <div class="media-caption">Foto: Notifikasi batas lokasi di HP siswa</div>
      </div>
      <div class="case-desc">
        <div class="alert-box alert-danger">
          <div class="alert-title">Gejala</div>
          Muncul notifikasi merah: <i>"Anda berada di luar area sekolah"</i> atau <i>"Lokasi belum akurat atau sudah kedaluwarsa. Aktifkan GPS lalu coba lagi"</i>.
        </div>
        <b>Langkah Penanganan:</b>
        <ol class="step-list">
          <li><b>Di HP Siswa:</b> Aktifkan GPS (Lokasi). Buka aplikasi <b>Google Maps</b> selama 5–10 detik hingga titik biru mengunci posisi dengan akurat.</li>
          <li>Buka kembali browser Chrome, pastikan klik <b>"Izinkan" (Allow)</b> saat peramban meminta izin akses lokasi.</li>
          <li><b>Di Sisi Proktor/Admin:</b> Jika banyak siswa di ruang kelas belakang terkena notifikasi ini, buka menu <i>Master Data Sekolah &rarr; Pengaturan Lokasi</i>, lalu perlebar radius toleransi menjadi <b>300 s.d. 500 meter</b>.</li>
        </ol>
      </div>
    </div>
  </div>

  <!-- Case Submit Stuck -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus 3: Kirim Jawaban Macet / Berputar di "Penyebab belum diketahui"</h3>
      <span class="badge badge-danger">Kritis</span>
    </div>
    <div class="case-desc">
      <div class="alert-box alert-danger">
        <div class="alert-title">⚠️ PANTANGAN SANGAT KERAS: JANGAN LOGOUT & JANGAN HAPUS DATA!</div>
        Seluruh jawaban siswa <b>100% AMAN di memori peramban (IndexedDB HP)</b>. Keterlambatan terjadi karena antrean submit serentak atau file foto jawaban uraian berukuran besar (4–8 MB/foto) mengalami *upload timeout*.
      </div>
      <b>Langkah Penanganan Lapangan:</b>
      <ol class="step-list">
        <li>Sambungkan HP siswa ke tethering hotspot guru/pengawas yang sinyalnya kuat, lalu tekan tombol <b>"Coba kirim lagi"</b> satu kali.</li>
        <li>Jika jam ujian telah habis, minta siswa menekan tombol <b>"Ke dashboard"</b> (siswa boleh keluar ruangan/istirahat).</li>
        <li>Bawa HP ke ruang proktor/ruang guru dengan internet lancar. Cukup buka halaman <b>Beranda / Dashboard BelajarPlus</b> di browser. Sistem secara otomatis menjalankan <b>background outbox flush</b> dan mentransfer seluruh lembar jawaban ke server tanpa perlu membuka soal kembali!</li>
      </ol>
    </div>
  </div>

  <div class="page-break"></div>

  <h2>4. PENGAWASAN INTEGRITAS KHUSUS MODE STANDAR</h2>

  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Temuan Lapangan: Mode Mengambang / AI di HP Realme, Oppo, Xiaomi</h3>
      <span class="badge badge-danger">Potensi Kecurangan</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${images.realme}" alt="Catatan Realme">
        <div class="media-caption">Foto: Catatan Tim Trainer Lapangan</div>
      </div>
      <div class="case-desc">
        <div class="alert-box alert-danger">
          <div class="alert-title">Catatan Pengawas Lapangan</div>
          <i>"Bagi siswa yg menggunakan HP merk Realme masih bisa di mode mengambang shg masih bisa buka tab lain / AI tanpa terdeteksi pelanggaran"</i>.
        </div>
        <p>Pada browser mode standar, sistem operasi ponsel modern (Realme UI, ColorOS, HyperOS) memiliki fitur <b>Smart Sidebar / Floating Window</b>. Siswa dapat membuka jendela pop-up kalkulator, browser mini, atau asisten AI di atas peramban tanpa melepaskan status fokus jendela secara penuh.</p>
        <b>Instruksi Wajib Pengawas Ruangan:</b>
        <ol class="step-list">
          <li>Pengawas wajib berjalan keliling dan melakukan inspeksi visual dari arah samping/belakang siswa.</li>
          <li>Sebelum ujian, wajibkan siswa menonaktifkan fitur <b>Bilah Samping Cerdas (Smart Sidebar)</b> dari menu pengaturan HP.</li>
          <li>Jika terlihat ada aplikasi yang melayang di atas layar, pengawas berhak menegur dan mencatat pelanggaran tata tertib ujian.</li>
        </ol>
      </div>
    </div>
  </div>

  <h2>5. STATUS ANALITIK PEMBELAJARAN UNTUK PROKTOR (MODE STANDAR)</h2>
  <div class="case-container">
    <div class="case-body">
      <div class="case-media">
        <img src="${images.analitik}" alt="Analitik Pembelajaran">
        <div class="media-caption">Foto: Menu Analitik Pembelajaran Proktor</div>
      </div>
      <div class="case-desc">
        <p>Jika pada menu <b>Analitik Pembelajaran</b> nama siswa muncul di kategori <b>"Perlu Perhatian"</b>:</p>
        <ol class="step-list">
          <li><b><code>expired_no_receipt</code> (Waktu habis, penerimaan belum terkonfirmasi):</b>
            <br>Sering terjadi pada pengguna iPhone jika layar terkunci saat waktu habis.
            <br><i>Solusi:</i> Minta siswa membuka kembali lembar ujian di HP yang sama dengan internet aktif &rarr; sistem otomatis mengeksekusi <i>auto-submit</i>. Jika HP siswa mati total, proktor klik tombol <b>[Reset perangkat]</b>.
          </li>
          <li><b><code>finalize_unconfirmed</code> (Finalisasi belum terkonfirmasi):</b>
            <br>Siswa sudah klik Kirim tetapi paket jawaban tertahan akibat sinyal putus.
            <br><i>Solusi:</i> Hubungkan ke internet lancar, buka kembali halaman ujian, tekan tombol "Coba kirim lagi".
          </li>
          <li><b><code>terminated</code> (Sesi dihentikan):</b>
            <br>Siswa melanggar aturan tab melebihi batas toleransi. Jika murni kecelakaan teknis, proktor dapat mengklik <b>[Reset perangkat]</b> agar siswa bisa masuk kembali.
          </li>
        </ol>
      </div>
    </div>
  </div>

</body>
</html>`;
}

// HTML: MODE TERKUNCI
function getHTMLModeTerkunci() {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>PANDUAN ASAS - KHUSUS MODE TERKUNCI</title>
  <style>${baseStyles()}</style>
</head>
<body>
  <h1>PANDUAN ASAS — KHUSUS MODE TERKUNCI</h1>
  <div class="subtitle">Buku Panduan Pengawas Ruang & Proktor: Belajar Plus Exam (Android) & Safe Exam Browser (iOS)<br><b>Platform BelajarPlus &bull; Tahun Ajaran 2026/2027</b></div>

  <div class="alert-box alert-danger">
    <div class="alert-title">🔒 DEFINISI & KARAKTERISTIK MODE TERKUNCI (KIOSK MODE)</div>
    <b>Mode Terkunci</b> adalah mode asesmen dengan integritas penuh di mana layar ponsel siswa dikunci (*screen pinning / kiosk mode*). Siswa dilarang keras keluar aplikasi, membuka notifikasi, beralih tab, atau membagi layar.
    <br>&bull; <b>Perangkat Android:</b> Wajib menggunakan aplikasi <b>Belajar Plus Exam (BPE)</b> dari Google Play Store.
    <br>&bull; <b>Perangkat iOS (iPhone/iPad):</b> Wajib menggunakan aplikasi <b>Safe Exam Browser (SEB)</b> dari Apple App Store.
  </div>

  <h2>1. SOP 5 MENIT SEBELUM UJIAN MODE TERKUNCI DIMULAI</h2>
  <p>Seluruh alarm sirine dan layar merah di ruangan <b>dapat dicegah 100%</b> jika siswa dan pengawas menjalankan ceklist ini:</p>

  <table>
    <thead>
      <tr>
        <th style="width: 25%;">Pemeriksaan</th>
        <th style="width: 45%;">Tindakan Wajib</th>
        <th style="width: 30%;">Tujuan Teknis</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>1. Waktu Tunggu Layar (Android & iOS)</b></td>
        <td>Buka <i>Pengaturan HP &rarr; Tampilan &rarr; Waktu tunggu layar (Screen timeout)</i>, ubah menjadi <b>10 Menit atau 30 Menit</b>.</td>
        <td>Jika layar mati saat membaca soal panjang, BPE mendeteksi lepas fokus dan <b>langsung memicu layar merah & sirine!</b></td>
      </tr>
      <tr>
        <td><b>2. Mode Jangan Ganggu (DND)</b></td>
        <td>Aktifkan <b>Mode Jangan Ganggu (Do Not Disturb)</b> atau Senyap Total.</td>
        <td>Mencegah pop-up telepon atau notifikasi WA mengalihkan fokus aplikasi.</td>
      </tr>
      <tr>
        <td><b>3. Khusus iPhone: Matikan AssistiveTouch</b></td>
        <td>Buka <i>Settings &rarr; Accessibility &rarr; Touch &rarr; AssistiveTouch</i>, ubah ke <b>OFF</b>.</td>
        <td>Tombol melayang iPhone bentrok dengan sistem keamanan Apple AAC pada SEB.</td>
      </tr>
      <tr>
        <td><b>4. Catatan Password Pengawas</b></td>
        <td>Pengawas memegang password ruang. <b>Perhatikan tombol Caps/Shift di keyboard HP: wajib huruf kecil semua!</b></td>
        <td>Sistem enkripsi SHA-256 sangat sensitif huruf besar/kecil (*case-sensitive*).</td>
      </tr>
    </tbody>
  </table>

  <div class="page-break"></div>

  <h2>2. TROUBLESHOOTING KENDALA ANDROID (BELAJAR PLUS EXAM - BPE)</h2>

  <!-- Case Layar Merah -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus 1: Layar Merah Terkunci & Password Pengawas Ditolak</h3>
      <span class="badge badge-danger">Android BPE</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${images.lock}" alt="Layar Merah Terkunci">
        <div class="media-caption">Foto Lapangan: Layar Terkunci BPE</div>
      </div>
      <div class="case-desc">
        <div class="alert-box alert-danger">
          <div class="alert-title">Gejala</div>
          Layar berubah merah penuh bertuliskan <b>"⛔ UJIAN TERKUNCI — Terdeteksi keluar dari aplikasi atau melepas sematan layar ujian"</b> diiringi bunyi sirine nyaring. Saat pengawas memasukkan password, muncul <b>"Password pengawas tidak cocok"</b>.
        </div>
        <b>Akar Masalah:</b>
        <ol class="step-list">
          <li><b>Auto-Kapital Keyboard HP:</b> Keyboard HP siswa (Gboard/Samsung) otomatis mengaktifkan huruf kapital pada huruf pertama (contoh: terketik <code>Sman1gon</code> bukan <code>sman1gon</code>).</li>
          <li><b>Password Sempat Diubah Guru di Web:</b> Jika guru mengganti password saat ujian sudah berjalan, perangkat siswa yang terkunci lebih awal masih menyimpan hash password lama di memori HP (*SharedPreferences*).</li>
        </ol>
        <b>Solusi Lapangan:</b>
        <ol class="step-list">
          <li><b>Langkah 1:</b> Ketik password pengawas dengan memastikan tombol Shift/Caps mati (wajib huruf kecil semua).</li>
          <li><b>Langkah 2:</b> Jika gagal, coba ketik <b>password lama</b> yang digunakan sebelum perubahan terakhir.</li>
          <li><b>Langkah 3 (Jalur Kilat Mematikan Sirine & Buka Kunci):</b>
            <br>&bull; Buka <b>Pengaturan HP &rarr; Aplikasi &rarr; Belajar Plus Exam</b>.
            <br>&bull; Tekan tombol <b>Paksa Berhenti (Force Stop)</b> &rarr; sirine langsung mati seketika.
            <br>&bull; Masuk ke <b>Penyimpanan &rarr; Hapus Data (Clear Data)</b>.
            <br>&bull; Buka kembali aplikasi BPE. Status kuncian lama terhapus total, tanpa alarm, dan siswa bisa langsung mulai ujian.
          </li>
        </ol>
      </div>
    </div>
  </div>

  <!-- Case Baru Buka Sesi 2 Langsung Alarm -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus 2: Baru Buka Aplikasi BPE Mau Login Sesi 2 Langsung Bunyi Alarm</h3>
      <span class="badge badge-warning">Android BPE</span>
    </div>
    <div class="case-desc">
      <div class="alert-box alert-warning">
        <div class="alert-title">Gejala</div>
        Siswa baru saja membuka aplikasi BPE untuk mengikuti ujian mata pelajaran sesi 2. Sebelum sempat login atau memasukkan email, layar merah dan sirine langsung berbunyi.
      </div>
      <b>Penyebab Teknis:</b>
      <p>Status terkunci dari sesi ujian sebelumnya tersimpan secara permanen di memori lokal (*SharedPreferences*) HP siswa. Saat aplikasi dibuka kembali, sistem membaca status kuncian lama sebelum halaman ujian baru sempat dimuat.</p>
      <b>Solusi:</b>
      <p>Jalankan prosedur <b>Paksa Berhenti (Force Stop) &rarr; Hapus Data (Clear Data)</b> dari menu Pengaturan HP siswa seperti langkah 3 pada Kasus 1 di atas. Setelah itu aplikasi akan segar kembali.</p>
    </div>
  </div>

  <!-- Case Google Password Autofill -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus 3: Pop-up Simpan Sandi Google Memicu Layar Terkunci</h3>
      <span class="badge badge-warning">Android BPE</span>
    </div>
    <div class="case-desc">
      <div class="alert-box alert-warning">
        <div class="alert-title">Gejala (Video Kasus SMAN 2 Sukoharjo: VID-20261120-WA0029.mp4)</div>
        Saat siswa mengetikkan email/password untuk login, muncul kotak dialog sistem dari Google: <i>"Simpan sandi ke Akun Google?"</i>. Begitu pop-up tersebut muncul, sirine langsung berbunyi.
      </div>
      <b>Penyebab & Solusi:</b>
      <p>Pop-up bawaan sistem Android mengambil alih fokus layar lebih dari 1.5 detik sehingga BPE mendeteksi adanya aplikasi lain yang menutupi layar.</p>
      <b>Solusi:</b> Minta siswa mengetikkan email dan password secara manual tanpa memilih opsi autofill, atau tekan "Jangan Sekarang" dengan cepat saat pop-up muncul. Jika terlanjur terkunci, masukkan password pengawas atau lakukan Clear Data.</p>
    </div>
  </div>

  <div class="page-break"></div>

  <h2>3. TROUBLESHOOTING KENDALA iOS / iPHONE (SAFE EXAM BROWSER - SEB)</h2>

  <!-- Case SEB AAC Error -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus iPhone 1: "Could not Start Assessment Mode..."</h3>
      <span class="badge badge-danger">iOS SEB</span>
    </div>
    <div class="case-desc">
      <div class="alert-box alert-danger">
        <div class="alert-title">Pesan Error di Layar iPhone (Video Kasus: VID-20261120-WA0096.mp4)</div>
        <i>"Could not Start Assessment Mode. Neither Automatic Assessment Configuration nor (Autonomous) Single App Mode are available on this device or activated in settings. Ask your exam support for an eligible exam environment. Sometimes also restarting the device might help."</i>
      </div>
      <b>Penyebab Teknis:</b>
      <ol class="step-list">
        <li>Sesi keamanan Apple AAC tersangkut di sistem iOS akibat sebelumnya aplikasi ditutup mendadak.</li>
        <li>Fitur <b>AssistiveTouch</b> (tombol lingkaran melayang di layar iPhone) dalam kondisi aktif. Apple secara ketat melarang AAC berjalan bersamaan dengan tombol melayang.</li>
      </ol>
      <b>Solusi Pasti (1 Menit):</b>
      <ol class="step-list">
        <li><b>Matikan AssistiveTouch:</b> Buka <i>Settings &rarr; Accessibility &rarr; Touch &rarr; AssistiveTouch &rarr; ubah ke OFF</i>.</li>
        <li><b>Force Restart iPhone (Nyalakan Ulang Paksa):</b>
          <br>&bull; Tekan dan lepas cepat tombol <b>Volume Naik (+)</b>.
          <br>&bull; Tekan dan lepas cepat tombol <b>Volume Turun (-)</b>.
          <br>&bull; Tekan dan tahan terus tombol <b>Power (Samping)</b> sekitar 10 detik sampai layar mati dan muncul logo Apple .
        </li>
        <li>Setelah iPhone menyala kembali, buka ulang ujian dari Safari.</li>
      </ol>
    </div>
  </div>

  <!-- Case SEB Wrong Password -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus iPhone 2: "Wrong password!" Saat Menekan Tombol Daya Keluar [⏻]</h3>
      <span class="badge badge-warning">iOS SEB</span>
    </div>
    <div class="case-desc">
      <div class="alert-box alert-warning">
        <div class="alert-title">Gejala (Video Kasus: VID-20261120-WA0094.mp4)</div>
        Ujian sudah selesai, pengawas menekan ikon daya merah <code>[⏻]</code> di pojok kanan bawah SEB, tetapi password selalu ditolak dengan pesan: <i>"Wrong password! Try again to enter the quit password"</i>.
      </div>
      <b>Penyebab & Solusi:</b>
      <ul class="step-list">
        <li>SEB membaca password dari file <code>.seb</code> saat pertama kali diluncurkan. Jika guru sempat mengubah password di tengah ujian, SEB tetap memegang password lama. Coba masukkan <b>password lama</b>.</li>
        <li>Keyboard iPhone otomatis mengaktifkan huruf besar di awal. Pastikan matikan tombol Shift.</li>
        <li>Jika darurat dan siswa sudah selesai mengerjakan, lakukan <b>Force Restart iPhone</b> untuk membebaskan layar.</li>
      </ul>
    </div>
  </div>

  <!-- Case SEB Looping -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Kasus iPhone 3: Alur Akses Ujian yang Benar di iPhone</h3>
      <span class="badge badge-info">Alur Resmi</span>
    </div>
    <div class="case-desc">
      <b>Jika siswa membuka aplikasi SEB langsung dari layar utama HP, siswa akan terjebak di layar terkunci tanpa bisa memulai ujian.</b>
      <br><b>Alur yang Benar:</b>
      <ol class="step-list">
        <li>Buka browser <b>Safari</b> biasa di iPhone.</li>
        <li>Masuk ke alamat web sekolah (<code>https://[namasekolah].belajarplus.com</code>) dan login.</li>
        <li>Masuk ke <b>Kelas Sekolah &rarr; Aktivitas Asesmen &rarr; klik tombol biru "Mulai di Safe Exam Browser"</b>.</li>
        <li>Pilih <b>"Buka"</b> saat Safari meminta konfirmasi peluncuran SEB. Siswa akan langsung masuk ke soal.</li>
      </ol>
    </div>
  </div>

  <div class="page-break"></div>

  <h2>4. PENGIRIMAN JAWABAN & MONITORING ANALITIK (MODE TERKUNCI)</h2>

  <!-- Submit stuck -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Submit Macet / Berputar di "Penyebab belum diketahui" (Uraian / Foto)</h3>
      <span class="badge badge-danger">Kritis</span>
    </div>
    <div class="case-desc">
      <div class="alert-box alert-danger">
        <div class="alert-title">⚠️ PANTANGAN: JANGAN HAPUS DATA APLIKASI SAAT JAWABAN BELUM TERKIRIM!</div>
        Seluruh jawaban siswa tersimpan 100% aman di memori lokal HP (*IndexedDB*). Jangan lakukan Clear Data pada kondisi ini karena dapat menghapus lembar jawaban lokal yang belum sempat terkirim ke server!
      </div>
      <b>Langkah Penyelamatan Cepat:</b>
      <ol class="step-list">
        <li>Hubungkan HP siswa ke tethering hotspot guru/pengawas yang stabil, lalu klik tombol <b>"Coba kirim lagi"</b> satu kali.</li>
        <li>Jika jam ujian telah habis, tekan tombol <b>"Ke dashboard"</b> (masukkan password keluar pengawas jika diminta). Siswa boleh keluar ruangan.</li>
        <li>Bawa HP ke area yang ber-WiFi stabil (ruang proktor). Buka aplikasi BPE hingga masuk ke <b>Dashboard / Beranda</b> (tidak perlu buka lembar soal lagi). Sistem akan otomatis melakukan <b>background outbox flush</b> dan mentransfer jawaban ke server dalam hitungan detik!</li>
      </ol>
    </div>
  </div>

  <!-- Analitik -->
  <div class="case-container">
    <div class="case-header">
      <h3 class="case-title">Penanganan Status "Perlu Perhatian" di Analitik Pembelajaran</h3>
      <span class="badge badge-info">Menu Proktor</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${images.analitik}" alt="Analitik Pembelajaran">
        <div class="media-caption">Foto: Analitik Pembelajaran Proktor</div>
      </div>
      <div class="case-desc">
        <ol class="step-list">
          <li><b><code>expired_no_receipt</code>:</b> Siswa kehabisan waktu saat HP mati atau aplikasi tertutup. Minta siswa buka kembali aplikasi BPE di HP yang sama dengan internet aktif &rarr; jawaban otomatis terkirim. Jika HP siswa mati total, klik tombol <b>[Reset perangkat]</b> di analitik agar siswa bisa submit dari HP/PC lain.</li>
          <li><b><code>finalize_unconfirmed</code>:</b> Siswa sudah klik Selesai tetapi sinyal drop. Stabilkan internet, tekan "Coba kirim lagi".</li>
          <li><b><code>terminated</code>:</b> Sesi disetop sistem karena keluar aplikasi melampaui batas toleransi. Jika murni insiden teknis bukan kecurangan, klik tombol <b>[Reset perangkat]</b>.</li>
        </ol>
      </div>
    </div>
  </div>

</body>
</html>`;
}

// ==========================================
// 2. DOCX GENERATORS
// ==========================================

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

function makeImagePara(filename, width = 230, height = 350) {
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
    spacing: { before: 100, after: 100 }
  });
}

// DOCX: MODE STANDAR
async function buildDOCXModeStandar() {
  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        new Paragraph({
          text: 'PANDUAN ASAS — KHUSUS MODE STANDAR',
          heading: HeadingLevel.TITLE,
          alignment: AlignmentType.CENTER,
          spacing: { after: 60 }
        }),
        new Paragraph({
          text: 'Buku Panduan Pengawas Ruang & Proktor: Ujian Berbasis Web Browser Biasa\nPlatform BelajarPlus • Tahun Ajaran 2026/2027',
          alignment: AlignmentType.CENTER,
          spacing: { after: 260 }
        }),

        makeHeader('1. DEFINISI & ATURAN PENGAWASAN MODE STANDAR', HeadingLevel.HEADING_1),
        makePara('Mode Standar adalah mode pengerjaan ujian yang berjalan di peramban web biasa (Google Chrome di Android/Laptop/PC, atau Safari di iPhone/iPad) tanpa mewajibkan aplikasi Kiosk khusus (Belajar Plus Exam / Safe Exam Browser).'),
        makeBullet(' Pindah tab / buka aplikasi lain akan tercatat sebagai 1 Pelanggaran di dashboard pengawas.', 'Pindah Tab:'),
        makeBullet(' Sistem memiliki toleransi < 1 detik untuk klik scrollbar atau gestur trackpad (Aman / Tidak dihitung pelanggaran).', 'Klik di Luar Layar:'),
        makeBullet(' Saat mengambil foto jawaban lembar uraian, sistem memberikan jeda 3 menit tanpa mencatat pelanggaran.', 'Unggah Foto Uraian:'),
        makeBullet(' iOS/Safari otomatis menjeda JavaScript saat layar mati/pindah tab. Ingatkan siswa agar layar tidak mati saat ujian.', 'Pengguna iPhone:'),

        makeHeader('2. SOP SEBELUM UJIAN MODE STANDAR DIMULAI', HeadingLevel.HEADING_1),
        makeBullet(' Wajib gunakan Google Chrome resmi terbaru. Dilarang menggunakan browser bawaan HP (Vivo, Xiaomi, UC Browser).', '1. Gunakan Google Chrome:'),
        makeBullet(' Buka Pengaturan HP > Tampilan > Waktu tunggu layar, ubah ke 10 s.d. 30 Menit agar layar tidak mati.', '2. Screen Timeout:'),
        makeBullet(' Aktifkan Mode Jangan Ganggu (DND) agar notifikasi chat dan panggilan masuk tidak mengganggu fokus layar.', '3. Mode Jangan Ganggu:'),
        makeBullet(' Matikan fitur Bilah Samping Cerdas (Smart Sidebar) pada HP Realme, Oppo, Xiaomi.', '4. Matikan Smart Sidebar:'),

        makeHeader('3. TROUBLESHOOTING KENDALA DI MODE STANDAR', HeadingLevel.HEADING_1),
        makeHeader('Kasus 1: Tampilan Rusak / Logo Raksasa / Tombol Tidak Berwarna (FOUC)', HeadingLevel.HEADING_2),
        makePara('Gejala: Halaman berantakan dengan logo raksasa dan tombol abu-abu polos.'),
        makeImagePara('IMG-20261116-WA0021.jpg', 220, 360),
        makeBullet(' Browser bawaan HP mengaktifkan Ad-Blocker atau Mode Hemat Data yang memblokir berkas styles.css.', 'Penyebab:'),
        makeBullet(' Buka alamat ujian menggunakan Google Chrome resmi, matikan Ad-Blocker, dan tarik layar ke bawah untuk muat ulang.', 'Solusi:'),

        makeHeader('Kasus 2: "Anda berada di luar area sekolah" (Geofencing)', HeadingLevel.HEADING_2),
        makeImagePara('IMG-20261117-WA0010.jpg', 220, 360),
        makeBullet(' Aktifkan GPS, buka Google Maps sebentar hingga titik biru stabil, izinkan akses lokasi di Chrome.', 'Solusi Siswa:'),
        makeBullet(' Admin sekolah buka Master Data Sekolah > Pengaturan Lokasi, perlebar radius menjadi 300 s.d. 500 meter.', 'Solusi Admin:'),

        makeHeader('Kasus 3: Kirim Jawaban Macet / Berputar di "Penyebab belum diketahui"', HeadingLevel.HEADING_2),
        makePara('PANTANGAN KERAS: JANGAN logout dari akun siswa dan JANGAN hapus cache/data browser! Jawaban 100% aman di IndexedDB HP.'),
        makeBullet(' Sambungkan ke tethering HP guru, klik "Coba kirim lagi" satu kali.', 'Solusi 1:'),
        makeBullet(' Siswa klik "Ke dashboard". Bawa HP ke ruang proktor dengan WiFi stabil, buka Beranda BelajarPlus. Antrean jawaban otomatis terkirim (auto-flush).', 'Solusi 2:'),

        makeHeader('4. PENGAWASAN INTEGRITAS KHUSUS MODE STANDAR', HeadingLevel.HEADING_1),
        makeImagePara('IMG-20261120-WA0068.jpg', 320, 160),
        makeBullet(' Siswa HP Realme/Oppo/Xiaomi dapat menggunakan fitur Bilah Samping Cerdas (Smart Sidebar) untuk membuka tab AI secara mengambang.', 'Catatan Lapangan:'),
        makeBullet(' Pengawas wajib melakukan inspeksi visual keliling dan memastikan fitur Smart Sidebar dimatikan sebelum ujian.', 'Tindakan:'),

        makeHeader('5. PEMANTAUAN PROKTOR PADA ANALITIK PEMBELAJARAN', HeadingLevel.HEADING_1),
        makeImagePara('IMG-20261120-WA0079.jpg', 340, 220),
        makeBullet(' expired_no_receipt: Waktu habis saat HP tertutup/mati. Buka kembali lembar ujian di HP yang sama agar auto-submit jalan. Jika HP rusak, klik [Reset perangkat].', 'Status 1:'),
        makeBullet(' finalize_unconfirmed: Sinyal putus saat kirim. Hubungkan internet lancar, tekan "Coba kirim lagi".', 'Status 2:'),
        makeBullet(' terminated: Pelanggaran melebihi batas. Jika kendala teknis, klik [Reset perangkat].', 'Status 3:')
      ]
    }]
  });
  const buf = await Packer.toBuffer(doc);
  fs.writeFileSync(path.join(localTargetDir, 'PANDUAN_ASAS_MODE_STANDAR.docx'), buf);
}

// DOCX: MODE TERKUNCI
async function buildDOCXModeTerkunci() {
  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        new Paragraph({
          text: 'PANDUAN ASAS — KHUSUS MODE TERKUNCI',
          heading: HeadingLevel.TITLE,
          alignment: AlignmentType.CENTER,
          spacing: { after: 60 }
        }),
        new Paragraph({
          text: 'Buku Panduan Pengawas Ruang & Proktor: Belajar Plus Exam (Android) & Safe Exam Browser (iOS)\nPlatform BelajarPlus • Tahun Ajaran 2026/2027',
          alignment: AlignmentType.CENTER,
          spacing: { after: 260 }
        }),

        makeHeader('1. SOP SEBELUM UJIAN MODE TERKUNCI DIMULAI', HeadingLevel.HEADING_1),
        makePara('Mode Terkunci (Kiosk Mode) mengunci layar HP siswa secara penuh. Seluruh alarm sirine dapat dicegah 100% jika siswa menjalankan SOP berikut:'),
        makeBullet(' Buka Pengaturan HP > Tampilan > Waktu tunggu layar, ubah ke 10 s.d. 30 Menit agar layar tidak mati saat membaca soal.', '1. Screen Timeout:'),
        makeBullet(' Aktifkan Mode Jangan Ganggu (DND) agar telepon masuk atau notifikasi WA tidak memicu layar terkunci.', '2. Mode Jangan Ganggu:'),
        makeBullet(' Buka Settings > Accessibility > Touch > AssistiveTouch > Ubah ke OFF (bentrok dengan mode SEB Apple).', '3. Khusus iPhone:'),
        makeBullet(' Pengawas memegang password ruang. Pastikan huruf kecil semua (keyboard HP otomatis kapital di awal!).', '4. Password Pengawas:'),

        makeHeader('2. TROUBLESHOOTING KENDALA ANDROID (BELAJAR PLUS EXAM - BPE)', HeadingLevel.HEADING_1),
        makeHeader('Kasus 1: Layar Merah Terkunci & Password Pengawas Ditolak', HeadingLevel.HEADING_2),
        makeImagePara('IMG-20261116-WA0010.jpg', 220, 390),
        makeBullet(' Matikan tombol Shift/Caps di keyboard HP siswa (wajib huruf kecil semua). SHA-256 sensitif.', 'Solusi 1:'),
        makeBullet(' Jika guru sempat mengganti password saat ujian berjalan, coba gunakan password lama.', 'Solusi 2:'),
        makeBullet(' Buka Pengaturan HP > Aplikasi > Belajar Plus Exam > Paksa Berhenti (Force Stop) > Penyimpanan > Hapus Data (Clear Data). Buka lagi aplikasi, status terkunci hilang total dan alarm langsung mati!', 'Solusi Kilat:'),

        makeHeader('Kasus 2: Baru Buka Aplikasi BPE Mau Login Sesi 2 Langsung Alarm', HeadingLevel.HEADING_2),
        makeBullet(' Kuncian sesi sebelumnya tersimpan di memori HP. Lakukan Hapus Data (Clear Data) aplikasi BPE dari Pengaturan HP.', 'Solusi:'),

        makeHeader('Kasus 3: Pop-up Simpan Sandi Google Memicu Alarm', HeadingLevel.HEADING_2),
        makeBullet(' Pop-up sistem Android menutupi layar > 1.5 detik. Minta siswa ketik manual tanpa fitur autofill password.', 'Solusi:'),

        makeHeader('3. TROUBLESHOOTING KENDALA iOS / iPHONE (SAFE EXAM BROWSER - SEB)', HeadingLevel.HEADING_1),
        makeHeader('Kasus iPhone 1: "Could not Start Assessment Mode..."', HeadingLevel.HEADING_2),
        makePara('Gejala: Muncul peringatan bahwa Apple AAC tidak dapat diaktifkan.'),
        makeBullet(' Matikan AssistiveTouch di Settings > Accessibility > Touch > AssistiveTouch.', 'Solusi 1:'),
        makeBullet(' Force Restart iPhone: Tekan Vol Atas, Vol Bawah, tahan Power sampai logo Apple  muncul.', 'Solusi 2:'),

        makeHeader('Kasus iPhone 2: "Wrong password!" Saat Keluar SEB [⏻]', HeadingLevel.HEADING_2),
        makeBullet(' Masukkan password lama dan pastikan huruf kecil semua. Jika buntu, lakukan Force Restart iPhone.', 'Solusi:'),

        makeHeader('Kasus iPhone 3: Alur Akses Ujian yang Benar di iPhone', HeadingLevel.HEADING_2),
        makeBullet(' JANGAN buka aplikasi SEB langsung. Buka Safari biasa > login portal sekolah > buka kelas & aktivitas > klik "Mulai di Safe Exam Browser" > pilih "Buka".', 'Alur Benar:'),

        makeHeader('4. PENGIRIMAN JAWABAN & ANALITIK (MODE TERKUNCI)', HeadingLevel.HEADING_1),
        makePara('PANTANGAN: JANGAN lakukan Clear Data saat jawaban siswa masih berputar di "Penyebab belum diketahui"! Jawaban tersimpan di memori HP.'),
        makeBullet(' Sambungkan HP ke hotspot guru, tekan "Coba kirim lagi" satu kali.', 'Solusi 1:'),
        makeBullet(' Klik "Ke dashboard" (masukkan password keluar pengawas). Bawa HP ke ruang proktor dengan WiFi stabil, buka Beranda BelajarPlus. Sistem otomatis mengirimkan jawaban ke server.', 'Solusi 2:'),

        makeHeader('Monitoring Analitik Pembelajaran (Proktor)', HeadingLevel.HEADING_2),
        makeImagePara('IMG-20261120-WA0079.jpg', 340, 220),
        makeBullet(' expired_no_receipt: Buka kembali aplikasi BPE di HP yang sama agar auto-submit jalan. Jika HP mati, klik [Reset perangkat].', 'Status 1:'),
        makeBullet(' terminated: Sesi dihentikan karena keluar aplikasi > batas toleransi. Jika murni kendala teknis, klik [Reset perangkat].', 'Status 2:')
      ]
    }]
  });
  const buf = await Packer.toBuffer(doc);
  fs.writeFileSync(path.join(localTargetDir, 'PANDUAN_ASAS_MODE_TERKUNCI.docx'), buf);
}

// ==========================================
// 3. MASTER RUNNER
// ==========================================
async function main() {
  console.log('Generating HTMLs...');
  const htmlStandar = getHTMLModeStandar();
  const htmlTerkunci = getHTMLModeTerkunci();

  fs.writeFileSync(path.join(localTargetDir, 'PANDUAN_ASAS_MODE_STANDAR.html'), htmlStandar);
  fs.writeFileSync(path.join(localTargetDir, 'PANDUAN_ASAS_MODE_TERKUNCI.html'), htmlTerkunci);

  console.log('Rendering PDFs via msedge...');
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  
  // Render Standar PDF
  const page1 = await browser.newPage();
  await page1.setContent(htmlStandar, { waitUntil: 'load' });
  await page1.pdf({
    path: path.join(localTargetDir, 'PANDUAN_ASAS_MODE_STANDAR.pdf'),
    format: 'A4',
    margin: { top: '15mm', bottom: '15mm', left: '12mm', right: '12mm' },
    printBackground: true
  });
  await page1.close();

  // Render Terkunci PDF
  const page2 = await browser.newPage();
  await page2.setContent(htmlTerkunci, { waitUntil: 'load' });
  await page2.pdf({
    path: path.join(localTargetDir, 'PANDUAN_ASAS_MODE_TERKUNCI.pdf'),
    format: 'A4',
    margin: { top: '15mm', bottom: '15mm', left: '12mm', right: '12mm' },
    printBackground: true
  });
  await page2.close();
  await browser.close();

  console.log('Building DOCX files...');
  await buildDOCXModeStandar();
  await buildDOCXModeTerkunci();

  // Copy existing master guide into the folder too
  if (fs.existsSync('PANDUAN_TROUBLESHOOTING_ASAS_GURU_PENGAWAS.pdf')) {
    fs.copyFileSync('PANDUAN_TROUBLESHOOTING_ASAS_GURU_PENGAWAS.pdf', path.join(localTargetDir, 'PANDUAN_LENGKAP_ASAS_STANDAR_DAN_TERKUNCI.pdf'));
  }
  if (fs.existsSync('PANDUAN_TROUBLESHOOTING_ASAS_GURU_PENGAWAS.docx')) {
    fs.copyFileSync('PANDUAN_TROUBLESHOOTING_ASAS_GURU_PENGAWAS.docx', path.join(localTargetDir, 'PANDUAN_LENGKAP_ASAS_STANDAR_DAN_TERKUNCI.docx'));
  }

  // Copy all files to Google Drive
  console.log('Syncing all files to Google Drive folder:', driveTargetDir);
  const files = fs.readdirSync(localTargetDir);
  for (const f of files) {
    fs.copyFileSync(path.join(localTargetDir, f), path.join(driveTargetDir, f));
  }

  console.log('All files generated and synced successfully!');
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
