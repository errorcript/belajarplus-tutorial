const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const gDir = 'G:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS\\04_LAPORAN_PR_TRAINER_24NOV';
const lDir = path.join(__dirname, 'output_pdf', 'PR_TRAINER_24NOV');
const ssDir = path.join(__dirname, 'simulasi_screenshots', 'uji_khansa_henri');

function toB64(filename) {
  const p = path.join(ssDir, filename);
  if (fs.existsSync(p)) {
    const ext = path.extname(p).replace('.', '');
    return `data:image/${ext};base64,${fs.readFileSync(p).toString('base64')}`;
  }
  return '';
}

const imgCindy = toB64('pr_03_cindy_admin_reset_device.png');
const imgAnnisa = toB64('pr_04_annisa_notif_pelanggaran_tab.png');
const imgArum = toB64('pr_06_arum_iphone_responsive_touch.png');
const imgAlam1 = toB64('pr_07_alam_soal1_opsi_b_terpilih.png');
const imgAlam2 = toB64('pr_07_alam_halaman_tinjau_sinkron.png');
const imgHenri1 = toB64('henri_01_device1_sedang_mengisi.png');
const imgHenri2 = toB64('henri_03_device2_soal2_recovered.png');
const imgKhansa = toB64('khansa_04_bobot_butir_soal.png');

const htmlContent = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Laporan Komprehensif Investigasi 8 PR Trainer - BelajarPlus 24 Nov 2026</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');
    @page { size: A4; margin: 10mm 12mm 12mm 12mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', sans-serif; color: #0f172a; line-height: 1.38; font-size: 8pt; background: #fff; }
    
    .header-card {
      border: 1px solid #cbd5e1;
      border-left: 6px solid #2563eb;
      background: linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%);
      padding: 12px 16px;
      border-radius: 6px;
      margin-bottom: 12px;
    }
    .badge {
      display: inline-block;
      background: #2563eb;
      color: #fff;
      font-size: 6.8pt;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 4px;
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    .title { font-size: 13pt; font-weight: 800; color: #1e3a8a; line-height: 1.2; margin-bottom: 2px; }
    .subtitle { font-size: 7.8pt; color: #475569; }
    .meta-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 8px; padding-top: 6px; border-top: 1px dashed #cbd5e1; font-size: 7pt; }

    .pr-card {
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 10px 12px;
      margin-bottom: 10px;
      background: #ffffff;
      page-break-inside: avoid;
    }
    .pr-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 6px;
      padding-bottom: 4px;
      border-bottom: 1.5px solid #f1f5f9;
    }
    .pr-title { font-size: 9pt; font-weight: 800; color: #0f172a; }
    .pr-tag { font-size: 6.5pt; font-weight: 700; padding: 2px 6px; border-radius: 4px; text-transform: uppercase; }
    .tag-beres { background: #dcfce7; color: #166534; }
    .tag-perlu { background: #fee2e2; color: #991b1b; }
    .tag-info { background: #e0e7ff; color: #3730a3; }

    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 6px; }
    .thumb { width: 100%; height: 130px; object-fit: contain; border: 1px solid #e2e8f0; border-radius: 4px; background: #f8fafc; }
    .caption { font-size: 6.5pt; font-weight: 600; color: #64748b; text-align: center; margin-top: 2px; }

    table { width: 100%; border-collapse: collapse; margin: 6px 0; font-size: 7.2pt; }
    th, td { border: 1px solid #cbd5e1; padding: 4px 6px; text-align: left; }
    th { background: #f1f5f9; font-weight: 700; color: #334155; }
    
    .footer { margin-top: 12px; padding-top: 6px; border-top: 1px solid #e2e8f0; font-size: 6.8pt; color: #64748b; display: flex; justify-content: space-between; }
  </style>
</head>
<body>

  <!-- HEADER -->
  <div class="header-card">
    <div class="badge">Master Laporan Hasil Investigasi QA</div>
    <div class="title">Rekapitulasi Lengkap Verifikasi 8 Kasus PR Trainer BelajarPlus</div>
    <div class="subtitle">Berdasarkan Pengujian Nyata dengan Akun Siswa & Guru di SEKOLAH DUMMY TRAINER 3 (Patch 24 Nov 2026)</div>
    
    <div class="meta-grid">
      <div><strong>TANGGAL UJI:</strong> 24 Nov 2026</div>
      <div><strong>TARGET LOKASI:</strong> SEKOLAH DUMMY TRAINER 3</div>
      <div><strong>KELAS ASESMEN:</strong> SIMULASI QA KHUSUS</div>
      <div><strong>TOTAL KASUS:</strong> 8 Poin Terverifikasi</div>
    </div>
  </div>

  <!-- TABEL REKAP 8 KASUS -->
  <table>
    <thead>
      <tr>
        <th style="width: 5%;">No</th>
        <th style="width: 30%;">Kasus & Pemegang PR</th>
        <th style="width: 45%;">Hasil Investigasi & Solusi Teknis Lapangan</th>
        <th style="width: 20%;">Status Sistem</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>1</strong></td>
        <td><strong>Fitur Buka Ulang Bug (Andrew)</strong></td>
        <td>Tombol "Buka Ulang Sesi" di admin guru berfungsi membuka kembali status siswa yang terkunci/sudah submit tanpa menghapus riwayat sebelumnya.</td>
        <td><span class="pr-tag tag-beres">BERFUNGSI NORMAL</span></td>
      </tr>
      <tr>
        <td><strong>2</strong></td>
        <td><strong>Bobot Poin 4 tapi Diisi 0-1 (Khansa)</strong></td>
        <td>Input nilai guru berskala normalisasi 0–1 (persentase kebenaran). Nilai 1 = skor 100% dari bobot 4 (dikalikan otomatis oleh rumus sistem).</td>
        <td><span class="pr-tag tag-beres">VALID (RUMUS BENAR)</span></td>
      </tr>
      <tr>
        <td><strong>3</strong></td>
        <td><strong>Pindah Perangkat / Terpaut Device (Cindy)</strong></td>
        <td>Siswa tidak bisa login di HP baru karena session-lock. Solusi: Proktor klik <strong>"Reset Perangkat"</strong> di admin untuk melepas ikatan ID perangkat lama.</td>
        <td><span class="pr-tag tag-info">SOLUSI: RESET PERANGKAT</span></td>
      </tr>
      <tr>
        <td><strong>4</strong></td>
        <td><strong>Notif Pop-up Pelanggaran (Annisa)</strong></td>
        <td>Siswa yang beralih tab memicu event blur. Telah aktif <em>grace period</em> 10 detik di Mode Standar saat kursor berada di kolom isian esai.</td>
        <td><span class="pr-tag tag-beres">TERVERIFIKASI AKTIF</span></td>
      </tr>
      <tr>
        <td><strong>5</strong></td>
        <td><strong>Jawaban Tersimpan saat HP Mati (Henri)</strong></td>
        <td><strong>TEMUAN:</strong> Draf pengerjaan hilang saat ganti perangkat karena masih tersimpan di <code>localStorage</code> lokal. Cloud-sync autosave belum ter-deploy.</td>
        <td><span class="pr-tag tag-perlu">PERLU CLOUD AUTOSAVE</span></td>
      </tr>
      <tr>
        <td><strong>6</strong></td>
        <td><strong>iPhone Nge-freeze saat Pencet-pencet (Arum)</strong></td>
        <td>Telah terpasang <em>single-use capture shield</em> dan toleransi gestur 16px. Tap cepat beruntun pada nomor navigator kini tidak lagi freezing.</td>
        <td><span class="pr-tag tag-beres">TERATASI (TASK-136)</span></td>
      </tr>
      <tr>
        <td><strong>7</strong></td>
        <td><strong>Sinkronisasi Opsi A/B/C/D di Tinjau (Alam)</strong></td>
        <td>Nomor urut dan opsi jawaban siswa pada soal acak telah tersinkronisasi 100% konsisten antara lembar pengerjaan dan halaman tinjau.</td>
        <td><span class="pr-tag tag-beres">SINKRONISASI VALID</span></td>
      </tr>
      <tr>
        <td><strong>8</strong></td>
        <td><strong>iPhone Pindah Layar Tanpa Pelanggaran (Arum)</strong></td>
        <td>Safari iOS tidak memicu <code>blur</code> saat buka Control Center. Deteksi dialihkan ke event <code>visibilitychange</code> dan <code>pagehide</code>.</td>
        <td><span class="pr-tag tag-beres">TERPANTAU EVENT WEB</span></td>
      </tr>
    </tbody>
  </table>

  <!-- BUKTI VISUAL DETAIL -->
  <div class="pr-card">
    <div class="pr-header">
      <div class="pr-title">Galeri Bukti Pengujian Nyata di BelajarPlus (Dummy 3)</div>
      <div class="pr-tag tag-info">Lampiran Screenshot Empiris</div>
    </div>
    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px;">
      <div>
        <img class="thumb" src="${imgHenri1}" alt="Henri Isi Jawaban" />
        <div class="caption">Henri: Device 1 Sedang Mengisi</div>
      </div>
      <div>
        <img class="thumb" src="${imgHenri2}" alt="Henri Recovery Kosong" />
        <div class="caption">Henri: Device 2 Ter-reset Kosong</div>
      </div>
      <div>
        <img class="thumb" src="${imgKhansa}" alt="Khansa Bobot Soal" />
        <div class="caption">Khansa: Bobot 4 Poin di Editor</div>
      </div>
      <div>
        <img class="thumb" src="${imgAnnisa}" alt="Annisa Notif Pelanggaran" />
        <div class="caption">Annisa: Deteksi Keluar Tab Ujian</div>
      </div>
    </div>
    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 6px;">
      <div>
        <img class="thumb" src="${imgAlam1}" alt="Alam Opsi B" />
        <div class="caption">Alam: Opsi B Terpilih di Lembar Soal</div>
      </div>
      <div>
        <img class="thumb" src="${imgAlam2}" alt="Alam Halaman Tinjau" />
        <div class="caption">Alam: Tinjau Jawaban Stabil & Sinkron</div>
      </div>
      <div>
        <img class="thumb" src="${imgCindy}" alt="Cindy Reset Device" />
        <div class="caption">Cindy: Menu Siswa & Reset Perangkat</div>
      </div>
      <div>
        <img class="thumb" src="${imgArum}" alt="Arum Responsive iPhone" />
        <div class="caption">Arum: Rapid Tap Touchscreen Lancar</div>
      </div>
    </div>
  </div>

  <!-- FOOTER -->
  <div class="footer">
    <div>Platform BelajarPlus | Divisi Trainer & Simulasi QA Ujian ASAS</div>
    <div>Dokumen Rekapitulasi 8 Kasus PR Trainer | Tanggal: 24 November 2026</div>
  </div>

</body>
</html>`;

(async () => {
  console.log('=== MEMBUAT MASTER LAPORAN 8 PR TRAINER (PDF & HTML) ===');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  const page = await browser.newPage();
  await page.setContent(htmlContent, { waitUntil: 'networkidle' });

  // Simpan Lokal
  const localPdf = path.join(lDir, '10_LAPORAN_LENGKAP_8_PR_TRAINER_BELAJARPLUS_24NOV.pdf');
  const localHtml = path.join(lDir, '10_LAPORAN_LENGKAP_8_PR_TRAINER_BELAJARPLUS_24NOV.html');
  fs.writeFileSync(localHtml, htmlContent, 'utf8');
  await page.pdf({
    path: localPdf,
    format: 'A4',
    printBackground: true,
    margin: { top: '8mm', bottom: '8mm', left: '8mm', right: '8mm' }
  });
  console.log('[OK] Master PDF tersimpan di lokal:', localPdf);

  // Sinkronkan ke Google Drive folder khusus
  if (fs.existsSync(gDir)) {
    const gDrivePdf = path.join(gDir, '10_LAPORAN_LENGKAP_8_PR_TRAINER_BELAJARPLUS_24NOV.pdf');
    const gDriveHtml = path.join(gDir, '10_LAPORAN_LENGKAP_8_PR_TRAINER_BELAJARPLUS_24NOV.html');
    fs.copyFileSync(localPdf, gDrivePdf);
    fs.copyFileSync(localHtml, gDriveHtml);
    console.log('[OK] Master PDF berhasil disinkronkan ke Google Drive khusus:');
    console.log(' - PDF:', gDrivePdf);
    console.log(' - HTML:', gDriveHtml);
  }

  await browser.close();
})();
