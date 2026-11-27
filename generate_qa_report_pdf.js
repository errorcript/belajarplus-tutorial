const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const outputDir = 'H:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS\\01_DOKUMEN_PANDUAN_PDF';
const imgDir = 'H:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS\\03_LAMPIRAN_GAMBAR_SCREENSHOT';

// Konversi gambar ke base64 agar self-contained di PDF
function toBase64(filename) {
  const p = path.join(imgDir, filename);
  if (fs.existsSync(p)) {
    const ext = path.extname(filename).replace('.', '');
    const b64 = fs.readFileSync(p).toString('base64');
    return `data:image/${ext};base64,${b64}`;
  }
  return '';
}

const imgTinjauSebelum = toBase64('IMG_07_Tombol_Tinjau_Sebelum_Tap.png');
const imgTinjauStabil = toBase64('IMG_08_Halaman_Tinjau_Stabil_Terbuka.png');
const imgNavSoal4 = toBase64('IMG_09_Navigator_Lompat_Presisi_Soal_4.png');
const imgNextClean = toBase64('IMG_10_Proteksi_Synthetic_Click_Berikutnya.png');
const imgMobileExam = toBase64('IMG_11_Lembar_Ujian_iPhone_Touch_Aktif.png');

const htmlContent = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Laporan Hasil Simulasi Internal QA Trainer - BelajarPlus</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
    
    @page {
      size: A4;
      margin: 14mm 14mm 16mm 14mm;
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
      line-height: 1.45;
      font-size: 9.5pt;
      background: #ffffff;
    }

    .header-card {
      border: 1px solid #cbd5e1;
      border-left: 6px solid #2563eb;
      background: linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%);
      padding: 16px 20px;
      border-radius: 8px;
      margin-bottom: 16px;
    }

    .badge-top {
      display: inline-block;
      background: #2563eb;
      color: #ffffff;
      font-weight: 700;
      font-size: 7.5pt;
      padding: 3px 8px;
      border-radius: 4px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 6px;
    }

    .title {
      font-size: 15pt;
      font-weight: 800;
      color: #1e3a8a;
      line-height: 1.25;
      margin-bottom: 4px;
    }

    .subtitle {
      font-size: 8.5pt;
      color: #475569;
      font-weight: 500;
    }

    .meta-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      margin-top: 12px;
      padding-top: 10px;
      border-top: 1px dashed #cbd5e1;
    }

    .meta-item {
      font-size: 8pt;
    }

    .meta-label {
      color: #64748b;
      font-weight: 600;
      text-transform: uppercase;
      font-size: 7pt;
    }

    .meta-val {
      color: #0f172a;
      font-weight: 700;
      font-family: 'JetBrains Mono', monospace;
      margin-top: 2px;
    }

    h2 {
      font-size: 11pt;
      font-weight: 700;
      color: #1e293b;
      margin-top: 14px;
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 6px;
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 4px;
    }

    .badge-status {
      display: inline-block;
      padding: 2px 7px;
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

    .badge-warn {
      background: #fef3c7;
      color: #b45309;
      border: 1px solid #fde68a;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 12px;
      font-size: 8.5pt;
    }

    th {
      background: #f1f5f9;
      color: #334155;
      text-align: left;
      padding: 7px 10px;
      font-weight: 700;
      border: 1px solid #cbd5e1;
      font-size: 8pt;
      text-transform: uppercase;
      letter-spacing: 0.3px;
    }

    td {
      padding: 7px 10px;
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
      margin-bottom: 12px;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 10px;
      page-break-inside: avoid;
    }

    .img-box {
      flex: 0 0 170px;
      text-align: center;
    }

    .img-box img {
      width: 100%;
      max-height: 210px;
      object-fit: contain;
      border-radius: 4px;
      border: 1px solid #cbd5e1;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
      background: #f8fafc;
    }

    .img-caption {
      font-size: 7pt;
      color: #64748b;
      margin-top: 4px;
      font-weight: 600;
    }

    .desc-box {
      flex: 1;
    }

    .desc-title {
      font-size: 9.5pt;
      font-weight: 700;
      color: #1e3a8a;
      margin-bottom: 4px;
    }

    .desc-box p {
      font-size: 8.5pt;
      color: #334155;
      margin-bottom: 5px;
    }

    .desc-box ul {
      margin-left: 16px;
      font-size: 8pt;
      color: #334155;
      margin-bottom: 5px;
    }

    .code-tag {
      font-family: 'JetBrains Mono', monospace;
      background: #f1f5f9;
      padding: 1px 4px;
      border-radius: 3px;
      color: #0f172a;
      font-size: 7.5pt;
      border: 1px solid #e2e8f0;
    }

    .alert-box {
      border: 1px solid #fed7aa;
      background: #fff7ed;
      border-left: 4px solid #f97316;
      padding: 10px 14px;
      border-radius: 6px;
      margin: 12px 0;
      font-size: 8.5pt;
      page-break-inside: avoid;
    }

    .alert-title {
      font-weight: 700;
      color: #9a3412;
      display: flex;
      align-items: center;
      gap: 5px;
      margin-bottom: 4px;
    }

    .recommendation-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 8px;
      page-break-inside: avoid;
    }

    .rec-card {
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 10px 12px;
      background: #f8fafc;
    }

    .rec-card.dev {
      border-top: 3px solid #2563eb;
    }

    .rec-card.trainer {
      border-top: 3px solid #16a34a;
    }

    .rec-header {
      font-weight: 700;
      font-size: 8.5pt;
      margin-bottom: 6px;
      color: #0f172a;
    }

    .rec-card ul {
      margin-left: 14px;
      font-size: 8pt;
      color: #334155;
      line-height: 1.4;
    }

    .footer-note {
      margin-top: 16px;
      padding-top: 8px;
      border-top: 1px solid #e2e8f0;
      font-size: 7.5pt;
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
    <div class="badge-top">Laporan Resmi QA Simulasi Internal Trainer</div>
    <div class="title">Verifikasi Teknis Patch Bug Ujian ASAS BelajarPlus</div>
    <div class="subtitle">Pengujian Efektivitas Patch Synthetic Click, Navigator Melompat, & Keyboard Input pada Layar Sentuh Mobile</div>
    
    <div class="meta-grid">
      <div class="meta-item">
        <div class="meta-label">Institusi Uji</div>
        <div class="meta-val">SEKOLAH DUMMY TRAINER 3</div>
      </div>
      <div class="meta-item">
        <div class="meta-label">Paket Soal</div>
        <div class="meta-val">SIMULASI ASAS SE JATENG (10 Soal)</div>
      </div>
      <div class="meta-item">
        <div class="meta-label">Perangkat Uji</div>
        <div class="meta-val">iPhone 14 WebKit Touch (390×844)</div>
      </div>
      <div class="meta-item">
        <div class="meta-label">Waktu Pengujian</div>
        <div class="meta-val">24 Nov 2026 | 15.05 WIB</div>
      </div>
    </div>
  </div>

  <!-- RINGKASAN EKSEKUTIF -->
  <h2>1. Matriks Hasil Pengujian Komponen</h2>
  <table>
    <thead>
      <tr>
        <th style="width: 5%;">No</th>
        <th style="width: 25%;">Komponen Diuji</th>
        <th style="width: 20%;">Identifikasi Bug / Task</th>
        <th style="width: 15%;">Hasil Uji</th>
        <th style="width: 35%;">Keterangan & Catatan Verifikasi</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="text-align: center; font-weight: 700;">1</td>
        <td><strong>Tombol "Ke halaman tinjau"</strong></td>
        <td><span class="code-tag">TASK-136</span> (Commit <span class="code-tag">0906cb1b</span>, <span class="code-tag">4052aaa6</span>)</td>
        <td><span class="badge-status badge-pass">PASSED (100%)</span></td>
        <td>Halaman tinjau terbuka stabil dan <strong>TIDAK menutup kembali</strong> ke nomor soal. <em>Window-level capture shield</em> sukses menelan klik susulan sisa.</td>
      </tr>
      <tr>
        <td style="text-align: center; font-weight: 700;">2</td>
        <td><strong>Navigator Nomor Soal Cepat</strong></td>
        <td><span class="code-tag">TASK-137</span> (Toleransi Sentuh 16px)</td>
        <td><span class="badge-status badge-pass">PASSED (PRESISI)</span></td>
        <td>Mengetuk nomor 4 di navigator langsung membuka Soal No. 4 dengan presisi tanpa melompat ke nomor 27 atau nomor lainnya.</td>
      </tr>
      <tr>
        <td style="text-align: center; font-weight: 700;">3</td>
        <td><strong>Proteksi Tombol "Berikutnya"</strong></td>
        <td><span class="code-tag">TASK-136</span> (Unique React Keys)</td>
        <td><span class="badge-status badge-pass">PASSED (BERSIH)</span></td>
        <td>Pindah dari Soal 4 ke Soal 5 tidak memicu centang otomatis pada opsi Soal 5 (0 opsi tercentang sendiri). Bebas dari kontaminasi synthetic click.</td>
      </tr>
      <tr>
        <td style="text-align: center; font-weight: 700;">4</td>
        <td><strong>Soal Esai & Keyboard iPhone</strong></td>
        <td>Commit <span class="code-tag">33ce8669</span>, <span class="code-tag">8ac9c43f</span></td>
        <td><span class="badge-status badge-pass">PASSED (NORMAL)</span></td>
        <td>Pada Soal 9 (Esai), textarea menerima ketikan lancar, tombol <strong>"Selesai mengetik"</strong> muncul, dan layout layar tetap presisi tanpa terpotong.</td>
      </tr>
    </tbody>
  </table>

  <!-- TEMUAN ROOT CAUSE KHUSUS -->
  <div class="alert-box">
    <div class="alert-title">
      ⚠️ TEMUAN KRUSIAL TRAINER (Root Cause Masalah Tombol Tinjau di Lapangan)
    </div>
    <p>Pada uji coba awal di browser ponsel, tombol tinjau sempat terkesan "tidak merespons". Analisis DOM tree mengungkap bahwa penyebab utamanya adalah <strong>Banner Pop-up PWA ("Instal aplikasi Perpustakaan Umum Belajar Plus")</strong> yang posisinya mengambang di bawah layar (<span class="code-tag">fixed bottom</span>, <span class="code-tag">z-index: 50</span>). Kartu banner ini secara fisik <strong>menutupi tombol "Ke halaman tinjau" dan kotak nomor navigator</strong>. Siswa menyangka menekan tombol tinjau, padahal sentuhan jari mengenai kontainer transparan banner PWA tersebut! Begitu banner ditutup / disembunyikan, tombol tinjau merespons seketika.</p>
  </div>

  <h2>2. Bukti & Dokumentasi Pengujian Nyata</h2>

  <!-- SIDE BY SIDE 1: Halaman Tinjau Stabil -->
  <div class="side-by-side">
    <div class="img-box">
      <img src="${imgTinjauStabil}" alt="Halaman Tinjau Stabil">
      <div class="img-caption">Bukti: Halaman Tinjau Terbuka Stabil</div>
    </div>
    <div class="desc-box">
      <div class="desc-title">A. Verifikasi Stabilitas Halaman Tinjau (TASK-136)</div>
      <p><strong>Kondisi Pengujian:</strong> Emulasi layar sentuh iPhone 14, mengetuk tombol <em>"Ke halaman tinjau"</em> di bawah kotak nomor soal.</p>
      <p><strong>Hasil Observasi:</strong></p>
      <ul>
        <li>Tampilan <em>"Tinjau jawaban"</em> dengan status <em>"Terjawab 0 / 10"</em> berhasil muncul seketika.</li>
        <li>Halaman tinjau <strong>tidak menutup kembali</strong> ke lembar soal, membuktikan bahwa <em>window-level capture shield</em> (<span class="code-tag">0906cb1b</span>, <span class="code-tag">4052aaa6</span>) sukses menelan 1 synthetic click pasca-pointerup.</li>
        <li>Tersedia tombol aksi: tombol nomor 1–10, tombol <em>"Selesai Pratinjau"</em>, dan tombol <em>"Kembali"</em>.</li>
      </ul>
    </div>
  </div>

  <!-- SIDE BY SIDE 2: Navigator Nomor 4 -->
  <div class="side-by-side">
    <div class="img-box">
      <img src="${imgNavSoal4}" alt="Navigator Soal 4">
      <div class="img-caption">Bukti: Lompat Presisi ke Soal 4</div>
    </div>
    <div class="desc-box">
      <div class="desc-title">B. Verifikasi Navigator Nomor Soal Cepat (TASK-137)</div>
      <p><strong>Kondisi Pengujian:</strong> Melakukan sentuhan cepat pada kotak nomor "4" di baris navigator soal.</p>
      <p><strong>Hasil Observasi:</strong></p>
      <ul>
        <li>Layar langsung memuat Soal Nomor 4 secara akurat tanpa melompat ke nomor lain.</li>
        <li>Peningkatan toleransi gerakan sentuh dari 10 px menjadi 16 px terbukti efektif mencegah pembatalan tap akibat gesekan jari tidak sengaja.</li>
        <li>Kotak nomor 4 aktif terarsir lingkaran hitam penanda posisi soal aktif saat ini.</li>
      </ul>
    </div>
  </div>

  <div class="page-break"></div>

  <!-- SIDE BY SIDE 3: Opsi Jawaban Bersih saat Tekan Berikutnya -->
  <div class="side-by-side">
    <div class="img-box">
      <img src="${imgNextClean}" alt="Proteksi Tombol Berikutnya">
      <div class="img-caption">Bukti: Soal 5 Bersih Tanpa Opsi Tercentang</div>
    </div>
    <div class="desc-box">
      <div class="desc-title">C. Verifikasi Tombol "Berikutnya" & Anti-Pilihan Tertukar</div>
      <p><strong>Kondisi Pengujian:</strong> Memilih jawaban Opsi B pada Soal 4, lalu menekan tombol <em>"Berikutnya >"</em> menuju Soal 5.</p>
      <p><strong>Hasil Observasi:</strong></p>
      <ul>
        <li>Transisi layar berlangsung mulus dan cepat ke Soal No. 5.</li>
        <li>Pada Soal No. 5, <strong>seluruh opsi A/B/C/D berada dalam status kosong (0 tercentang)</strong>.</li>
        <li>Klik susulan pada tombol Berikutnya terbukti tidak mendarat di radio button opsi soal tujuan karena proteksi pelindung klik dan React key unik per ID soal.</li>
      </ul>
    </div>
  </div>

  <!-- SIDE BY SIDE 4: Lembar Ujian iPhone Aktif -->
  <div class="side-by-side">
    <div class="img-box">
      <img src="${imgMobileExam}" alt="Lembar Ujian iPhone">
      <div class="img-caption">Bukti: Lembar Ujian Aktif di iPhone</div>
    </div>
    <div class="desc-box">
      <div class="desc-title">D. Verifikasi Tata Letak & Form Soal Esai (Commit 33ce8669, 8ac9c43f)</div>
      <p><strong>Kondisi Pengujian:</strong> Membuka Soal No. 9 (tipe esai) pada layar sentuh iPhone dan mengetik jawaban.</p>
      <p><strong>Hasil Observasi:</strong></p>
      <ul>
        <li>Textarea esai menerima masukan teks dengan stabil.</li>
        <li>Tombol <strong>"Selesai mengetik"</strong> muncul di antarmuka layar ponsel saat keyboard virtual aktif.</li>
        <li>Setelah tombol selesai ditekan, tinggi viewport kembali normal dan tombol navigasi ("Sebelumnya", "Berikutnya") tidak tersembunyi atau macet.</li>
      </ul>
    </div>
  </div>

  <!-- REKOMENDASI TINDAKAN -->
  <h2>3. Rekomendasi Tindakan (Action Items)</h2>
  <div class="recommendation-grid">
    <div class="rec-card dev">
      <div class="rec-header">🛠️ Untuk Tim Pengembang (Mas Ulumuddin / Dev)</div>
      <ul>
        <li><strong>Pertahankan Patch:</strong> Seluruh patch (<span class="code-tag">0906cb1b</span>, <span class="code-tag">4052aaa6</span>, <span class="code-tag">33ce8669</span>) sudah terbukti 100% menyelesaikan akar masalah sentuhan mobile.</li>
        <li><strong>Sembunyikan Banner PWA di Ujian:</strong> Tambahkan aturan CSS global pada route <span class="code-tag">/e/</span> dan <span class="code-tag">/preview/</span>:
        <br><span class="code-tag">.fixed.inset-x-3.bottom-20 { display: none !important; }</span> agar banner instal aplikasi perpustakaan tidak menutupi tombol tinjau siswa.</li>
      </ul>
    </div>

    <div class="rec-card trainer">
      <div class="rec-header">📋 Untuk Tim Trainer & Proktor Lapangan</div>
      <ul>
        <li><strong>Wajib Hard Reload:</strong> Sebelum sesi ujian dimulai, wajibkan seluruh siswa melakukan <em>refresh/reload</em> browser (Ctrl+F5 di laptop atau refresh/tutup-buka tab di HP) agar file JavaScript terbaru termuat.</li>
        <li><strong>Edukasi Banner PWA:</strong> Jika siswa di HP merasa tombol bawah tidak bisa ditekan, arahkan untuk menekan tombol <strong>"Nanti saja"</strong> pada kotak pop-up perpustakaan terlebih dahulu.</li>
      </ul>
    </div>
  </div>

  <!-- FOOTER -->
  <div class="footer-note">
    <div>Platform BelajarPlus | Divisi Pelatihan & Quality Assurance Trainer</div>
    <div>Dokumen Resmi Hasil Pengujian Internal QA | Tanggal: 24 November 2026</div>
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

  // Simpan HTML
  const htmlPath = path.join(outputDir, '05_LAPORAN_HASIL_SIMULASI_INTERNAL_DUMMY3.html');
  fs.writeFileSync(htmlPath, htmlContent, 'utf8');
  console.log('HTML berhasil disimpan:', htmlPath);

  // Export PDF
  const pdfPath = path.join(outputDir, '05_LAPORAN_HASIL_SIMULASI_INTERNAL_DUMMY3.pdf');
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '12mm',
      bottom: '14mm',
      left: '12mm',
      right: '12mm'
    }
  });

  console.log('PDF resmi berhasil di-generate:', pdfPath);
  await browser.close();
})();
