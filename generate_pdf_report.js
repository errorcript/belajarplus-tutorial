const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function generatePDF() {
  console.log('Building comprehensive HTML report with all bug findings & field feedback...');

  const htmlContent = `
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Laporan Analisis Kinerja, Audit Bug, & Rekomendasi Platform BelajarPlus</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');

    @page {
      size: A4;
      margin: 10mm 11mm 10mm 11mm;
    }

    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      color: #1e293b;
      background: #ffffff;
      margin: 0;
      padding: 0;
      font-size: 9.5pt;
      line-height: 1.4;
    }

    .header-card {
      border-bottom: 2px solid #2563eb;
      padding-bottom: 8px;
      margin-bottom: 12px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .brand-logo {
      width: 36px;
      height: 36px;
      background: linear-gradient(135deg, #2563eb, #1e40af);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 900;
      font-size: 18px;
      box-shadow: 0 2px 4px rgba(37,99,235,0.2);
    }

    .brand-text h1 {
      margin: 0;
      font-size: 14pt;
      font-weight: 800;
      color: #0f172a;
      letter-spacing: -0.4px;
    }

    .brand-text p {
      margin: 1px 0 0 0;
      font-size: 8pt;
      color: #64748b;
      font-weight: 600;
    }

    .meta-info {
      text-align: right;
      font-size: 7.5pt;
      color: #64748b;
    }

    .badge-urgent {
      display: inline-block;
      background: #fee2e2;
      color: #b91c1c;
      padding: 2px 6px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 7pt;
      margin-bottom: 2px;
      border: 1px solid #fca5a5;
    }

    h2 {
      font-size: 10.5pt;
      font-weight: 700;
      color: #0f172a;
      border-left: 3.5px solid #2563eb;
      padding-left: 6px;
      margin: 12px 0 6px 0;
    }

    p {
      margin: 0 0 5px 0;
      font-size: 8.5pt;
      color: #334155;
    }

    .callout {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 5px;
      padding: 7px 10px;
      margin-bottom: 10px;
      font-size: 8.5pt;
    }

    .callout-warning {
      background: #fffbeb;
      border-color: #fde68a;
      color: #92400e;
    }

    .callout-warning strong {
      color: #b45309;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 6px 0 10px 0;
      font-size: 7.5pt;
    }

    th {
      background: #f1f5f9;
      color: #334155;
      font-weight: 700;
      text-align: left;
      padding: 5px 7px;
      border: 1px solid #cbd5e1;
    }

    td {
      padding: 4px 7px;
      border: 1px solid #e2e8f0;
      color: #334155;
      vertical-align: middle;
    }

    tr:nth-child(even) td {
      background: #f8fafc;
    }

    .tag-ok {
      background: #dcfce7;
      color: #15803d;
      font-weight: 700;
      padding: 2px 5px;
      border-radius: 3px;
      font-size: 6.5pt;
      display: inline-block;
    }

    .tag-slow {
      background: #fee2e2;
      color: #b91c1c;
      font-weight: 700;
      padding: 2px 5px;
      border-radius: 3px;
      font-size: 6.5pt;
      display: inline-block;
    }

    .tag-warn {
      background: #fef3c7;
      color: #b45309;
      font-weight: 700;
      padding: 2px 5px;
      border-radius: 3px;
      font-size: 6.5pt;
      display: inline-block;
    }

    .code-box {
      font-family: 'JetBrains Mono', monospace;
      font-size: 7pt;
      background: #0f172a;
      color: #f8fafc;
      padding: 7px 9px;
      border-radius: 5px;
      margin: 5px 0 8px 0;
      line-height: 1.35;
      overflow-x: auto;
    }

    .code-box .highlight { color: #38bdf8; }
    .code-box .warn { color: #f87171; }
    .code-box .comment { color: #64748b; }

    .arch-flow {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 8px;
      margin: 8px 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 5px;
      font-size: 7pt;
      text-align: center;
    }

    .arch-node {
      background: #ffffff;
      border: 1px solid #94a3b8;
      border-radius: 5px;
      padding: 5px 4px;
      flex: 1;
      box-shadow: 0 1px 2px rgba(0,0,0,0.02);
    }

    .arch-node strong {
      display: block;
      color: #0f172a;
      font-size: 7.5pt;
      margin-bottom: 1px;
    }

    .arch-arrow {
      color: #64748b;
      font-weight: bold;
      font-size: 9pt;
    }

    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-bottom: 8px;
    }

    .card {
      border: 1px solid #e2e8f0;
      border-radius: 5px;
      padding: 7px 9px;
      background: #ffffff;
    }

    .card h3 {
      margin: 0 0 3px 0;
      font-size: 8.5pt;
      font-weight: 700;
      color: #0f172a;
    }

    .card ul {
      margin: 0;
      padding-left: 14px;
      font-size: 7.5pt;
      color: #475569;
    }

    .card li {
      margin-bottom: 2px;
    }

    /* SECTION KHUSUS HENRI SUSILO */
    .developer-quote-box {
      background: linear-gradient(135deg, #f8fafc 0%, #edf2f7 100%);
      border: 1px solid #cbd5e1;
      border-left: 4px solid #2563eb;
      border-radius: 6px;
      padding: 10px 12px;
      margin: 10px 0 12px 0;
    }

    .developer-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 6px;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 5px;
    }

    .dev-profile {
      display: flex;
      align-items: center;
      gap: 7px;
    }

    .dev-avatar {
      width: 28px;
      height: 28px;
      background: #1e40af;
      color: #ffffff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 11px;
    }

    .dev-title h3 {
      margin: 0;
      font-size: 9pt;
      font-weight: 800;
      color: #0f172a;
    }

    .dev-title p {
      margin: 1px 0 0 0;
      font-size: 7pt;
      color: #2563eb;
      font-weight: 600;
    }

    .dev-badge {
      background: #dbeafe;
      color: #1e40af;
      padding: 2px 7px;
      border-radius: 4px;
      font-size: 7pt;
      font-weight: 700;
      border: 1px solid #bfdbfe;
    }

    .dev-points {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
      margin-top: 5px;
    }

    .dev-point-item {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 4px;
      padding: 5px 7px;
    }

    .dev-point-item strong {
      color: #1e3a8a;
      font-size: 7.5pt;
      display: block;
      margin-bottom: 1px;
    }

    .dev-point-item p {
      margin: 0;
      font-size: 7pt;
      color: #475569;
      line-height: 1.3;
    }

    /* BUG CARDS */
    .bug-card {
      border: 1px solid #e2e8f0;
      border-left: 3.5px solid #ef4444;
      border-radius: 5px;
      padding: 7px 9px;
      margin-bottom: 6px;
      background: #ffffff;
    }

    .bug-card.warn {
      border-left-color: #f59e0b;
    }

    .bug-card.info {
      border-left-color: #3b82f6;
    }

    .bug-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2px;
    }

    .bug-title {
      font-weight: 700;
      font-size: 8pt;
      color: #0f172a;
    }

    .bug-tag {
      font-size: 6.5pt;
      font-weight: 700;
      padding: 1px 5px;
      border-radius: 3px;
    }

    .bug-desc {
      font-size: 7.5pt;
      color: #475569;
      margin: 0;
      line-height: 1.35;
    }

    .footer {
      margin-top: 15px;
      border-top: 1px solid #e2e8f0;
      padding-top: 6px;
      display: flex;
      justify-content: space-between;
      font-size: 7pt;
      color: #94a3b8;
    }
    
    .page-break {
      page-break-before: always;
    }
  </style>
</head>
<body>

  <!-- ================= PAGE 1 ================= -->
  <!-- HEADER -->
  <div class="header-card">
    <div class="brand">
      <div class="brand-logo">B+</div>
      <div class="brand-text">
        <h1>LAPORAN AUDIT TEKNIS & INVESTIGASI BUG SISTEM</h1>
        <p>Analisis Kinerja, Audit Latensi Server, & Evaluasi Kendala Lapangan belajarplus.com</p>
      </div>
    </div>
    <div class="meta-info">
      <div><span class="badge-urgent">PRIORITAS TINGGI</span></div>
      <div><strong>Tanggal Audit:</strong> 23 November 2026</div>
      <div><strong>Target Host:</strong> belajarplus.com & subdomains</div>
      <div><strong>Metode Audit:</strong> Live Playwright, Crawler Internal, DNS Trace</div>
    </div>
  </div>

  <!-- RINGKASAN EKSEKUTIF -->
  <h2>1. Ringkasan Eksekutif (Executive Summary)</h2>
  <div class="callout callout-warning">
    <strong>Status Temuan Utama:</strong> Server <strong>TIDAK DOWN (HTTP 200 OK)</strong>, namun terbukti memiliki <strong>bottleneck performa berat pada lapisan Server Functions (TanStack Start SSR)</strong> yang dieksekusi di server San Francisco, AS. Proses login hingga Dashboard Admin siap memakan waktu <strong>6.048 ms (6+ detik)</strong>. Selain itu, pengujian live menemukan <strong>rentetan bug fungsional, broken routes (404), stale build cache, dan gap fitur</strong> yang secara langsung mengganggu guru dan siswa di sekolah.
  </div>

  <!-- DIAGRAM TOPOLOGI DAN LATENSI -->
  <h2>2. Topologi Jaringan & Alur Latensi (Round-Trip Flow)</h2>
  <p>Penyebab kelambatan berakar pada jarak fisik hosting dan ketergantungan serial antar server:</p>

  <div class="arch-flow">
    <div class="arch-node">
      <strong>User / Browser</strong>
      <span>Indonesia (Jateng/Solo)</span>
      <div style="color: #64748b; font-size: 6.5pt; margin-top: 2px;">Klien Sekolah/Admin</div>
    </div>
    <div class="arch-arrow">➔</div>
    <div class="arch-node">
      <strong>Cloudflare Edge</strong>
      <span>Jakarta Node (CGK)</span>
      <div style="color: #15803d; font-size: 6.5pt; margin-top: 2px;">Latency: 20–35 ms</div>
    </div>
    <div class="arch-arrow">➔</div>
    <div class="arch-node" style="border-color: #f87171; background: #fff5f5;">
      <strong style="color: #b91c1c;">Lovable Origin</strong>
      <span>San Francisco, USA</span>
      <div style="color: #b91c1c; font-size: 6.5pt; margin-top: 2px;">IP: 185.158.133.1 (~220ms)</div>
    </div>
    <div class="arch-arrow">➔</div>
    <div class="arch-node" style="border-color: #f87171; background: #fff5f5;">
      <strong style="color: #b91c1c;">Supabase DB</strong>
      <span>PostgreSQL Backend</span>
      <div style="color: #b91c1c; font-size: 6.5pt; margin-top: 2px;">Multi-query Serial (1-2s)</div>
    </div>
  </div>

  <!-- TABEL HASIL BENCHMARKING -->
  <h2>3. Matriks Hasil Pengujian & Benchmark Komponen</h2>
  <table>
    <thead>
      <tr>
        <th style="width: 27%;">Komponen / Endpoint</th>
        <th style="width: 14%;">Status</th>
        <th style="width: 18%;">Latency / TTFB</th>
        <th style="width: 41%;">Diagnosa Teknis & Dampak</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>belajarplus.com</strong> (Landing Page)</td>
        <td><span class="tag-ok">200 OK</span></td>
        <td>277 – 320 ms</td>
        <td>HTML statis dilayani cepat oleh Cloudflare Edge cache Jakarta (CGK).</td>
      </tr>
      <tr>
        <td><strong>belajarplus.com/auth</strong> (Halaman Login)</td>
        <td><span class="tag-ok">200 OK</span></td>
        <td>201 ms</td>
        <td>Asset dasar login render cepat tanpa kendala.</td>
      </tr>
      <tr>
        <td><strong>Supabase Auth Token</strong> (Login API)</td>
        <td><span class="tag-ok">200 OK</span></td>
        <td>205 ms</td>
        <td>Verifikasi kredensial Henri Susilo berlangsung responsif di Supabase.</td>
      </tr>
      <tr>
        <td><strong>_serverFn/d9ad5fe3...</strong> (Permission & Access)</td>
        <td><span class="tag-slow">200 OK (LEMOT)</span></td>
        <td><strong>2.030 ms (2,0 detik)</strong></td>
        <td><strong>BOTTLENECK UTAMA:</strong> Query serial cek izin LMS, unread, & modul rapor.</td>
      </tr>
      <tr>
        <td><strong>_serverFn/1d0a7f9e...</strong> (User Roles & Tenants)</td>
        <td><span class="tag-slow">200 OK (LEMOT)</span></td>
        <td><strong>1.931 ms (1,9 detik)</strong></td>
        <td><strong>BOTTLENECK UTAMA:</strong> Query daftar institusi & role keanggotaan sekolah.</td>
      </tr>
      <tr>
        <td><strong>_serverFn/e35542c9...</strong> (Dashboard Metrics)</td>
        <td><span class="tag-slow">200 OK (LEMOT)</span></td>
        <td><strong>1.163 ms (1,1 detik)</strong></td>
        <td>Query agregasi data dashboard sekolah (rekap rombel & agenda).</td>
      </tr>
      <tr>
        <td><strong>Total Waktu Transisi Login ➔ Dashboard</strong></td>
        <td><span class="tag-slow">LEMOT</span></td>
        <td><strong>6.048 ms (6,0 detik)</strong></td>
        <td>User mengalami antarmuka freeze/blank selama 6 detik setelah klik Masuk.</td>
      </tr>
      <tr>
        <td><strong>www.belajarplus.com</strong> (Subdomain WWW)</td>
        <td><span class="tag-slow">TIMEOUT</span></td>
        <td><strong>> 8.000 ms (Hang)</strong></td>
        <td>A-Record ada di Name.com tapi tidak di-bind di Lovable Custom Domain.</td>
      </tr>
      <tr>
        <td><strong>belajarplus.id</strong> (Domain ID)</td>
        <td><span class="tag-warn">421 Misdirected</span></td>
        <td>806 ms</td>
        <td>Host routing ditolak Cloudflare karena sertifikat TLS tidak memuat SNI domain ID.</td>
      </tr>
    </tbody>
  </table>

  <!-- SECTION SARAN KHUSUS HENRI SUSILO -->
  <h2>4. Catatan & Rekomendasi (Sudut Pandang Trainer & Developer Mandiri)</h2>
  <div class="developer-quote-box">
    <div class="developer-header">
      <div class="dev-profile">
        <div class="dev-avatar">HS</div>
        <div class="dev-title">
          <h3>Henri Susilo, S.Kom.</h3>
          <p>Trainer BelajarPlus (4 Bulan) &bull; Developer Mandiri (5+ Tahun Pengalaman)</p>
        </div>
      </div>
      <div class="dev-badge">Field & Engineering Insight</div>
    </div>
    <p style="font-size: 8pt; font-style: italic; color: #334155; margin-bottom: 6px;">
      "Meskipun di BelajarPlus posisi saya saat ini adalah <strong>Trainer lapangan (baru berjalan 4 bulan)</strong>, namun berbekal pengalaman saya yang telah <strong>berkecimpung mandiri selama lebih dari 5 tahun di bidang web development dan software engineering</strong>, saya melihat langsung korelasi nyata antara kendala yang dikeluhkan bapak/ibu guru di sekolah dengan arsitektur teknis platform kita. Fondasi BelajarPlus sudah modern (TanStack Start + Supabase). Namun, kendala lag dan bug yang dirasakan pengguna murni dipicu oleh disposisi server SSR yang terlalu jauh, waterfall query, dan manajemen bundle. Berikut masukan konkret saya untuk tim pusat:"
    </p>

    <div class="dev-points">
      <div class="dev-point-item">
        <strong>1. Stop Waterfall Query di Server Functions!</strong>
        <p>Eksekusi fungsi <code>d9ad5fe...</code> dan <code>1d0a7f...</code> jangan dipanggil terpisah secara serial. Jadikan satu prosedur PostgreSQL (RPC) di Supabase: <code>get_user_bootstrap_context()</code>. 1x round-trip network langsung dapat roles, institusi, dan permissions dalam <50ms.</p>
      </div>
      <div class="dev-point-item">
        <strong>2. Migrasi Compute SSR Lebih Dekat ke User</strong>
        <p>99% pengguna adalah guru dan siswa di Indonesia. Menaruh origin SSR di San Francisco adalah blunder latensi (~220ms per packet). Deploy server function di region terdekat (Singapore/Jakarta) via Cloudflare Workers atau Node VPS terdekat.</p>
      </div>
      <div class="dev-point-item">
        <strong>3. Gabungkan Micro-Chunk JS (Vite Optimization)</strong>
        <p>Banjir 58 file request per navigasi sangat memberatkan Wi-Fi sekolah. Kita harus set <code>manualChunks</code> di Vite config agar modul UI (Lucide icon, Radix primitives, utilities) dibundel menjadi 1 vendor bundle padat.</p>
      </div>
      <div class="dev-point-item">
        <strong>4. Kebersihan Routing Domain (Domain Hygiene)</strong>
        <p>Jangan biarkan <code>www.belajarplus.com</code> gantung 8 detik. Kredibilitas platform dipertaruhkan saat guru mengetik 'www' lalu mengira web mati. Pasang URL Forwarding 301 instan di Name.com sekarang juga.</p>
      </div>
    </div>
  </div>

  <div class="footer">
    <div>Halaman 1 dari 2 &bull; Dokumen Resmi Audit BelajarPlus &copy; 2026</div>
    <div>Disusun & Ditinjau oleh: Henri Susilo, S.Kom. & Antigravity Automated Diagnostics</div>
  </div>

  <!-- ================= PAGE 2 ================= -->
  <div class="page-break"></div>

  <!-- SECTION 5: AUDIT BUG APLIKASI & KENDALA LAPANGAN -->
  <h2>5. Temuan Audit Bug Aplikasi & Kendala Riil Lapangan (Guru & Siswa)</h2>
  <p>Berdasarkan simulasi otomatis perayapan (crawling) pada akun SMAN 1 Bandongan dan observasi lapangan:</p>

  <div class="bug-card">
    <div class="bug-header">
      <span class="bug-title">A. Bug Stale Build Cache & ChunkLoadError (Layar Putih)</span>
      <span class="bug-tag tag-slow">KRITIS</span>
    </div>
    <p class="bug-desc">
      <strong>Temuan:</strong> Terdeteksi script <code>stale-build-Dz07zPbg.js</code> dan endpoint <code>/api/public/build-id</code>. Setiap kali tim pengembang melakukan deploy baru di Lovable/Vercel, hash file JavaScript berubah di server. Tab browser guru yang dibuka berhari-hari masih menyimpan referensi hash lama.<br>
      <strong>Dampak Lapangan:</strong> Ketika guru berpindah menu, browser mencoba memuat chunk JS lama yang sudah tidak ada di server, menyebabkan <strong>layar putih kosong (blank screen) / browser hang</strong>. Inilah penyebab utama mengapa trainer di lapangan selalu meminta guru melakukan <em>"Ctrl + Shift + R / Bersihkan Cache"</em>.
    </p>
  </div>

  <div class="bug-card warn">
    <div class="bug-header">
      <span class="bug-title">B. Ketiadaan URL Alias / Redirect Fallback (404 Trap)</span>
      <span class="bug-tag tag-warn">MODERATE</span>
    </div>
    <p class="bug-desc">
      <strong>Temuan:</strong> Guru dan proktor sering mengetik atau menyimpan bookmark rute umum yang berujung error <strong>404 Not Found</strong>:
      <code>/master-data/siswa</code> (pindah ke <code>/admin/students</code>), <code>/master-data/guru</code> (pindah ke <code>/admin/teachers</code>), <code>/cbt</code>, <code>/ujian</code>, dan <code>/assessment</code>.<br>
      <strong>Dampak Lapangan:</strong> Guru yang membuka link lama dari grup WhatsApp atau riwayat browser langsung terlempar ke halaman 404 tanpa adanya pengalihan otomatis (URL Rewrite/Redirect).
    </p>
  </div>

  <div class="bug-card warn">
    <div class="bug-header">
      <span class="bug-title">C. Duplikasi & Inkonsistensi Menu Navigasi Sidebar</span>
      <span class="bug-tag tag-warn">MODERATE</span>
    </div>
    <p class="bug-desc">
      <strong>Temuan:</strong> Pada sidebar navigasi admin sekolah ditemukan menu redundan:
      (1) Menu <em>Kelas</em> dan <em>Kelola Kelas</em> sama-sama mengarah ke <code>/admin/classes</code>;
      (2) Menu <em>Perpustakaan</em>, <em>Ringkasan</em>, dan <em>Perpustakaan Digital</em> tumpang tindih antara <code>/library</code> dan <code>/admin/library</code>;
      (3) <em>Tampilan Landing Page</em> dan <em>Tampilan Sekolah</em> sama-sama mengarah ke <code>/admin/library/settings</code>.<br>
      <strong>Dampak Lapangan:</strong> Membingungkan bapak/ibu guru yang awam teknologi saat mencari menu penugasan atau pengaturan kelas.
    </p>
  </div>

  <div class="bug-card">
    <div class="bug-header">
      <span class="bug-title">D. Beban Render DOM Berat pada Tabel Siswa (Pagination Tanpa Virtualisasi)</span>
      <span class="bug-tag tag-slow">HIGH</span>
    </div>
    <p class="bug-desc">
      <strong>Temuan:</strong> Di halaman <code>/admin/students</code>, ratusan data siswa dimuat sekaligus dengan tombol aksi bertumpuk. Tombol <em>"Lainnya"</em> menambahkan puluhan baris DOM baru secara simultan tanpa <em>virtual list</em>.<br>
      <strong>Dampak Lapangan:</strong> Laptop sekolah dengan spesifikasi Core i3/Celeron mengalami penurunan frame rate tajam (stuttering) saat scrolling data siswa.
    </p>
  </div>

  <div class="bug-card info">
    <div class="bug-header">
      <span class="bug-title">E. Gap Fitur: Ketiadaan Tombol Ekspor Excel per Rombel</span>
      <span class="bug-tag tag-ok">FEATURE GAP</span>
    </div>
    <p class="bug-desc">
      <strong>Temuan:</strong> Di menu <code>/master-data/rombel</code>, tidak tersedia tombol ekspor data siswa per rombel (seperti kasus rombel XI FA 2 SMAN 1 Bandongan). Trainer/guru terpaksa melakukan scraping data atau membuka halaman siswa dan memfilter manual.<br>
      <strong>Solusi:</strong> Tambahkan tombol <em>"Ekspor Siswa (.xlsx)"</em> langsung pada kartu rombel bersangkutan.
    </p>
  </div>

  <!-- KENDALA KHUSUS UJIAN SISWA -->
  <h2>6. Kendala Spesifik Siswa Saat Pelaksanaan Ujian (Simulasi & ASAS)</h2>
  <div class="grid-2">
    <div class="card" style="border-left: 3.5px solid #dc2626;">
      <h3 style="color: #991b1b;">1. Lonjakan Jam Sibuk (07.30 - 08.00 WIB)</h3>
      <p style="font-size: 7.5pt; color: #475569; margin: 0;">
        Ketika ratusan siswa login serentak di satu sekolah, antrean server function di San Francisco melonjak. Loading soal pertama sering berputar (spinner) hingga siswa panik kehabisan timer ujian.
      </p>
    </div>
    <div class="card" style="border-left: 3.5px solid #ea580c;">
      <h3 style="color: #c2410c;">2. Sesi Mental Akibat Micro-Disconnect Wi-Fi</h3>
      <p style="font-size: 7.5pt; color: #475569; margin: 0;">
        Koneksi lab sekolah yang terputus 2–3 detik gagal memperbarui token Supabase di latar belakang, membuat siswa terlempar keluar ke halaman login dan mengira data jawaban ujian hilang.
      </p>
    </div>
    <div class="card" style="border-left: 3.5px solid #ca8a04;">
      <h3 style="color: #854d0e;">3. Submit Jawaban Gantung di Detik Akhir</h3>
      <p style="font-size: 7.5pt; color: #475569; margin: 0;">
        Pada menit-menit akhir ujian, ratusan siswa menekan "Kumpulkan Jawaban" bersamaan. Waktu pemrosesan 1–2 detik per siswa menyebabkan request timeout dan memicu notifikasi gagal kirim.
      </p>
    </div>
    <div class="card" style="border-left: 3.5px solid #0284c7;">
      <h3 style="color: #0369a1;">4. Lambatnya Proses Reset Login oleh Pengawas</h3>
      <p style="font-size: 7.5pt; color: #475569; margin: 0;">
        Siswa yang terlempar keluar memerlukan reset sesi dari dashboard proktor. Latensi server menyebabkan pembaruan status siswa lambat, memicu antrean fisik siswa di meja pengawas.
      </p>
    </div>
  </div>

  <!-- RENCANA TINDAKAN -->
  <h2>7. Matriks Prioritas Rekomendasi Solusi Teknis (Hotfix Roadmap)</h2>
  <table>
    <thead>
      <tr>
        <th style="width: 12%;">Prioritas</th>
        <th style="width: 25%;">Area Perbaikan</th>
        <th style="width: 38%;">Tindakan Teknis Pengembang (Actionable Fix)</th>
        <th style="width: 25%;">Estimasi Dampak</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><span class="tag-slow">P0 - IMMEDIATE</span></td>
        <td><strong>Auto-Reload Stale Build</strong></td>
        <td>Tambahkan event listener global <code>vite:preloadError</code> untuk memicu <code>window.location.reload()</code> otomatis saat chunk lama tidak ditemukan.</td>
        <td>Mengeliminasi 100% komplain layar putih di laptop guru.</td>
      </tr>
      <tr>
        <td><span class="tag-slow">P0 - IMMEDIATE</span></td>
        <td><strong>URL Redirects (404 Fix)</strong></td>
        <td>Tambahkan konfigurasi redirect rule pada router TanStack Start untuk memetakan route lama ke route baru (misal <code>/cbt</code> ➔ <code>/admin/classes</code>).</td>
        <td>Mencegah guru/proktor terdampar di halaman 404.</td>
      </tr>
      <tr>
        <td><span class="tag-slow">P0 - IMMEDIATE</span></td>
        <td><strong>DNS WWW Forwarding</strong></td>
        <td>Set URL Forwarding 301 di Name.com dari <code>www.belajarplus.com</code> ke <code>https://belajarplus.com</code>.</td>
        <td>Mencegah timeout 8 detik saat user mengetik 'www'.</td>
      </tr>
      <tr>
        <td><span class="tag-warn">P1 - HIGH</span></td>
        <td><strong>RPC Stored Procedure</strong></td>
        <td>Buat fungsi PostgreSQL di Supabase <code>get_user_bootstrap_context()</code> untuk menggabungkan query role, institusi, dan modul izin.</td>
        <td>Memangkas durasi transisi login dari 6 detik menjadi <1,5 detik.</td>
      </tr>
      <tr>
        <td><span class="tag-warn">P1 - HIGH</span></td>
        <td><strong>Ekspor Excel per Rombel</strong></td>
        <td>Tambahkan tombol direct export Excel pada kartu rombel di <code>/master-data/rombel</code>.</td>
        <td>Mempermudah kerja administrasi trainer & guru di lapangan.</td>
      </tr>
      <tr>
        <td><span class="tag-ok">P2 - MEDIUM</span></td>
        <td><strong>Client-Side Storage Caching</strong></td>
        <td>Implementasikan penyimpanan jawaban sementara di IndexedDB browser siswa saat ujian berlangsung.</td>
        <td>Siswa tahan terhadap gangguan Wi-Fi sekolah (offline resilience).</td>
      </tr>
    </tbody>
  </table>

  <!-- FOOTER -->
  <div class="footer">
    <div>Halaman 2 dari 2 &bull; Dokumen Resmi Audit BelajarPlus &copy; 2026</div>
    <div>Disusun & Ditinjau oleh: Henri Susilo, S.Kom. (Trainer B+ &bull; Independent Developer) & Antigravity Automated Diagnostics</div>
  </div>

</body>
</html>
  `;

  const htmlPath = path.join(__dirname, 'laporan_performa_server.html');
  fs.writeFileSync(htmlPath, htmlContent, 'utf8');
  console.log('HTML report written to:', htmlPath);

  console.log('Launching headless Chrome to render 2-page PDF...');
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();

  await page.setContent(htmlContent, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const localPdfPath = path.join(__dirname, 'LAPORAN_ANALISIS_PERFORMANCE_SERVER_BELAJARPLUS.pdf');
  const gdrivePdfPath1 = 'G:\\My Drive\\Trainer\\LAPORAN_ANALISIS_PERFORMANCE_SERVER_BELAJARPLUS.pdf';
  const gdrivePdfPath2 = 'G:\\My Drive\\Trainer\\B+\\LAPORAN_ANALISIS_PERFORMANCE_SERVER_BELAJARPLUS.pdf';

  await page.pdf({
    path: localPdfPath,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '10mm',
      bottom: '10mm',
      left: '10mm',
      right: '10mm'
    }
  });
  console.log('Local PDF generated:', localPdfPath);

  await browser.close();

  // Copy to GDrive
  try {
    fs.copyFileSync(localPdfPath, gdrivePdfPath1);
    console.log('Successfully saved to GDrive Trainer:', gdrivePdfPath1);
  } catch (err) {
    console.error('Failed to copy to GDrive Trainer:', err.message);
  }

  try {
    fs.copyFileSync(localPdfPath, gdrivePdfPath2);
    console.log('Successfully saved to GDrive Trainer/B+:', gdrivePdfPath2);
  } catch (err) {
    console.error('Failed to copy to GDrive Trainer/B+:', err.message);
  }
}

generatePDF().then(() => {
  console.log('Comprehensive PDF generation finished successfully!');
}).catch(console.error);
