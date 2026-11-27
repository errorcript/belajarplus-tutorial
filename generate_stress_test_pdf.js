const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const gDriveDir = 'G:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS\\01_DOKUMEN_PANDUAN_PDF';
const localDir = path.join(__dirname, 'output_pdf');

const htmlContent = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Laporan Hasil Uji Beban & Stress Test Concurrency BelajarPlus</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');
    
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
      line-height: 1.45;
      font-size: 8.5pt;
      background: #ffffff;
    }

    .header-card {
      border: 1px solid #cbd5e1;
      border-left: 6px solid #4f46e5;
      background: linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%);
      padding: 14px 18px;
      border-radius: 8px;
      margin-bottom: 14px;
    }

    .badge-top {
      display: inline-block;
      background: #4f46e5;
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
      font-size: 13.5pt;
      font-weight: 800;
      color: #312e81;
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
      font-size: 6.8pt;
    }

    .meta-val {
      color: #0f172a;
      font-weight: 700;
    }

    .metric-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin-bottom: 12px;
    }

    .metric-box {
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 10px;
      background: #f8fafc;
      text-align: center;
    }

    .metric-num {
      font-size: 15pt;
      font-weight: 800;
      color: #4f46e5;
      font-family: 'JetBrains Mono', monospace;
      line-height: 1.1;
    }

    .metric-title {
      font-size: 7.2pt;
      font-weight: 700;
      color: #475569;
      text-transform: uppercase;
      margin-top: 2px;
    }

    .metric-sub {
      font-size: 6.8pt;
      color: #94a3b8;
    }

    .section-title {
      font-size: 9.5pt;
      font-weight: 800;
      color: #1e293b;
      margin: 12px 0 6px 0;
      padding-bottom: 3px;
      border-bottom: 1.5px solid #e2e8f0;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .section-icon {
      color: #4f46e5;
      font-weight: 800;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 8px 0 12px 0;
      font-size: 7.8pt;
    }

    th, td {
      border: 1px solid #cbd5e1;
      padding: 6px 8px;
      text-align: left;
    }

    th {
      background: #f1f5f9;
      color: #334155;
      font-weight: 700;
      text-transform: uppercase;
      font-size: 7pt;
    }

    .status-ok {
      color: #059669;
      font-weight: 700;
    }

    .status-warn {
      color: #d97706;
      font-weight: 700;
    }

    .status-critical {
      color: #dc2626;
      font-weight: 700;
    }

    .code-box {
      font-family: 'JetBrains Mono', monospace;
      background: #0f172a;
      color: #f8fafc;
      padding: 8px 10px;
      border-radius: 5px;
      font-size: 7pt;
      line-height: 1.4;
      margin: 6px 0 10px 0;
      overflow-x: auto;
    }

    .card {
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 10px 12px;
      margin-bottom: 10px;
      background: #ffffff;
    }

    .alert-box {
      background: #eff6ff;
      border-left: 4px solid #3b82f6;
      padding: 8px 12px;
      border-radius: 4px;
      margin: 8px 0;
      font-size: 8pt;
      color: #1e3a8a;
    }

    .alert-green {
      background: #ecfdf5;
      border-left: 4px solid #10b981;
      color: #065f46;
    }

    .alert-yellow {
      background: #fffbeb;
      border-left: 4px solid #f59e0b;
      color: #92400e;
    }

    .footer-note {
      margin-top: 16px;
      padding-top: 8px;
      border-top: 1px solid #e2e8f0;
      font-size: 7.2pt;
      color: #64748b;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>

  <!-- HEADER -->
  <div class="header-card">
    <div class="badge-top">Laporan Stress Test & Benchmark Concurrency</div>
    <div class="title">Hasil Pengujian Kapasitas Ekstrem Backend BelajarPlus (Hingga 17.072 Sockets Simultan)</div>
    <div class="subtitle">Simulasi Trafik Asesmen Mode Standar dengan Multi-Core Cluster pada SEKOLAH DUMMY TRAINER 3</div>
    
    <div class="meta-grid">
      <div class="meta-item">
        <div class="meta-label">Tanggal Pengujian</div>
        <div class="meta-val">24 November 2026 (Sore)</div>
      </div>
      <div class="meta-item">
        <div class="meta-label">Target Ujian & Kelas</div>
        <div class="meta-val">56f4ba32 · QA TRAINER</div>
      </div>
      <div class="meta-item">
        <div class="meta-label">Lingkungan Sistem</div>
        <div class="meta-val">Produksi (belajarplus.com)</div>
      </div>
      <div class="meta-item">
        <div class="meta-label">Platform Generator</div>
        <div class="meta-val">6-Core Ryzen Multi-Worker</div>
      </div>
    </div>
  </div>

  <!-- RINGKASAN METRIK UTAMA -->
  <div class="metric-grid">
    <div class="metric-box">
      <div class="metric-num">17.072</div>
      <div class="metric-title">Peak Active Sockets</div>
      <div class="metric-sub">Koneksi TCP Simultan</div>
    </div>
    <div class="metric-box">
      <div class="metric-num">1.626</div>
      <div class="metric-title">Throughput Puncak</div>
      <div class="metric-sub">Requests per Second (RPS)</div>
    </div>
    <div class="metric-box">
      <div class="metric-num">0</div>
      <div class="metric-title">HTTP 429 & 5xx</div>
      <div class="metric-sub">Zero Cloudflare Block / Crash</div>
    </div>
    <div class="metric-box">
      <div class="metric-num">8.387+</div>
      <div class="metric-title">Total 200 OK</div>
      <div class="metric-sub">Transaksi Sukses Backend</div>
    </div>
  </div>

  <!-- SECTION 1: LATAR BELAKANG & METODOLOGI -->
  <div class="section-title"><span class="section-icon">■</span> 1. Tujuan & Metodologi Pengujian</div>
  <p>Pengujian stres ini dilakukan untuk menguji ketahanan nyata arsitektur serverless dan database <strong>BelajarPlus</strong> dalam menghadapi lonjakan akses serentak saat pelaksanaan Asesmen Akhir Semester (ASAS). Pengujian menggunakan <strong>Throughput Pacing & Socket Pooling</strong> dengan script multi-core cluster yang mensimulasikan siswa riil di <strong>SEKOLAH DUMMY TRAINER 3</strong>.</p>
  
  <table style="margin-top:6px;">
    <thead>
      <tr>
        <th style="width: 25%;">Komponen Pengujian</th>
        <th style="width: 35%;">Parameter Teknis</th>
        <th style="width: 40%;">Tujuan Verifikasi</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Koneksi TCP Dinamis</strong></td>
        <td>15.884 s/d 21.000 sockets pool (Keep-Alive)</td>
        <td>Menguji daya tahan port OS dan connection pool gateway backend.</td>
      </tr>
      <tr>
        <td><strong>Distribusi Perilaku (Persona)</strong></td>
        <td>75% Tertib · 15% Pelanggaran Tab · 10% Spike</td>
        <td>Mensimulasikan pengerjaan normal, event blur pengawas, dan kirim jawaban serentak.</td>
      </tr>
      <tr>
        <td><strong>Target Endpoint</strong></td>
        <td>ServerFn TSR (Rule Loader, Auth, Build ID, Status)</td>
        <td>Mengukur latensi pemanggilan fungsi serverless Next.js / TanStack Start.</td>
      </tr>
    </tbody>
  </table>

  <!-- SECTION 2: TAHAPAN & HASIL EKSEKUSI -->
  <div class="section-title"><span class="section-icon">■</span> 2. Hasil Pengujian Bertahap (Ramping Phase)</div>
  <table>
    <thead>
      <tr>
        <th>Fase Pengujian</th>
        <th>Target Sockets</th>
        <th>RPS Puncak</th>
        <th>Rata-rata Latensi</th>
        <th>Error Rate (429 / 5xx)</th>
        <th>Status Performa Server</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Fase 1: Smoke Test</strong></td>
        <td>100 Sockets</td>
        <td>81 req/s</td>
        <td>138 – 171 ms</td>
        <td>0 / 0 (0%)</td>
        <td><span class="status-ok">SANGAT CEPAT (Optimal)</span></td>
      </tr>
      <tr>
        <td><strong>Fase 2: Baseline Sekolah</strong></td>
        <td>1.000 – 2.500 Sockets</td>
        <td>500 req/s</td>
        <td>800 ms – 1,8 s</td>
        <td>0 / 0 (0%)</td>
        <td><span class="status-ok">LANCAR (Tanpa Antrean)</span></td>
      </tr>
      <tr>
        <td><strong>Fase 3: Multi-Sekolah</strong></td>
        <td>3.000 – 6.000 Sockets</td>
        <td>1.047 req/s</td>
        <td>4,8 s – 17,8 s</td>
        <td>0 / 0 (0%)</td>
        <td><span class="status-warn">ANTREAN MENUMPUK (Backlog)</span></td>
      </tr>
      <tr>
        <td><strong>Fase 4: Extreme Multi-Core</strong></td>
        <td><strong>17.072 Sockets</strong></td>
        <td><strong>1.626 req/s</strong></td>
        <td>> 18 s (Timeout Client)</td>
        <td>0 / 0 (0%)</td>
        <td><span class="status-warn">SATURATED (Connection Pool Penuh)</span></td>
      </tr>
    </tbody>
  </table>

  <!-- SECTION 3: TEMUAN TEKNIS KRUSIAL -->
  <div class="section-title"><span class="section-icon">■</span> 3. Temuan Teknis & Karakteristik Backend BelajarPlus</div>

  <div class="alert-box alert-green">
    <strong>Kekuatan Arsitektur (Zero Crash & Toleransi WAF):</strong><br>
    Meski dihantam lebih dari 17.000 koneksi TCP dan throughput 1.626 req/s, server BelajarPlus <strong>tidak mengalami fatal crash (Zero Error 500 / 502 / 503)</strong>. Cloudflare WAF juga terkonfigurasi dengan baik sehingga tidak sembarangan melempar blokir 429 kepada trafik asesmen sekolah yang valid.
  </div>

  <div class="alert-box alert-yellow">
    <strong>Titik Jenuh & Bottleneck Antrean (Saturation Point):</strong><br>
    Titik jenuh backend mulai tampak ketika koneksi menembus <strong>di atas 3.500 concurrent connections</strong>. Antrean transaksi database (PostgreSQL connection pooling via PgBouncer) mulai mengunci request baru, menyebabkan latensi membengkak dari 140 ms menjadi belasan detik, hingga memicu request timeout di sisi perangkat siswa yang jaringannya terbatas.
  </div>

  <!-- SECTION 4: REKOMENDASI TEKNIS UNTUK TIM DEV -->
  <div class="section-title"><span class="section-icon">■</span> 4. Rekomendasi Solusi untuk Ujian Massal Serentak (> 5.000 Siswa)</div>
  <div class="card">
    <ol style="margin-left: 18px; line-height: 1.55;">
      <li><strong>Penerapan Message Queue (Asynchronous Ingestion):</strong>
        Submit jawaban dan event heartbeat pengawasan sebaiknya tidak langsung melakukan write transaksi sinkron ke PostgreSQL, melainkan dimasukkan ke Redis Queue (BullMQ / RabbitMQ) lalu di-drain secara bertahap ke tabel database.
      </li>
      <li><strong>Optimalisasi Connection Pool (PgBouncer):</strong>
        Menaikkan batas <code>max_client_conn</code> dan <code>pool_size</code> pada Supabase / PostgreSQL instance menjelang jam sibuk ujian serentak pukul 07.30 - 09.00 WIB.
      </li>
      <li><strong>Debounce Autosave Sisi Klien:</strong>
        Memastikan autosave jawaban esai pada aplikasi siswa memiliki jeda (debounce) minimal 3–5 detik agar siswa yang mengetik cepat tidak mengirim request write beruntun ke server.
      </li>
    </ol>
  </div>

  <!-- FOOTER -->
  <div class="footer-note">
    <div>Platform BelajarPlus | Divisi Trainer & Simulasi QA Ujian ASAS</div>
    <div>Dokumen Laporan Resmi Stress Test | Dibuat: 24 November 2026, 17:15 WIB</div>
  </div>

</body>
</html>`;

(async () => {
  console.log('=== MEMBUAT LAPORAN RESMI STRESS TEST CONCURRENCY (PDF & HTML) ===');

  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  const page = await browser.newPage();
  await page.setContent(htmlContent, { waitUntil: 'networkidle' });

  const dirs = [localDir, gDriveDir];
  dirs.forEach(d => {
    if (!fs.existsSync(d)) {
      try { fs.mkdirSync(d, { recursive: true }); } catch (e) {}
    }
  });

  // Simpan HTML Lokal
  const localHtml = path.join(localDir, '07_LAPORAN_STRESS_TEST_CONCURRENT_SOCKETS_BELAJARPLUS.html');
  fs.writeFileSync(localHtml, htmlContent, 'utf8');
  console.log('[OK] HTML tersimpan di lokal:', localHtml);

  // Simpan PDF Lokal
  const localPdf = path.join(localDir, '07_LAPORAN_STRESS_TEST_CONCURRENT_SOCKETS_BELAJARPLUS.pdf');
  await page.pdf({
    path: localPdf,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '10mm',
      bottom: '12mm',
      left: '10mm',
      right: '10mm'
    }
  });
  console.log('[OK] PDF resmi berhasil di-generate di lokal:', localPdf);

  // Sinkronkan ke Google Drive jika ada
  if (fs.existsSync(gDriveDir)) {
    const gDriveHtml = path.join(gDriveDir, '07_LAPORAN_STRESS_TEST_CONCURRENT_SOCKETS_BELAJARPLUS.html');
    const gDrivePdf = path.join(gDriveDir, '07_LAPORAN_STRESS_TEST_CONCURRENT_SOCKETS_BELAJARPLUS.pdf');
    fs.copyFileSync(localHtml, gDriveHtml);
    fs.copyFileSync(localPdf, gDrivePdf);
    console.log('[OK] File berhasil disinkronkan ke Google Drive:');
    console.log(' - PDF:', gDrivePdf);
    console.log(' - HTML:', gDriveHtml);
  }

  await browser.close();
})();
