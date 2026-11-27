const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const SHARE_PDF_DIR = 'G:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS\\01_DOKUMEN_PANDUAN_PDF';
const HTML_ARCHIVE_DIR = 'G:\\My Drive\\Trainer\\B+\\INTERNAL_QA_DAN_AUDIT_TRAINER\\05_LAMPIRAN_MEDIA_WA_DAN_HTML';
const PRIV_MEDIA_DIR = 'G:\\My Drive\\Trainer\\B+\\INTERNAL_QA_DAN_AUDIT_TRAINER\\05_LAMPIRAN_MEDIA_WA_DAN_HTML\\03_LAMPIRAN_GAMBAR_SCREENSHOT';
const PENILAIAN_SS_DIR = path.resolve('output_pdf/LAPORAN_PENILAIAN_BPLUS');

function toDataUri(filePath) {
  const ext = path.extname(filePath).toLowerCase() === '.png' ? 'png' : 'jpeg';
  return `data:image/${ext};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

(async () => {
  const imgEditor = toDataUri(path.join(PENILAIAN_SS_DIR, '01_editor_tipe_soal_dan_bobot.png'));
  const imgBobot = toDataUri(path.join(PENILAIAN_SS_DIR, '04_tab_hasil_belajar_bobot.png'));
  const imgSimpanUnduh = toDataUri(path.join(PRIV_MEDIA_DIR, 'IMG_18_Fitur_Baru_Simpan_Sementara_Unduh_LJK.jpg'));
  const imgSebSafari = toDataUri(path.join(PRIV_MEDIA_DIR, 'IMG_20_iOS_SEB_Bukan_Link_WA.jpg'));

  // =========================================================================
  // 05_PANDUAN_PENILAIAN_GURU_1_LEMBAR (BERSIH UNTUK SEKOLAH)
  // =========================================================================
  const htmlGuru = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <title>PANDUAN SINGKAT PENILAIAN &amp; BOBOT UNTUK GURU - BELAJARPLUS</title>
  <style>
    @page { size: A4 portrait; margin: 10mm 11mm 11mm 11mm; }
    * { box-sizing: border-box; }
    body { font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, sans-serif; color: #0f172a; font-size: 8.3pt; line-height: 1.38; margin: 0; }
    .hero { background: #1e3a8a; color: #fff; padding: 10px 14px; border-radius: 6px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; }
    .hero h1 { font-size: 11.5pt; margin: 0; }
    .hero p { font-size: 7.5pt; margin: 2px 0 0 0; color: #cbd5e1; }
    h2 { background: #f1f5f9; border-left: 4px solid #1e3a8a; padding: 4px 8px; font-size: 9pt; margin: 8px 0 5px 0; color: #0f172a; }
    table { width: 100%; border-collapse: collapse; margin: 4px 0 7px 0; font-size: 7.6pt; }
    th, td { border: 1px solid #cbd5e1; padding: 4px 6px; text-align: left; vertical-align: top; }
    th { background: #e2e8f0; font-weight: 700; }
    .faq { border: 1px solid #cbd5e1; border-radius: 5px; padding: 6px 9px; margin-bottom: 6px; background: #fff; }
    .faq strong { color: #1e3a8a; }
    .ss-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 6px; }
    .ss-box { border: 1px solid #cbd5e1; border-radius: 5px; padding: 4px; text-align: center; background: #f8fafc; }
    .ss-box img { width: 100%; max-height: 145px; object-fit: contain; border-radius: 3px; }
    .ss-cap { font-size: 6.8pt; color: #475569; margin-top: 3px; font-weight: 600; }
    code { background: #f1f5f9; padding: 1px 3px; border-radius: 3px; font-family: Consolas, monospace; font-size: 7.5pt; }
  </style>
</head>
<body>
  <div class="hero">
    <div>
      <h1>PANDUAN CEPAT PENILAIAN, BOBOT &amp; KOREKSI GURU</h1>
      <p>BelajarPlus ASAS &bull; Cara Membaca Skor, Menilai Isian (0–1), dan Mengatur Bobot Kelas</p>
    </div>
    <div style="font-size:7.5pt; font-weight:700; background:#2563eb; padding:4px 8px; border-radius:4px;">1 LEMBAR GURU</div>
  </div>

  <h2>1. Metode Penilaian 6 Tipe Soal di BelajarPlus</h2>
  <table>
    <thead>
      <tr>
        <th style="width:24%;">Tipe Soal</th>
        <th style="width:18%;">Penilaian</th>
        <th style="width:58%;">Cara Sistem Menghitung Skor Butir (0% – 100% Bobot)</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>PG (Pilihan Ganda)</strong></td><td>Otomatis</td><td>Benar = <code>100%</code> bobot soal, Salah = <code>0%</code>.</td></tr>
      <tr><td><strong>MCMA Penilaian Parsial</strong></td><td>Otomatis</td><td>Multi-jawaban benar; siswa mendapat skor proporsional (<em>Benar sebagian</em>) bila menjawab sebagian kunci benar.</td></tr>
      <tr><td><strong>MCMA All or Nothing</strong></td><td>Otomatis</td><td>Multi-jawaban mutlak; wajib memilih seluruh kunci dengan tepat (kurang/salah 1 opsi = <code>0%</code>).</td></tr>
      <tr><td><strong>PGK Kategori (Benar/Salah)</strong></td><td>Otomatis</td><td>Dihitung otomatis per baris pernyataan yang tepat (misal benar 3 dari 4 pernyataan = <code>75%</code> bobot).</td></tr>
      <tr><td><strong>Menjodohkan</strong></td><td>Otomatis</td><td>Dihitung otomatis per pasangan kiri–kanan yang benar (misal benar 2 dari 3 pasangan = <code>66.67%</code> bobot).</td></tr>
      <tr><td><strong>Isian / Unggah Berkas</strong></td><td>AI + Manual Guru</td><td>Dinilai oleh AI (bila Kredit AI tersedia) atau koreksi manual guru di menu <em>Hasil Siswa &rarr; Nilai sekarang</em>.</td></tr>
    </tbody>
  </table>

  <h2>2. Pertanyaan yang Sering Ditanyakan Guru Saat Koreksi</h2>
  <div class="faq">
    <strong>Q1: Mengapa saat mengisi nilai isian/uraian rentangnya <code>0–1</code>, padahal bobot soal sudah diset <code>4</code>?</strong><br>
    Input <code>0–1</code> adalah <strong>rasio kebenaran (0%–100%)</strong>, bukan poin mentah. Jika guru mengisi <code>1</code> pada soal berbobot <code>4</code>, sistem otomatis mengalikan <code>1 &times; 4 = 4 poin penuh</code>. Isi <code>0.5</code> untuk setengah benar (<code>2 poin</code>).
  </div>
  <div class="faq">
    <strong>Q2: Mengapa nilai siswa hanya mentok di <code>75%</code> atau muncul <code>—</code> di detail hasil?</strong><br>
    Cek kolom Status pada menu <strong>Hasil Siswa</strong>. Jika bertuliskan <em>"Menunggu Koreksi Isian"</em>, berarti soal uraian belum dinilai oleh guru. Sebelum dinilai, soal isian belum menambah poin skor siswa.
  </div>
  <div class="faq">
    <strong>Q3: Mengapa di daftar hasil kolom "Benar" bernilai <code>0</code>, tetapi "Skor (%)" tetap muncul (misal <code>25%</code> atau <code>37.5%</code>)?</strong><br>
    Kolom <em>Benar</em> hanya menghitung soal yang <strong>Benar Penuh (100% bobot)</strong>. Angka skor tetap muncul karena siswa mendapat poin <strong>Benar Sebagian (Parsial)</strong> dari soal MCMA Parsial atau PGK Kategori.
  </div>
  <div class="faq">
    <strong>Q4: Bagaimana mengatur bobot antar tugas/ujian dan KKM kelas?</strong><br>
    Masuk ke <strong>Kelas &rarr; tab Hasil Belajar &rarr; Atur Bobot &amp; KKM</strong>, pilih metode <em>Bobot Sama</em> atau <em>Bobot Manual</em>, atur batas ketuntasan (default 75), lalu klik Simpan.
  </div>

  <div class="ss-row">
    <div class="ss-box"><img src="${imgEditor}" /><div class="ss-cap">Editor Soal: Pilihan Tipe Soal &amp; Pengaturan Kunci</div></div>
    <div class="ss-box"><img src="${imgBobot}" /><div class="ss-cap">Tab Hasil Belajar Kelas: Menu Atur Bobot &amp; KKM</div></div>
  </div>
</body>
</html>`;

  // =========================================================================
  // 06_PANDUAN_SINGKAT_SISWA_SEBELUM_UJIAN (BERSIH UNTUK SEKOLAH / SISWA)
  // =========================================================================
  const htmlSiswa = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <title>ATURAN WAJIB SISWA SEBELUM &amp; SAAT UJIAN ASAS - BELAJARPLUS</title>
  <style>
    @page { size: A4 portrait; margin: 10mm 11mm 11mm 11mm; }
    * { box-sizing: border-box; }
    body { font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, sans-serif; color: #0f172a; font-size: 8.5pt; line-height: 1.4; margin: 0; }
    .hero { background: #0f172a; color: #fff; padding: 11px 15px; border-radius: 6px; margin-bottom: 9px; display: flex; justify-content: space-between; align-items: center; }
    .hero h1 { font-size: 12pt; margin: 0; color: #38bdf8; }
    .hero p { font-size: 7.8pt; margin: 2px 0 0 0; color: #cbd5e1; }
    .box { border: 1px solid #cbd5e1; border-radius: 6px; padding: 8px 10px; margin-bottom: 8px; background: #fff; }
    .box h2 { margin: 0 0 4px 0; font-size: 9.5pt; color: #1e3a8a; border-bottom: 1px solid #e2e8f0; padding-bottom: 3px; }
    ul { margin: 3px 0 0 0; padding-left: 16px; }
    li { margin-bottom: 3px; }
    .warn-box { background: #fef2f2; border: 1px solid #fecaca; border-left: 4px solid #dc2626; padding: 7px 10px; border-radius: 5px; margin-bottom: 8px; }
    .ss-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 6px; }
    .ss-box { border: 1px solid #cbd5e1; border-radius: 5px; padding: 5px; text-align: center; background: #f8fafc; }
    .ss-box img { width: 100%; max-height: 225px; object-fit: contain; border-radius: 3px; }
    .ss-cap { font-size: 7pt; color: #475569; margin-top: 4px; font-weight: 600; }
  </style>
</head>
<body>
  <div class="hero">
    <div>
      <h1>ATURAN WAJIB SISWA SEBELUM &amp; SAAT UJIAN ASAS</h1>
      <p>Panduan Resmi Peserta Didik &bull; Dibagikan di Kelas / Ruang Ujian Sebelum Pukul 07.15 WIB</p>
    </div>
    <div style="font-size:7.5pt; font-weight:700; background:#0284c7; padding:4px 8px; border-radius:4px;">PANDUAN SISWA</div>
  </div>

  <div class="box">
    <h2>1. Persiapan Sebelum Mulai Ujian (Wajib Sebelum 07.15 WIB)</h2>
    <ul>
      <li><strong>Login Lebih Awal:</strong> Buka website sekolah masing-masing melalui <strong>Google Chrome (Android)</strong> atau <strong>Safari Utama (iPhone/iPad)</strong> sebelum pukul 07.15 WIB, lalu masuk ke Kelas Ujian.</li>
      <li><strong>Jangan Buka Link dari WhatsApp (Khusus iPhone/iPad):</strong> Jangan klik tautan mentah di dalam aplikasi WhatsApp. Selalu buka dari browser Safari utama &rarr; menu <strong>Kelas</strong> &rarr; klik aktivitas ujian.</li>
      <li><strong>Pengaturan HP:</strong> Setel <em>Tanggal &amp; Waktu</em> ke <strong>Otomatis</strong>, atur <em>Screen Timeout</em> ke 10–30 menit, matikan fitur <em>Isi Otomatis Google (Autofill)</em>, dan aktifkan mode <em>Jangan Ganggu (DND)</em>.</li>
    </ul>
  </div>

  <div class="box">
    <h2>2. Saat Mengerjakan Soal</h2>
    <ul>
      <li><strong>Jangan Refresh Berulang:</strong> Jika halaman pagi masih bertuliskan <em>"Memuat..."</em>, tunggu antrian sejenak hingga halaman masuk—jangan tekan refresh terus-menerus.</li>
      <li><strong>Jangan Tap Terlalu Cepat:</strong> Beri jeda 1 detik saat menekan tombol <em>Berikutnya / Sebelumnya / Ke halaman tinjau</em> agar sentuhan tidak mengenai pilihan jawaban secara tidak sengaja.</li>
      <li><strong>Jangan Tekan Tombol Power:</strong> Menekan tombol power untuk mematikan/menyalakan layar dapat terbaca sebagai pelanggaran pindah layar.</li>
    </ul>
  </div>

  <div class="warn-box">
    <strong>3. PENYELAMATAN JAWABAN JIKA HP BERMASALAH ATAU GAGAL KIRIM:</strong>
    <ul style="margin-top:4px;">
      <li><strong>Ingin Ganti HP karena HP Macet/Baterai Habis:</strong> Buka <em>Halaman Tinjau</em> &rarr; klik tombol <strong>"Simpan Jawaban Sementara"</strong> terlebih dahulu baru pindah ke HP baru!</li>
      <li><strong>Gagal Kirim Jawaban ke Server:</strong> Jangan tutup browser dan jangan hapus cache! Klik tombol <strong>"Unduh Lembar Jawab"</strong> di halaman tinjau (jangan ubah nama/isi file), lalu serahkan file tersebut ke Pengawas Ruangan agar nilai tetap masuk.</li>
    </ul>
  </div>

  <div class="ss-row">
    <div class="ss-box"><img src="${imgSimpanUnduh}" /><div class="ss-cap">1. Halaman Tinjau: Tombol <em>Simpan Jawaban Sementara</em> &amp; <em>Unduh Lembar Jawab</em></div></div>
    <div class="ss-box"><img src="${imgSebSafari}" /><div class="ss-cap">2. Pengguna iPhone/iPad: Wajib buka dari Safari &gt; menu Kelas (bukan link WA)</div></div>
  </div>
</body>
</html>`;

  const items = [
    { name: '05_PANDUAN_PENILAIAN_GURU_1_LEMBAR', html: htmlGuru },
    { name: '06_PANDUAN_SINGKAT_SISWA_SEBELUM_UJIAN', html: htmlSiswa }
  ];

  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  for (const it of items) {
    const pdfPath = path.join(SHARE_PDF_DIR, `${it.name}.pdf`);
    const htmlArchPath = path.join(HTML_ARCHIVE_DIR, `${it.name}.html`);
    fs.writeFileSync(htmlArchPath, it.html, 'utf8');

    const page = await browser.newPage();
    await page.setContent(it.html, { waitUntil: 'load' });
    await page.waitForTimeout(600);
    await page.pdf({ path: pdfPath, format: 'A4', printBackground: true });
    await page.close();
    console.log('✓ Created Share PDF:', pdfPath, (fs.statSync(pdfPath).size / 1024).toFixed(1), 'KB');
  }

  await browser.close();
})();
