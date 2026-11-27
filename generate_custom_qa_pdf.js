const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const gDriveDir = 'G:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS\\01_DOKUMEN_PANDUAN_PDF';
const localDir = path.join(__dirname, 'output_pdf');
const screenshotDir = path.join(__dirname, 'simulasi_screenshots');

function toBase64(filepath) {
  if (fs.existsSync(filepath)) {
    const ext = path.extname(filepath).replace('.', '');
    const b64 = fs.readFileSync(filepath).toString('base64');
    return `data:image/${ext};base64,${b64}`;
  }
  return '';
}

const imgSoal1 = toBase64(path.join(screenshotDir, '91_clean_soal1_opsi_b.png'));
const imgSoal2 = toBase64(path.join(screenshotDir, '92_clean_soal2_screen.png'));
const imgTinjau = toBase64(path.join(screenshotDir, '93_clean_tinjau_screen.png'));
const imgEditor = toBase64(path.join(screenshotDir, 'final_custom_exercise_ready.png'));
const imgSiswa = toBase64(path.join(screenshotDir, 'student_dummy3_switched_ok.png'));

const htmlContent = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Laporan Pengujian Lembar Soal Kelas Khusus QA - BelajarPlus</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
    
    @page {
      size: A4;
      margin: 12mm 12mm 14mm 12mm;
      @bottom-right {
        content: "Halaman " counter(page) " dari " counter(pages);
        font-family: 'Inter', sans-serif;
        font-size: 8pt;
        color: #64748b;
      }
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      color: #0f172a;
      line-height: 1.4;
      font-size: 9pt;
      background: #ffffff;
    }

    .header-card {
      border: 1px solid #cbd5e1;
      border-left: 6px solid #0284c7;
      background: linear-gradient(135deg, #f8fafc 0%, #f0f9ff 100%);
      padding: 14px 18px;
      border-radius: 8px;
      margin-bottom: 14px;
    }

    .badge-top {
      display: inline-block;
      background: #0284c7;
      color: #ffffff;
      font-weight: 700;
      font-size: 7.5pt;
      padding: 3px 8px;
      border-radius: 4px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 4px;
    }

    .title {
      font-size: 14pt;
      font-weight: 800;
      color: #0369a1;
      line-height: 1.25;
      margin-bottom: 3px;
    }

    .subtitle {
      font-size: 8.5pt;
      color: #475569;
      font-weight: 500;
    }

    .meta-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin-top: 10px;
      padding-top: 8px;
      border-top: 1px dashed #cbd5e1;
    }

    .meta-item {
      font-size: 7.5pt;
    }

    .meta-label {
      color: #64748b;
      font-weight: 600;
      text-transform: uppercase;
      font-size: 6.5pt;
    }

    .meta-val {
      color: #0f172a;
      font-weight: 700;
      font-family: 'JetBrains Mono', monospace;
      margin-top: 2px;
    }

    h2 {
      font-size: 10.5pt;
      font-weight: 700;
      color: #1e293b;
      margin-top: 12px;
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 6px;
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 4px;
    }

    .badge-status {
      display: inline-block;
      padding: 2px 6px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 7.5pt;
      font-family: 'JetBrains Mono', monospace;
    }

    .badge-pass {
      background: #dcfce7;
      color: #15803d;
      border: 1px solid #bbf7d0;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 12px;
      font-size: 8pt;
    }

    th {
      background: #f1f5f9;
      color: #334155;
      text-align: left;
      padding: 6px 8px;
      font-weight: 700;
      border: 1px solid #cbd5e1;
      font-size: 7.5pt;
      text-transform: uppercase;
    }

    td {
      padding: 6px 8px;
      border: 1px solid #e2e8f0;
      vertical-align: top;
    }

    tr:nth-child(even) td {
      background: #f8fafc;
    }

    .side-by-side {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      margin-bottom: 10px;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 8px 10px;
      page-break-inside: avoid;
    }

    .img-box {
      flex: 0 0 160px;
      text-align: center;
    }

    .img-box img {
      width: 100%;
      max-height: 195px;
      object-fit: contain;
      border-radius: 4px;
      border: 1px solid #cbd5e1;
      box-shadow: 0 1px 3px rgba(0,0,0,0.06);
      background: #f8fafc;
    }

    .img-caption {
      font-size: 6.5pt;
      color: #64748b;
      margin-top: 3px;
      font-weight: 600;
    }

    .desc-box {
      flex: 1;
    }

    .desc-title {
      font-size: 9pt;
      font-weight: 700;
      color: #0369a1;
      margin-bottom: 3px;
    }

    .desc-box p {
      font-size: 8pt;
      color: #334155;
      margin-bottom: 4px;
    }

    .desc-box ul {
      margin-left: 14px;
      font-size: 7.5pt;
      color: #334155;
      margin-bottom: 4px;
    }

    .code-tag {
      font-family: 'JetBrains Mono', monospace;
      background: #f1f5f9;
      padding: 1px 3px;
      border-radius: 3px;
      color: #0f172a;
      font-size: 7pt;
      border: 1px solid #e2e8f0;
    }

    .credential-box {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 12px;
    }

    .cred-card {
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 8px 10px;
      background: #f8fafc;
    }

    .cred-title {
      font-size: 8pt;
      font-weight: 700;
      color: #1e293b;
      margin-bottom: 4px;
      text-transform: uppercase;
    }

    .cred-row {
      font-size: 7.5pt;
      color: #475569;
      margin-bottom: 2px;
    }

    .footer-note {
      margin-top: 14px;
      padding-top: 6px;
      border-top: 1px solid #e2e8f0;
      font-size: 7pt;
      color: #64748b;
      display: flex;
      justify-content: space-between;
    }

    .page-break {
      page-break-after: always;
    }
  </style>
</head>
<body>

  <!-- HEADER -->
  <div class="header-card">
    <div class="badge-top">Laporan Resmi QA Trainer BelajarPlus</div>
    <div class="title">Verifikasi Pengerjaan Lembar Ujian di Kelas Khusus QA</div>
    <div class="subtitle">Pengujian End-to-End Pembuatan Kelas, Penulisan Soal Studi Kasus Troubleshooting, & Simulasi Pengerjaan Nyata Siswa</div>
    
    <div class="meta-grid">
      <div class="meta-item">
        <div class="meta-label">Institusi</div>
        <div class="meta-val">SEKOLAH DUMMY TRAINER 3</div>
      </div>
      <div class="meta-item">
        <div class="meta-label">ID Kelas Baru</div>
        <div class="meta-val">ce705e2d-a972-40b8-9f93...</div>
      </div>
      <div class="meta-item">
        <div class="meta-label">ID Asesmen</div>
        <div class="meta-val">56f4ba32-e7ec-4140-adbc...</div>
      </div>
      <div class="meta-item">
        <div class="meta-label">Waktu Eksekusi</div>
        <div class="meta-val">24 Nov 2026 | 16.02 WIB</div>
      </div>
    </div>
  </div>

  <!-- KREDENSIAL AKUN UJI COBA -->
  <h2>1. Informasi Kredensial Akun & Akses Kelas Khusus</h2>
  <div class="credential-box">
    <div class="cred-card">
      <div class="cred-title">👨‍🏫 Akun Guru / Trainer (Pembuat & Pengawas)</div>
      <div class="cred-row"><strong>Nama:</strong> Henri Susilo (Trainer)</div>
      <div class="cred-row"><strong>Email:</strong> <span class="code-tag">Henrisusilo00@gmail.com</span></div>
      <div class="cred-row"><strong>Peran:</strong> Admin / Trainer Full Access Seluruh Institusi</div>
      <div class="cred-row"><strong>Status Kelas:</strong> Pemilik Kelas <em>"SIMULASI QA KHUSUS TRAINER"</em></div>
    </div>
    <div class="cred-card">
      <div class="cred-title">👨‍🎓 Akun Siswa Dummy (Peserta Pengerjaan)</div>
      <div class="cred-row"><strong>Nama:</strong> SISWA TRAINER</div>
      <div class="cred-row"><strong>Email:</strong> <span class="code-tag">siswaedukaloka@gmail.com</span></div>
      <div class="cred-row"><strong>Kata Sandi:</strong> <span class="code-tag">TRAINER</span></div>
      <div class="cred-row"><strong>Status Rombel:</strong> Terdaftar Resmi di Kelas Khusus QA Dummy 3</div>
    </div>
  </div>

  <!-- MATRIKS HASIL PENGERJAAN -->
  <h2>2. Matriks Pengujian Lembar Soal Baru</h2>
  <table>
    <thead>
      <tr>
        <th style="width: 5%;">No</th>
        <th style="width: 25%;">Tahapan Pengerjaan</th>
        <th style="width: 20%;">Studi Kasus / Fitur</th>
        <th style="width: 15%;">Status Hasil</th>
        <th style="width: 35%;">Keterangan & Verifikasi Teknis</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="text-align: center; font-weight: 700;">1</td>
        <td><strong>Soal 1 (Pilihan Ganda)</strong></td>
        <td>Fitur Reset Perangkat Single-Device</td>
        <td><span class="badge-status badge-pass">PASSED (BENAR)</span></td>
        <td>Memilih Opsi B (<em>"Melepas ikatan sesi perangkat lama"</em>). Kunci jawaban terarsir biru dan terekam dengan akurat tanpa benturan sentuhan.</td>
      </tr>
      <tr>
        <td style="text-align: center; font-weight: 700;">2</td>
        <td><strong>Transisi Layar (Tombol Berikutnya)</strong></td>
        <td>Window-Level Capture Shield</td>
        <td><span class="badge-status badge-pass">PASSED (MULUS)</span></td>
        <td>Beralih dari Soal 1 ke Soal 2 berjalan mulus dan cepat. Tidak ada synthetic click yang mendarat di elemen soal tujuan.</td>
      </tr>
      <tr>
        <td style="text-align: center; font-weight: 700;">3</td>
        <td><strong>Soal 2 (Uraian / Esai)</strong></td>
        <td>Client-Side Timer & 4 Langkah Pemulihan</td>
        <td><span class="badge-status badge-pass">PASSED (TERSIMPAN)</span></td>
        <td>Textarea menerima jawaban teks lengkap terkait arsitektur timer browser & protokol 4 langkah pemulihan proktor. Viewport tetap presisi.</td>
      </tr>
      <tr>
        <td style="text-align: center; font-weight: 700;">4</td>
        <td><strong>Halaman Tinjau & Selesai</strong></td>
        <td>TASK-136 Anti-Closing Bug</td>
        <td><span class="badge-status badge-pass">PASSED (STABIL)</span></td>
        <td>Halaman tinjau terbuka stabil dengan tombol nomor 1 dan 2. Halaman tidak menutup sendiri dan tombol <em>"Selesai Pratinjau"</em> sukses dieksekusi.</td>
      </tr>
    </tbody>
  </table>

  <!-- BUKTI SCREENSHOT NYATA -->
  <h2>3. Bukti Tangkapan Layar Pengujian Nyata</h2>

  <!-- SIDE BY SIDE 1: Soal 1 PG -->
  <div class="side-by-side">
    <div class="img-box">
      <img src="${imgSoal1}" alt="Soal 1 PG Aktif">
      <div class="img-caption">Bukti: Soal 1 PG di iPhone Touch</div>
    </div>
    <div class="desc-box">
      <div class="desc-title">A. Pengerjaan Soal 1 (Pilihan Ganda Reset Perangkat)</div>
      <p><strong>Pertanyaan:</strong> <em>"Apa fungsi utama fitur 'Reset Perangkat' pada mode ujian satu perangkat per siswa di BelajarPlus?"</em></p>
      <p><strong>Hasil Observasi:</strong></p>
      <ul>
        <li>Opsi A, B, C, D tampil bersih dan proporsional pada layar sentuh iPhone 14.</li>
        <li>Opsi B berhasil dipilih melalui tap jari tanpa memicu gandaan klik.</li>
        <li>Indikator status navigasi bawah menampilkan Soal 1 dari total 2 soal.</li>
      </ul>
    </div>
  </div>

  <div class="page-break"></div>

  <!-- SIDE BY SIDE 2: Soal 2 Uraian -->
  <div class="side-by-side">
    <div class="img-box">
      <img src="${imgSoal2}" alt="Soal 2 Uraian">
      <div class="img-caption">Bukti: Soal 2 Uraian di Layar Siswa</div>
    </div>
    <div class="desc-box">
      <div class="desc-title">B. Pengerjaan Soal 2 (Studi Kasus Uraian Lapangan)</div>
      <p><strong>Pertanyaan:</strong> <em>"Jelaskan mengapa lembar ujian siswa tidak tersubmit otomatis jika HP mati atau aplikasi diminimalkan sebelum waktu ujian berakhir, dan bagaimana 4 langkah proktor untuk memulihkannya jika jawaban belum terkirim?"</em></p>
      <p><strong>Hasil Observasi:</strong></p>
      <ul>
        <li>Transisi dari Soal 1 ke Soal 2 berjalan mulus tanpa lag.</li>
        <li>Input teks berhasil merekam jawaban teknis arsitektur client-side timer BelajarPlus dan prosedur 4 langkah (Tambah Waktu -> Buka Ulang -> Reset Perangkat -> Kirim Ulang).</li>
      </ul>
    </div>
  </div>

  <!-- SIDE BY SIDE 3: Halaman Tinjau -->
  <div class="side-by-side">
    <div class="img-box">
      <img src="${imgTinjau}" alt="Halaman Tinjau Stabil">
      <div class="img-caption">Bukti: Halaman Tinjau Stabil Terbuka</div>
    </div>
    <div class="desc-box">
      <div class="desc-title">C. Verifikasi Halaman Tinjau & Selesai Ujian</div>
      <p><strong>Kondisi Pengujian:</strong> Menekan tombol <em>"Ke halaman tinjau"</em> pasca-menjawab kedua soal.</p>
      <p><strong>Hasil Observasi:</strong></p>
      <ul>
        <li>Layar <em>"Tinjau jawaban"</em> menampilkan nomor 1 dan 2 secara presisi.</li>
        <li>Halaman tinjau <strong>stabil terbuka 100%</strong> dan tidak tertutup sendiri oleh synthetic click.</li>
        <li>Tombol <strong>"Selesai Pratinjau"</strong> dapat ditekan secara normal untuk mengakhiri sesi pengerjaan.</li>
      </ul>
    </div>
  </div>

  <!-- SIDE BY SIDE 4: Editor & Penyimpanan Soal -->
  <div class="side-by-side">
    <div class="img-box">
      <img src="${imgEditor}" alt="Editor Soal Admin">
      <div class="img-caption">Bukti: Editor Soal Asesmen Tersimpan</div>
    </div>
    <div class="desc-box">
      <div class="desc-title">D. Konfigurasi Asesmen & Status Penyimpanan di Admin</div>
      <p><strong>Kondisi Pengaturan:</strong> Asesmen <em>"SIMULASI ASAS QA TRAINER (PG & ESAI)"</em> diatur tanpa pembatasan jadwal mulai agar dapat dikerjakan kapan saja.</p>
      <p><strong>Hasil Observasi:</strong></p>
      <ul>
        <li>Notifikasi <em>"Semua soal tersimpan"</em> (centang hijau) terverifikasi aktif di backend database.</li>
        <li>Kunci jawaban Soal 1 (Opsi B) terekam resmi sebagai kunci jawaban otomatis.</li>
        <li>Mode Ujian terkonfigurasi aktif di panel pengaturan pengerjaan.</li>
      </ul>
    </div>
  </div>

  <!-- FOOTER -->
  <div class="footer-note">
    <div>Platform BelajarPlus | Divisi Trainer & Simulasi QA Ujian ASAS</div>
    <div>Dokumen Laporan Pengujian Kelas Khusus QA | Tanggal: 24 November 2026</div>
  </div>

</body>
</html>`;

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  const page = await browser.newPage();
  await page.setContent(htmlContent, { waitUntil: 'networkidle' });

  const dirs = [localDir, gDriveDir];
  dirs.forEach(d => {
    if (!fs.existsSync(d)) {
      try {
        fs.mkdirSync(d, { recursive: true });
      } catch (e) {
        console.warn('Gagal buat direktori:', d, e.message);
      }
    }
  });

  // Simpan HTML ke local
  const localHtmlPath = path.join(localDir, '06_LAPORAN_PENGUJIAN_KELAS_KHUSUS_QA_DUMMY3.html');
  fs.writeFileSync(localHtmlPath, htmlContent, 'utf8');
  console.log('HTML berhasil disimpan di lokal:', localHtmlPath);

  // Simpan PDF ke local
  const localPdfPath = path.join(localDir, '06_LAPORAN_PENGUJIAN_KELAS_KHUSUS_QA_DUMMY3.pdf');
  await page.pdf({
    path: localPdfPath,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '10mm',
      bottom: '12mm',
      left: '10mm',
      right: '10mm'
    }
  });
  console.log('PDF resmi berhasil di-generate di lokal:', localPdfPath);

  // Copy ke Google Drive jika tersedia
  if (fs.existsSync(gDriveDir)) {
    const gDriveHtmlPath = path.join(gDriveDir, '06_LAPORAN_PENGUJIAN_KELAS_KHUSUS_QA_DUMMY3.html');
    const gDrivePdfPath = path.join(gDriveDir, '06_LAPORAN_PENGUJIAN_KELAS_KHUSUS_QA_DUMMY3.pdf');
    fs.copyFileSync(localHtmlPath, gDriveHtmlPath);
    fs.copyFileSync(localPdfPath, gDrivePdfPath);
    console.log('File berhasil disinkronkan ke Google Drive:');
    console.log(' - HTML:', gDriveHtmlPath);
    console.log(' - PDF:', gDrivePdfPath);
  } else {
    console.warn('Folder Google Drive tidak ditemukan:', gDriveDir);
  }

  await browser.close();
})();
