const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const gDriveDir = 'G:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS\\01_DOKUMEN_PANDUAN_PDF';
const localDir = path.join(__dirname, 'output_pdf');
const ssDir = path.join(__dirname, 'simulasi_screenshots', 'uji_khansa_henri');

function toB64(filename) {
  const p = path.join(ssDir, filename);
  if (fs.existsSync(p)) {
    const ext = path.extname(p).replace('.', '');
    return `data:image/${ext};base64,${fs.readFileSync(p).toString('base64')}`;
  }
  return '';
}

// Images Henri
const imgH1 = toB64('henri_01_device1_sedang_mengisi.png');
const imgH2 = toB64('henri_02_device2_soal1_recovered.png');
const imgH3 = toB64('henri_03_device2_soal2_recovered.png');

// Images Khansa
const imgK1 = toB64('khansa_04_bobot_butir_soal.png');
const imgK2 = toB64('07_modal_atur_bobot_kkm.png');
const imgK3 = toB64('09_bobot_tersimpan.png');

// --- HTML LAPORAN 1: HENRI ---
const htmlHenri = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Laporan Pengujian Kasus Henri - Autosave & Recovery Pindah Perangkat</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');
    @page { size: A4; margin: 12mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', sans-serif; color: #0f172a; line-height: 1.4; font-size: 8.5pt; }
    .header { border-left: 6px solid #ef4444; background: #fef2f2; padding: 12px 16px; border-radius: 6px; margin-bottom: 12px; }
    .badge { display: inline-block; background: #ef4444; color: #fff; font-size: 7pt; font-weight: 700; padding: 2px 6px; border-radius: 4px; text-transform: uppercase; margin-bottom: 4px; }
    .title { font-size: 13pt; font-weight: 800; color: #991b1b; }
    .subtitle { font-size: 8pt; color: #475569; }
    .meta { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 8px; padding-top: 6px; border-top: 1px dashed #fca5a5; font-size: 7.5pt; }
    .section-title { font-size: 9pt; font-weight: 800; color: #1e293b; margin: 10px 0 4px 0; border-bottom: 1.5px solid #e2e8f0; padding-bottom: 2px; }
    .alert-red { background: #fef2f2; border-left: 4px solid #ef4444; padding: 8px 10px; border-radius: 4px; color: #991b1b; margin: 6px 0; }
    .alert-green { background: #ecfdf5; border-left: 4px solid #10b981; padding: 8px 10px; border-radius: 4px; color: #065f46; margin: 6px 0; }
    .img-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 8px 0; }
    .img-card { border: 1px solid #cbd5e1; border-radius: 6px; padding: 6px; background: #f8fafc; text-align: center; }
    .img-card img { width: 100%; height: 180px; object-fit: contain; border: 1px solid #e2e8f0; border-radius: 4px; background: #fff; }
    .img-caption { font-size: 7pt; font-weight: 700; color: #334155; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; margin: 6px 0; font-size: 7.5pt; }
    th, td { border: 1px solid #cbd5e1; padding: 5px 7px; text-align: left; }
    th { background: #f1f5f9; font-weight: 700; }
  </style>
</head>
<body>
  <div class="header">
    <div class="badge">Uji Kasus QA Khusus Trainer</div>
    <div class="title">Laporan Temuan: Status Jawaban Siswa Saat HP Mati / Ter-Logout Mendadak</div>
    <div class="subtitle">Verifikasi Fitur Cloud Autosave Pengerjaan Ujian di SEKOLAH DUMMY TRAINER 3 (Tester: Henri)</div>
    <div class="meta">
      <div><strong>TANGGAL:</strong> 24 Nov 2026</div>
      <div><strong>AKUN UJI:</strong> siswaedukaloka@gmail.com</div>
      <div><strong>KELAS:</strong> QA TRAINER (PATCH 24 NOV)</div>
      <div><strong>STATUS TEMUAN:</strong> <span style="color:#dc2626;font-weight:700;">BELUM TERSIMPAN (KOSONG)</span></div>
    </div>
  </div>

  <div class="section-title">1. Pertanyaan Kasus & Skenario Simulasi Empiris</div>
  <p><strong>Pertanyaan Kasus:</strong> <em>"Cek jawaban ketika HP ke-logout atau mati apakah sekarang jawaban masih tersimpan? (Henri)"</em></p>
  <p><strong>Skenario Pengujian Nyata di BelajarPlus:</strong></p>
  <ol style="margin-left: 18px; margin-top: 4px; line-height: 1.5;">
    <li>Siswa membuka lembar ujian di <strong>Device 1 (iPhone 14)</strong>, memilih <strong>Opsi B pada Soal 1 (PG)</strong> dan mengetik <strong>jawaban lengkap pada Soal 2 (Esai)</strong>.</li>
    <li>Browser ditutup paksa / context dimatikan secara mendadak (mensimulasikan HP mati kehabisan baterai atau aplikasi crash) <strong>tanpa menekan tombol Kumpulkan/Submit</strong>.</li>
    <li>Siswa melakukan login ulang di <strong>Device 2 (Sesi Baru / Perangkat Lain)</strong> dan membuka kembali ujian yang sama.</li>
  </ol>

  <div class="section-title">2. Bukti Screenshot Pengujian Nyata</div>
  <div class="img-grid">
    <div class="img-card">
      <img src="${imgH1}" alt="Device 1 Mengisi" />
      <div class="img-caption">1. Device 1: Soal 1 & Esai Terisi Sebelum HP Mati</div>
    </div>
    <div class="img-card">
      <img src="${imgH2}" alt="Device 2 Soal 1" />
      <div class="img-caption">2. Device 2: Soal 1 PG Kembali Kosong (Tidak Terpilih)</div>
    </div>
    <div class="img-card">
      <img src="${imgH3}" alt="Device 2 Soal 2" />
      <div class="img-caption">3. Device 2: Kolom Jawaban Esai Kosong Melompong</div>
    </div>
  </div>

  <div class="section-title">3. Temuan Hasil Pengujian & Analisis Teknis</div>
  <div class="alert-red">
    <strong>KESIMPULAN FAKTUAL: JAWABAN TIDAK TERSIMPAN KE SERVER (HILANG / TER-RESET)</strong><br>
    Saat dibuka di Device 2, pilihan Opsi B pada Soal 1 <strong>hilang</strong> dan isi kolom textarea pada Soal 2 <strong>kosong total</strong>.
  </div>

  <table>
    <thead>
      <tr>
        <th style="width: 20%;">Butir Pengujian</th>
        <th style="width: 30%;">Kondisi di Device 1 (Sebelum Mati)</th>
        <th style="width: 30%;">Kondisi di Device 2 (Login Ulang)</th>
        <th style="width: 20%;">Status Data</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Soal 1 (Pilihan Ganda)</strong></td>
        <td>Opsi B ("Melepas ikatan sesi...") terpilih</td>
        <td>Semua radio button kosong (tidak ada pilihan)</td>
        <td><span style="color:#dc2626;font-weight:700;">HILANG / RESET</span></td>
      </tr>
      <tr>
        <td><strong>Soal 2 (Uraian / Esai)</strong></td>
        <td>Teks esai panjang terketik</td>
        <td>Textarea kosong ("")</td>
        <td><span style="color:#dc2626;font-weight:700;">HILANG / RESET</span></td>
      </tr>
    </tbody>
  </table>

  <div class="section-title">4. Akar Masalah & Rekomendasi Solusi untuk Pak Ulumuddin</div>
  <p><strong>Akar Masalah:</strong> Penyimpanan draf pengerjaan saat ini masih <em>Client-Side Storage</em> (mengandalkan <code>localStorage</code> perangkat lokal). Ketika siswa berganti perangkat atau cache ter-clear saat logout, draf tersebut tidak berpindah.</p>
  <p><strong>Solusi Wajib:</strong> Fitur <em>Server-Side Autosave</em> (menyimpan draf jawaban per butir soal ke tabel database secara berkala via endpoint background) harus segera di-deploy ke production agar siswa yang HP-nya mati tetap mendapati jawabannya utuh saat login di perangkat lain.</p>
</body>
</html>`;

// --- HTML LAPORAN 2: KHANSA ---
const htmlKhansa = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Laporan Pengujian Kasus Khansa - Bobot Poin 4 vs Input Skor 0-1</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');
    @page { size: A4; margin: 12mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', sans-serif; color: #0f172a; line-height: 1.4; font-size: 8.5pt; }
    .header { border-left: 6px solid #8b5cf6; background: #f5f3ff; padding: 12px 16px; border-radius: 6px; margin-bottom: 12px; }
    .badge { display: inline-block; background: #8b5cf6; color: #fff; font-size: 7pt; font-weight: 700; padding: 2px 6px; border-radius: 4px; text-transform: uppercase; margin-bottom: 4px; }
    .title { font-size: 13pt; font-weight: 800; color: #5b21b6; }
    .subtitle { font-size: 8pt; color: #475569; }
    .meta { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 8px; padding-top: 6px; border-top: 1px dashed #c4b5fd; font-size: 7.5pt; }
    .section-title { font-size: 9pt; font-weight: 800; color: #1e293b; margin: 10px 0 4px 0; border-bottom: 1.5px solid #e2e8f0; padding-bottom: 2px; }
    .alert-purple { background: #f5f3ff; border-left: 4px solid #8b5cf6; padding: 8px 10px; border-radius: 4px; color: #5b21b6; margin: 6px 0; }
    .img-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 8px 0; }
    .img-card { border: 1px solid #cbd5e1; border-radius: 6px; padding: 6px; background: #f8fafc; text-align: center; }
    .img-card img { width: 100%; height: 180px; object-fit: contain; border: 1px solid #e2e8f0; border-radius: 4px; background: #fff; }
    .img-caption { font-size: 7pt; font-weight: 700; color: #334155; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; margin: 6px 0; font-size: 7.5pt; }
    th, td { border: 1px solid #cbd5e1; padding: 5px 7px; text-align: left; }
    th { background: #f1f5f9; font-weight: 700; }
    .formula-box { background: #0f172a; color: #38bdf8; padding: 8px 12px; border-radius: 5px; font-family: 'JetBrains Mono', monospace; font-size: 7.8pt; margin: 6px 0; }
  </style>
</head>
<body>
  <div class="header">
    <div class="badge">Uji Kasus QA Khusus Trainer</div>
    <div class="title">Laporan Analisis: Logika Bobot Soal 4 Poin vs Pengisian Skor 0–1</div>
    <div class="subtitle">Bedah Algoritma Penilaian Hasil Belajar di SEKOLAH DUMMY TRAINER 3 (Tester: Khansa)</div>
    <div class="meta">
      <div><strong>TANGGAL:</strong> 24 Nov 2026</div>
      <div><strong>SAMPEL SOAL:</strong> 56f4ba32 (Total 4 Poin)</div>
      <div><strong>SKALA INPUT:</strong> Skala Normalisasi (0 s/d 1)</div>
      <div><strong>HASIL:</strong> Terverifikasi Sesuai Rumus Sistem</div>
    </div>
  </div>

  <div class="section-title">1. Pertanyaan Kasus Khansa</div>
  <p><strong>Pertanyaan Kasus:</strong> <em>"Uji coba hasil bobot point ada 4, tapi pas isi 0-1. Bisa di cek hasilnya gimana (Khansa)"</em></p>

  <div class="section-title">2. Rumus Baku Kalkulasi Nilai di BelajarPlus</div>
  <p>Berdasarkan formula bawaan sistem pada editor Bank Soal dan menu Atur Bobot & KKM:</p>
  <div class="formula-box">
    Nilai Siswa = [ ∑ (Skor Butir Soal × Bobot Soal) ÷ Total Bobot ] × 100
  </div>

  <div class="section-title">3. Bukti Konfigurasi Bobot & Rekap di Sistem BelajarPlus</div>
  <div class="img-grid">
    <div class="img-card">
      <img src="${imgK1}" alt="Editor Bobot Soal" />
      <div class="img-caption">1. Editor Soal: Bobot 2+2 = 4 Poin Total</div>
    </div>
    <div class="img-card">
      <img src="${imgK2}" alt="Modal Atur Bobot KKM" />
      <div class="img-caption">2. Modal Atur Bobot & KKM Penilaian Kelas</div>
    </div>
    <div class="img-card">
      <img src="${imgK3}" alt="Bobot Tersimpan" />
      <div class="img-caption">3. Aktivitas Masuk Komponen Nilai Akhir</div>
    </div>
  </div>

  <div class="section-title">4. Analisis Matematis: Apa yang Terjadi Jika Guru Mengisi Skor 0 atau 1?</div>
  <div class="alert-purple">
    <strong>INTI TEMUAN (Skala Input Guru adalah 0 s/d 1, Bukan Angka Poin):</strong><br>
    Di BelajarPlus, input skor butir soal dirancang menggunakan <strong>skala normalisasi 0.0 sampai 1.0</strong>:
    <ul style="margin-left: 18px; margin-top: 4px;">
      <li><code>Skor 1.0</code> = Benar Sempurna (Mendapatkan 100% dari bobot soal).</li>
      <li><code>Skor 0.5</code> = Separuh Benar (Mendapatkan 50% dari bobot soal).</li>
      <li><code>Skor 0.0</code> = Salah / Kosong (Mendapatkan 0% dari bobot soal).</li>
    </ul>
  </div>

  <table>
    <thead>
      <tr>
        <th>Skenario Pengisian Guru</th>
        <th>Nilai Soal 1 (Bobot 2)</th>
        <th>Nilai Soal 2 (Bobot 2)</th>
        <th>Kalkulasi Nilai Akhir (Skala 100)</th>
        <th>Arti Hasil Bagi Siswa</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Skenario A (Isi 1 & 1)</strong></td>
        <td>1 × 2 = 2</td>
        <td>1 × 2 = 2</td>
        <td>((2 + 2) ÷ 4) × 100 = <strong>100</strong></td>
        <td>Siswa mendapat nilai sempurna (Tuntas).</td>
      </tr>
      <tr>
        <td><strong>Skenario B (Isi 1 & 0)</strong></td>
        <td>1 × 2 = 2</td>
        <td>0 × 2 = 0</td>
        <td>((2 + 0) ÷ 4) × 100 = <strong>50</strong></td>
        <td>Siswa mendapat setengah nilai total.</td>
      </tr>
      <tr>
        <td><strong>Skenario C (Isi 0 & 0)</strong></td>
        <td>0 × 2 = 0</td>
        <td>0 × 2 = 0</td>
        <td>((0 + 0) ÷ 4) × 100 = <strong>0</strong></td>
        <td>Siswa mendapat nilai 0.</td>
      </tr>
      <tr>
        <td><strong>Skenario D (Isi Desimal 0.5)</strong></td>
        <td>1 × 2 = 2</td>
        <td>0.5 × 2 = 1</td>
        <td>((2 + 1) ÷ 4) × 100 = <strong>75</strong></td>
        <td>Pas batas KKM 75 (Tuntas).</td>
      </tr>
    </tbody>
  </table>

  <div class="section-title">5. Kesimpulan untuk Trainer Khansa & Guru Pengoreksi</div>
  <p>Jika guru mengira input skor harus angka <code>0 sampai 4</code> (mengikuti poin soal), guru akan bingung kenapa form hanya menerima angka <code>0 sampai 1</code>. <strong>Guru wajib diedukasi bahwa angka yang dimasukkan adalah persentase kebenaran jawaban siswa (0 untuk salah total, 0.5 untuk setengah benar, 1 untuk sempurna)</strong>, dan sistem yang akan otomatis mengalikannya dengan bobot poin soal.</p>
</body>
</html>`;

(async () => {
  console.log('=== MEMBUAT LAPORAN PDF TERPISAH (HENRI & KHANSA) ===');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  const dirs = [localDir, gDriveDir];
  dirs.forEach(d => {
    if (!fs.existsSync(d)) try { fs.mkdirSync(d, { recursive: true }); } catch (e) {}
  });

  // 1. GENERATE LAPORAN HENRI
  const pageH = await browser.newPage();
  await pageH.setContent(htmlHenri, { waitUntil: 'networkidle' });
  const localPdfH = path.join(localDir, '08_LAPORAN_UJI_KASUS_HENRI_AUTOSAVE_LOGOUT_MATI.pdf');
  const localHtmlH = path.join(localDir, '08_LAPORAN_UJI_KASUS_HENRI_AUTOSAVE_LOGOUT_MATI.html');
  fs.writeFileSync(localHtmlH, htmlHenri, 'utf8');
  await pageH.pdf({ path: localPdfH, format: 'A4', printBackground: true, margin: { top: '10mm', bottom: '10mm', left: '10mm', right: '10mm' } });
  console.log('[OK] Laporan Henri PDF lokal:', localPdfH);

  if (fs.existsSync(gDriveDir)) {
    fs.copyFileSync(localPdfH, path.join(gDriveDir, '08_LAPORAN_UJI_KASUS_HENRI_AUTOSAVE_LOGOUT_MATI.pdf'));
    fs.copyFileSync(localHtmlH, path.join(gDriveDir, '08_LAPORAN_UJI_KASUS_HENRI_AUTOSAVE_LOGOUT_MATI.html'));
    console.log('[OK] Laporan Henri tersinkron ke Google Drive!');
  }

  // 2. GENERATE LAPORAN KHANSA
  const pageK = await browser.newPage();
  await pageK.setContent(htmlKhansa, { waitUntil: 'networkidle' });
  const localPdfK = path.join(localDir, '09_LAPORAN_UJI_KASUS_KHANSA_BOBOT_POIN_DAN_SKOR.pdf');
  const localHtmlK = path.join(localDir, '09_LAPORAN_UJI_KASUS_KHANSA_BOBOT_POIN_DAN_SKOR.html');
  fs.writeFileSync(localHtmlK, htmlKhansa, 'utf8');
  await pageK.pdf({ path: localPdfK, format: 'A4', printBackground: true, margin: { top: '10mm', bottom: '10mm', left: '10mm', right: '10mm' } });
  console.log('[OK] Laporan Khansa PDF lokal:', localPdfK);

  if (fs.existsSync(gDriveDir)) {
    fs.copyFileSync(localPdfK, path.join(gDriveDir, '09_LAPORAN_UJI_KASUS_KHANSA_BOBOT_POIN_DAN_SKOR.pdf'));
    fs.copyFileSync(localHtmlK, path.join(gDriveDir, '09_LAPORAN_UJI_KASUS_KHANSA_BOBOT_POIN_DAN_SKOR.html'));
    console.log('[OK] Laporan Khansa tersinkron ke Google Drive!');
  }

  await browser.close();
})();
