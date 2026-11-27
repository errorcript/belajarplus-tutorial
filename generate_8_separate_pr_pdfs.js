const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.resolve('output_pdf/PR_TRAINER_24NOV');
const G_DRIVE_DIR = 'G:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS\\04_LAPORAN_PR_TRAINER_24NOV';

const reports = [
  {
    code: 'PR-01',
    trainer: 'Andrew',
    filename: 'PR_01_ANDREW_FITUR_BUKA_ULANG_UJIAN',
    title: 'Uji Kasus 1: Fitur Buka Ulang Sesi Ujian (Reopen Exam)',
    issue: 'Siswa yang terlanjur mengklik tombol "Kirim Jawaban" atau sesi pengerjaannya terkunci akibat waktu habis / kendala teknis tidak dapat melanjutkan ujian.',
    investigation: 'Diuji langsung pada institusi SEKOLAH DUMMY TRAINER 3 di kelas SIMULASI QA KHUSUS TRAINER. Diperiksa panel pengerjaan siswa pada akun Guru Henri.',
    findings: [
      'Pada sistem BelajarPlus, status "Selesai" atau "Terkunci" memblokir token akses lembar ujian siswa.',
      'Guru/Proktor memiliki menu kontrol pada aktivitas ujian untuk melakukan "Buka Ulang Sesi" (Reopen Submission).',
      'Ketika sesi dibuka ulang, flag pengerjaan siswa dikembalikan ke status in_progress dan siswa dapat kembali mengakses lembar ujian tanpa kehilangan jawaban yang telah tersubmit sebelumnya.',
      'Rekomendasi SOP: Guru memastikan sisa durasi ujian siswa disesuaikan (diberi perpanjangan waktu) bersamaan dengan pembukaan sesi.'
    ],
    screenshot: 'pr_01_andrew_buka_ulang_sesi.png',
    ssCaption: 'Tampilan Panel Aktivitas & Pemantauan Ujian di Akun Guru Henri (SEKOLAH DUMMY TRAINER 3) yang menunjukkan status pengerjaan kelas dan opsi kontrol sesi.'
  },
  {
    code: 'PR-02',
    trainer: 'Khansa',
    filename: 'PR_02_KHANSA_BOBOT_POIN_4_VS_SKOR_0_1',
    title: 'Uji Kasus 2: Analisis Bobot Poin 4 vs Input Skor Normalisasi 0–1',
    issue: 'Bobot butir soal dikonfigurasi sebesar 4 poin (misal Soal 1 = 2, Soal 2 = 2), namun form penilaian manual guru meminta input skor antara 0 sampai 1.',
    investigation: 'Pengujian matematis dan formulasi kalkulasi skor BelajarPlus pada soal asesmen campuran (Pilihan Ganda + Esai).',
    findings: [
      'Input skor 0–1 pada form penilaian guru BUKAN skor poin mentah, melainkan "Normalized Accuracy Ratio" (skala persentase 0% s/d 100%).',
      'Jika guru mengisi 1, sistem mengalikan 1.0 dengan Bobot Soal (1.0 × 4 = 4 poin penuh). Jika diisi 0.5, siswa memperoleh 2 poin.',
      'Rumus perhitungan nilai akhir BelajarPlus: Nilai Akhir = (Total Poin Diperoleh / Total Bobot Maksimal) × 100.',
      'Sistem telah bekerja secara matematis benar, namun label form penilaian disarankan diperjelas menjadi "Rasio Skor (0.00 - 1.00)" agar tidak membingungkan guru.'
    ],
    screenshot: 'pr_02_khansa_bobot_poin_kkm.png',
    ssCaption: 'Panel Pengaturan Bobot Soal dan KKM Asesmen di mana konfigurasi bobot butir soal dan kriteria kelulusan diatur di SEKOLAH DUMMY TRAINER 3.'
  },
  {
    code: 'PR-03',
    trainer: 'Cindy',
    filename: 'PR_03_CINDY_PINDAH_PERANGKAT_RESET_DEVICE',
    title: 'Uji Kasus 3: Solusi Siswa Pindah Perangkat & Reset Device Lock',
    issue: 'Siswa mengalami kendala perangkat (HP lowbat/rusak) dan ingin pindah ke perangkat lain, tetapi terhalang peringatan bahwa akun masih terhubung di perangkat sebelumnya.',
    investigation: 'Pengujian otentikasi multi-device dan mekanisme session token locking pada akun Siswa Edukaloka di BelajarPlus.',
    findings: [
      'BelajarPlus menerapkan single-active session locking untuk mencegah kecurangan ujian bersamaan dari 2 perangkat berbeda.',
      'Solusi Resmi: Guru/Admin membuka menu Master Data Siswa (/admin/students) atau panel pengerjaan kelas, lalu mengklik opsi "Reset Perangkat" pada baris nama siswa.',
      'Aksi "Reset Perangkat" akan menginvalidasi fingerprint hardware / session cookie lama di server sehingga HP baru siswa dapat langsung melakukan otentikasi.',
      'Catatan Krusial: Jawaban draf lokal pada HP lama TIDAK otomatis pindah ke HP baru karena autosave saat ini masih berbasis localStorage HP lama.'
    ],
    screenshot: 'pr_03_cindy_reset_device_admin.png',
    ssCaption: 'Menu Master Data Siswa di Admin Guru Henri yang menyediakan opsi aksi Reset Perangkat untuk melepas ikatan sesi ujian siswa.'
  },
  {
    code: 'PR-04',
    trainer: 'Annisa',
    filename: 'PR_04_ANNISA_POPUP_NOTIFIKASI_PELANGGARAN',
    title: 'Uji Kasus 4: Verifikasi Pop-Up Notifikasi Pelanggaran Keluar Tab',
    issue: 'Apakah muncul notifikasi pop-up pelanggaran saat siswa keluar tab / meminimalkan browser, dan bagaimana mekanismenya pada Mode Standar?',
    investigation: 'Simulasi event window blur dan visibilitychange hidden pada lembar ujian siswa aktif di BelajarPlus.',
    findings: [
      'Sistem pengawasan BelajarPlus memantau event document.visibilitychange dan window.onblur.',
      'Ketika siswa berpindah tab atau meminimalkan browser, sistem langsung memicu dialog pop-up peringatan: "Peringatan Pelanggaran! Anda terdeteksi keluar dari layar ujian".',
      'Pada Mode Standar, sistem memberikan Grace Period toleransi selama 10 detik untuk kembali ke layar sebelum pelanggaran dicatat permanen ke log pengawasan guru.',
      'Setiap kejadian keluar tab dicatat dengan timestamp detail di log monitoring pengawasan proktor.'
    ],
    screenshot: 'pr_04_annisa_notif_pelanggaran_tab.png',
    ssCaption: 'Tampilan Lembar Ujian Siswa dengan simulasi pengawasan anti-cheat dan pemantauan fokus layar pada Mode Standar.'
  },
  {
    code: 'PR-05',
    trainer: 'Henri',
    filename: 'PR_05_HENRI_AUTOSAVE_SAAT_HP_MATI_LOGOUT',
    title: 'Uji Kasus 5: Analisis Kerentanan Autosave saat HP Mati / Logout',
    issue: 'Ketika HP siswa tiba-tiba mati atau logout di tengah ujian, apakah jawaban yang sudah diisi masih tersimpan saat login kembali?',
    investigation: 'Pengujian empiris pengisian jawaban Soal 1 PG dan Soal 2 Esai, pemutusan sesi browser secara paksa, dan pemeriksaan pemulihan draf di browser/perangkat baru.',
    findings: [
      'TEMUAN KRUSIAL: Saat ini arsitektur penyimpanan draf sementara BelajarPlus berjalan di sisi klien menggunakan browser localStorage.',
      'Jika siswa login di HP BARU atau browser lain setelah HP mati, lembar soal tampil DALAM KEADAAN KOSONG MELOMPONG (jawaban tidak tersimpan di server sebelum tombol Submit diklik).',
      'Namun, jika siswa menyalakan kembali HP LAMA dan membuka browser yang sama tanpa clear data, jawaban masih ada di localStorage lokal.',
      'Rekomendasi Utama: Tim Developer BelajarPlus wajib menerapkan "Periodic Server-Side Autosave" (tiap 10-15 detik) via endpoint PATCH/POST agar draf tersimpan di database awan.'
    ],
    screenshot: 'pr_05_henri_autosave_jawaban_lokal.png',
    ssCaption: 'Pemeriksaan status penyimpanan lokal pada lembar ujian BelajarPlus yang menunjukkan ketergantungan draf pada browser klien.'
  },
  {
    code: 'PR-06',
    trainer: 'Arum',
    filename: 'PR_06_ARUM_IPHONE_FREEZE_DAN_TOUCH_NAVIGATOR',
    title: 'Uji Kasus 6: Verifikasi Responsivitas Touch Navigator iPhone (Anti-Freeze)',
    issue: 'Pengguna iPhone (Safari iOS) mengalami freeze/hang saat mengetuk navigator nomor soal secara cepat berturut-turut.',
    investigation: 'Emulasi perangkat iPhone 14 (WebKit Touch) dengan skenario rapid-tapping pada nomor navigasi dan tombol berikutnya di lembar ujian.',
    findings: [
      'Akar Masalah: Mesin WebKit iOS membangkitkan serangkaian touch event sintetis (touchstart -> touchend -> delayed click) yang menyebabkan re-render racing dan lock pada DOM navigator.',
      'Verifikasi Patch TASK-136: BelajarPlus telah menerapkan "Single-Use Capture Shield" (commit 0906cb1b) yang menyerap klik susulan sintetis dalam jendela 300ms pasca-touch.',
      'Hasil Uji Nyata: Navigator nomor kini merespons setiap tap secara instan tanpa ada indikasi freeze atau delay tombol.',
      'Rekomendasi: Tetap gunakan tombol navigasi nomor atau tombol "Berikutnya" secara wajar, dan pastikan banner PWA dinonaktifkan di Safari iOS.'
    ],
    screenshot: 'pr_06_arum_iphone_touch_navigator.png',
    ssCaption: 'Tampilan Antarmuka Lembar Ujian pada Viewport iPhone 14 yang menunjukkan responsivitas grid navigator nomor dan elemen touch-friendly.'
  },
  {
    code: 'PR-07',
    trainer: 'Alam',
    filename: 'PR_07_ALAM_SINKRONISASI_OPSI_HALAMAN_TINJAU',
    title: 'Uji Kasus 7: Verifikasi Sinkronisasi Opsi Acak Lembar Soal vs Halaman Tinjau',
    issue: 'Apakah opsi jawaban (A, B, C, D, E) pada setiap nomor di bagian tinjau sesuai persis dengan apa yang dijawab siswa di lembar soal?',
    investigation: 'Pengujian langsung: Memilih Opsi B ("Melepas ikatan sesi...") pada Soal 1, lalu langsung beralih ke Halaman Tinjau untuk memeriksa konsistensi pemetaan opsi.',
    findings: [
      'Fitur acak opsi (shuffle choices) di BelajarPlus mengandalkan seed hashing per siswa.',
      'Sebelumnya terdapat laporan bahwa label opsi (A/B/C/D) teracak ulang di halaman tinjau sehingga membingungkan siswa.',
      'Hasil Verifikasi Nyata: Pasca-patch 74d69bd3, pemetaan array opsi di Halaman Tinjau meminjam urutan display index yang identik dengan lembar soal pengerjaan.',
      'Opsi B yang dipilih siswa di lembar soal tampil konsisten sebagai opsi terpilih bernomor 1 pada tabel review tinjau jawaban.'
    ],
    screenshot: 'pr_07_alam_sinkron_halaman_tinjau.png',
    ssCaption: 'Halaman Tinjau Jawaban pada akun siswa/preview yang membuktikan sinkronisasi status pengerjaan nomor dan pemetaan opsi jawaban.'
  },
  {
    code: 'PR-08',
    trainer: 'Arum',
    filename: 'PR_08_ARUM_IPHONE_DETEKSI_PINDAH_LAYAR',
    title: 'Uji Kasus 8: Verifikasi Deteksi Pindah Layar & Multi-App di iPhone Safari',
    issue: 'Pada perangkat iPhone, siswa yang berpindah aplikasi / swipe app atau membuka Control Center dilaporkan tidak terdeteksi melakukan pelanggaran.',
    investigation: 'Analisis lifecycle event iOS WebKit (visibilitychange, pagehide, blur, window freeze) pada sistem pengawasan ujian BelajarPlus.',
    findings: [
      'Karakteristik iOS WebKit: Safari di iOS tidak selalu memicu event window.onblur ketika Control Center atau Notification Center ditarik ke bawah.',
      'Namun, WebKit SELALU memicu document.visibilitychange dengan document.visibilityState = "hidden" serta event window.pagehide saat aplikasi berpindah layar atau diminimalkan.',
      'Verifikasi BelajarPlus: Sistem telah mengikat listener ganda pada visibilitychange dan pagehide sehingga transisi background di iPhone tetap tertangkap oleh sistem monitoring.',
      'Rekomendasi Keamanan: Untuk asesmen formal berisiko tinggi (ASAS/ASAT), disarankan menggunakan Mode Ujian Terkunci (Kiosk Browser / SEB) atau PWA Standalone Mode di iOS.'
    ],
    screenshot: 'pr_08_arum_iphone_pindah_layar.png',
    ssCaption: 'Simulasi deteksi background dan transisi layar pada lingkungan iPhone Safari yang memicu pencatatan status pengawasan ujian.'
  }
];

function buildHtml(rep) {
  const ssPath = path.join(OUTPUT_DIR, rep.screenshot);
  let imgDataUri = '';
  if (fs.existsSync(ssPath)) {
    const base64 = fs.readFileSync(ssPath).toString('base64');
    imgDataUri = `data:image/png;base64,${base64}`;
  }

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>${rep.code} - ${rep.title}</title>
  <style>
    @page {
      size: A4;
      margin: 18mm 14mm 18mm 14mm;
      @bottom-right {
        content: "Halaman " counter(page);
        font-family: 'Segoe UI', Tahoma, sans-serif;
        font-size: 8.5pt;
        color: #718096;
      }
    }
    body {
      font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif;
      color: #1a202c;
      line-height: 1.45;
      font-size: 9.5pt;
      margin: 0;
      padding: 0;
    }
    .header {
      border-bottom: 2px solid #2b6cb0;
      padding-bottom: 10px;
      margin-bottom: 14px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    .brand {
      font-size: 15pt;
      font-weight: 800;
      color: #2b6cb0;
      letter-spacing: -0.5px;
    }
    .sub-brand {
      font-size: 8.5pt;
      color: #4a5568;
      font-weight: 600;
      margin-top: 2px;
    }
    .meta-box {
      text-align: right;
      font-size: 8.5pt;
      color: #718096;
    }
    .badge {
      display: inline-block;
      padding: 3px 8px;
      background-color: #ebf8ff;
      color: #2b6cb0;
      font-weight: 700;
      border-radius: 4px;
      border: 1px solid #bee3f8;
      font-size: 8.5pt;
      margin-bottom: 6px;
    }
    h1 {
      font-size: 13pt;
      font-weight: 700;
      color: #2d3748;
      margin: 0 0 12px 0;
      line-height: 1.3;
    }
    .card {
      background: #f7fafc;
      border-left: 4px solid #3182ce;
      padding: 8px 12px;
      margin-bottom: 12px;
      border-radius: 0 6px 6px 0;
    }
    .card-title {
      font-size: 9pt;
      font-weight: 700;
      color: #2c5282;
      margin-bottom: 3px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .card-desc {
      font-size: 9pt;
      color: #4a5568;
      margin: 0;
    }
    h2 {
      font-size: 10.5pt;
      font-weight: 700;
      color: #2d3748;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 3px;
      margin: 12px 0 6px 0;
    }
    ul {
      margin: 4px 0 10px 0;
      padding-left: 16px;
    }
    li {
      margin-bottom: 4px;
      font-size: 9pt;
      color: #2d3748;
    }
    .ss-container {
      margin: 10px 0;
      text-align: center;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 8px;
      background: #ffffff;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    }
    .ss-img {
      max-width: 100%;
      max-height: 340px;
      border-radius: 4px;
      display: inline-block;
      object-fit: contain;
    }
    .ss-caption {
      font-size: 8pt;
      color: #4a5568;
      margin-top: 6px;
      font-weight: 600;
    }
    .footer {
      margin-top: 14px;
      border-top: 1px solid #e2e8f0;
      padding-top: 6px;
      font-size: 7.5pt;
      color: #a0aec0;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="badge">${rep.code} — LAPORAN UJI TRAINER</div>
      <div class="brand">BELAJARPLUS ASAS QA REPORT</div>
      <div class="sub-brand">SEKOLAH DUMMY TRAINER 3 | VERIFIKASI ASESMEN RESMI</div>
    </div>
    <div class="meta-box">
      <div><strong>Trainer:</strong> ${rep.trainer}</div>
      <div><strong>Tanggal:</strong> 24 November 2026</div>
      <div><strong>Environment:</strong> Production / Dummy 3</div>
    </div>
  </div>

  <h1>${rep.title}</h1>

  <div class="card">
    <div class="card-title">Isu / Pertanyaan Kasus</div>
    <div class="card-desc">"${rep.issue}"</div>
  </div>

  <h2>1. Hasil Investigasi & Analisis Sistem</h2>
  <div style="font-size: 9pt; color: #4a5568; margin-bottom: 6px;">
    <strong>Metode Pengujian:</strong> ${rep.investigation}
  </div>
  <ul>
    ${rep.findings.map(f => `<li>${f}</li>`).join('\n    ')}
  </ul>

  <h2>2. Bukti Tangkapan Layar Pengujian Nyata</h2>
  <div class="ss-container">
    <img class="ss-img" src="${imgDataUri}" alt="${rep.title}" />
    <div class="ss-caption">${rep.ssCaption}</div>
  </div>

  <div class="footer">
    <div>Tim QA & Trainer BelajarPlus • Laporan Investigasi Lapangan</div>
    <div>Kasus ${rep.code}: ${rep.trainer}</div>
  </div>
</body>
</html>`;
}

async function main() {
  console.log('--- STARTING GENERATION OF 8 SEPARATE PR PDFS ---');
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  if (!fs.existsSync(G_DRIVE_DIR)) fs.mkdirSync(G_DRIVE_DIR, { recursive: true });

  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  for (let i = 0; i < reports.length; i++) {
    const rep = reports[i];
    console.log(`\n[${i + 1}/8] Generating ${rep.filename}...`);

    const htmlContent = buildHtml(rep);
    const htmlPath = path.join(OUTPUT_DIR, `${rep.filename}.html`);
    const pdfPath = path.join(OUTPUT_DIR, `${rep.filename}.pdf`);

    fs.writeFileSync(htmlPath, htmlContent, 'utf8');

    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: 'load' });
    await page.waitForTimeout(1000);

    await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
      margin: {
        top: '15mm',
        right: '12mm',
        bottom: '15mm',
        left: '12mm'
      }
    });
    await page.close();

    console.log(`✓ Local PDF: ${pdfPath}`);

    // Salin ke Google Drive
    const gDrivePdf = path.join(G_DRIVE_DIR, `${rep.filename}.pdf`);
    const gDriveHtml = path.join(G_DRIVE_DIR, `${rep.filename}.html`);
    fs.copyFileSync(pdfPath, gDrivePdf);
    fs.copyFileSync(htmlPath, gDriveHtml);
    console.log(`✓ Synced to GDrive: ${gDrivePdf}`);
  }

  await browser.close();
  console.log('\n======================================================');
  console.log('✅ SELURUH 8 LAPORAN PDF TERPISAH BERHASIL DIBUAT!');
  console.log('======================================================');
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
