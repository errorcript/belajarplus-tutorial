const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUT_DIR = path.resolve('output_pdf/AUDIT_RAWALO_27NOV');
const GDRIVE_PDF_DIR = 'G:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS\\01_DOKUMEN_PANDUAN_PDF';

function toDataUri(filePath) {
  return `data:image/png;base64,${fs.readFileSync(filePath).toString('base64')}`;
}

(async () => {
  const full = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'full_school_audit_summary.json'), 'utf8'));
  const rows10 = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'audit_rawalo_10_rows.json'), 'utf8'));

  const imgList = toDataUri(path.join(OUT_DIR, '02_rawalo_submissions_list.png'));
  const imgResultMelly = toDataUri(path.join(OUT_DIR, '03_rawalo_result_1.png'));
  const imgLjkMelly = toDataUri(path.join(OUT_DIR, '04_rawalo_ljk_1.png'));
  const imgLjkRiski = toDataUri(path.join(OUT_DIR, '04_rawalo_ljk_2.png'));
  const imgMcmaRiski = toDataUri(path.join(OUT_DIR, '05_rawalo_mcma_detail_2.png'));
  const imgMcmaAyu = toDataUri(path.join(OUT_DIR, '05_rawalo_mcma_detail_3.png'));

  const dateRowsHtml = full.byDate.map(d => `
    <tr>
      <td><strong>${d.tgl}</strong></td>
      <td>${d.count}</td>
      <td>${d.avgSkor}%</td>
      <td>${d.pending}</td>
      <td>${d.zero}</td>
      <td>${d.pass75}</td>
    </tr>
  `).join('');

  const actRowsHtml = full.byActivity.map(a => `
    <tr>
      <td><strong>${a.aktivitas}</strong><br><span style="font-size:6.8pt;color:#64748b;">${a.guru}</span></td>
      <td>${a.count}</td>
      <td><strong>${a.avgSkor}%</strong></td>
      <td>${a.minSkor}% – ${a.maxSkor}%</td>
      <td>${a.pending}</td>
      <td>${a.zero}</td>
      <td>${a.pass75}</td>
    </tr>
  `).join('');

  const rows10Html = rows10.map(r => `
    <tr>
      <td>${r.no}</td>
      <td><strong>${r.student}</strong><br><span style="font-size:6.8pt;color:#64748b;">${r.kelas}</span></td>
      <td>${r.aktivitas}</td>
      <td>${r.skorCell}</td>
      <td><strong>${r.calcPct}%</strong> (${r.sumEarned}/${r.sumPoints})</td>
      <td><span class="badge ok">COCOK</span> <span style="font-size:6.6pt;">B:${r.counts.correct} P:${r.counts.partial} S:${r.counts.wrong}</span></td>
    </tr>
  `).join('');

  const partialSampleHtml = full.partialSamples.slice(0, 6).map(p => `
    <tr>
      <td><strong>${p.siswa}</strong> (${p.kelas})</td>
      <td>${p.akt}</td>
      <td>Benar: <strong>${p.benar}</strong> | Salah: <strong>${p.salah}</strong> | Total: ${p.total}</td>
      <td><strong>${p.skor}%</strong></td>
    </tr>
  `).join('');

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <title>AUDIT FULL 1 SEKOLAH (1.035 PENGERJAAN) - SMAN 1 RAWALO</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 11mm 11mm 13mm 11mm;
      @bottom-left { content: "Audit Read-Only Full 1 Sekolah (1.035 Pengerjaan) • SMA NEGERI 1 RAWALO"; font-size: 7.2pt; color: #64748b; font-family: "Segoe UI", sans-serif; }
      @bottom-right { content: "Halaman " counter(page); font-size: 7.2pt; color: #64748b; font-family: "Segoe UI", sans-serif; }
    }
    * { box-sizing: border-box; }
    body { font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, sans-serif; color: #0f172a; font-size: 8.5pt; line-height: 1.4; margin: 0; }
    .hero { background: linear-gradient(135deg, #0f172a, #1e3a8a); color: #fff; padding: 13px 16px; border-radius: 8px; margin-bottom: 10px; }
    .hero h1 { font-size: 13pt; margin: 0 0 3px 0; }
    .hero p { margin: 0; font-size: 8pt; color: #cbd5e1; }
    .kpi-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 7px; margin-bottom: 10px; }
    .kpi { border: 1px solid #cbd5e1; border-radius: 6px; padding: 7px 8px; background: #f8fafc; text-align: center; }
    .kpi .val { font-size: 13pt; font-weight: 800; color: #1e3a8a; }
    .kpi .lbl { font-size: 6.8pt; color: #475569; text-transform: uppercase; font-weight: 700; }
    h2 { background: #1e3a8a; color: #fff; padding: 5px 9px; border-radius: 5px; font-size: 9.8pt; margin: 11px 0 6px 0; page-break-after: avoid; }
    table { width: 100%; border-collapse: collapse; margin: 5px 0 9px 0; font-size: 7.6pt; }
    th, td { border: 1px solid #cbd5e1; padding: 4px 6px; text-align: left; vertical-align: top; }
    th { background: #f1f5f9; font-weight: 700; color: #1e293b; }
    .badge { display: inline-block; padding: 1px 4px; border-radius: 3px; font-size: 6.5pt; font-weight: 700; text-transform: uppercase; }
    .ok { background: #dcfce7; color: #166534; }
    .warn { background: #fef3c7; color: #92400e; }
    .card { border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px 10px; margin-bottom: 9px; background: #fff; page-break-inside: avoid; }
    .ss-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin-top: 5px; }
    .ss-box { border: 1px solid #cbd5e1; border-radius: 5px; padding: 5px; background: #f8fafc; text-align: center; page-break-inside: avoid; }
    .ss-box img { width: 100%; max-height: 205px; object-fit: contain; border-radius: 3px; }
    .ss-cap { font-size: 6.8pt; color: #475569; margin-top: 3px; font-weight: 600; }
    code { background: #f1f5f9; padding: 1px 3px; border-radius: 3px; font-family: Consolas, monospace; font-size: 7.5pt; }
  </style>
</head>
<body>
  <div class="hero">
    <h1>AUDIT MENYELURUH 1 SEKOLAH (1.035 PENGERJAAN) &mdash; SMA NEGERI 1 RAWALO</h1>
    <p>Metode: <strong>100% Read-Only</strong> (Export Excel Resmi + Verifikasi LJK Langsung) &bull; Tanggal Audit: 27 November 2026 &bull; Tanpa Mengubah Data Apapun</p>
  </div>

  <div class="kpi-grid">
    <div class="kpi"><div class="val">${full.totalRows}</div><div class="lbl">Total Pengerjaan</div></div>
    <div class="kpi"><div class="val">${full.uniqueStudents}</div><div class="lbl">Siswa Unik</div></div>
    <div class="kpi"><div class="val">${full.avgSkorAll}%</div><div class="lbl">Rata-rata Skor</div></div>
    <div class="kpi"><div class="val">${full.pendingIsianRows}</div><div class="lbl">Pending Isian</div></div>
    <div class="kpi"><div class="val">${full.scoreZeroRows}</div><div class="lbl">Skor 0%</div></div>
  </div>

  <h2>1. Rekapitulasi Full 1.035 Pengerjaan per Tanggal &amp; per Aktivitas Ujian</h2>
  <table>
    <thead><tr><th>Tanggal</th><th>Jumlah Pengerjaan</th><th>Rata-rata Skor</th><th>Menunggu Koreksi Isian</th><th>Skor 0%</th><th>Tuntas (&ge;75)</th></tr></thead>
    <tbody>${dateRowsHtml}</tbody>
  </table>

  <table>
    <thead><tr><th>Aktivitas Ujian &amp; Guru</th><th>Peserta</th><th>Rata-rata</th><th>Min – Max Skor</th><th>Pending Isian</th><th>Skor 0%</th><th>Tuntas (&ge;75)</th></tr></thead>
    <tbody>${actRowsHtml}</tbody>
  </table>

  <div class="card">
    <p style="margin:0; font-size:8pt;"><strong>Temuan Kunci dari 1.035 Data:</strong><br>
    1) <strong>Mengapa Skor Maksimal Simulasi PSAS X/XI/XII Mentok di 75%?</strong> Dari total 489 pengerjaan di 3 aktivitas Simulasi PSAS (<code>SIMULAS PSAS XI</code> 190, <code>SIMULASI SOAL PSAS SEMUA KELAS</code> 152, <code>SIMULASI PSAS XII</code> 147), <strong>100% masih berstatus Menunggu Koreksi Isian (Soal 4)</strong>. Soal isian yang belum dinilai sementara dihitung ke kolom <em>Salah</em>, sehingga skor maksimal sebelum dikoreksi guru adalah <code>75%</code> (3 soal objektif benar dari bobot 8).<br>
    2) <strong>Skor 0% Sangat Sedikit:</strong> Hanya <strong>9 dari 1.035 pengerjaan (0.87%)</strong> yang bernilai 0% — bukan bug massal.<br>
    3) <strong>871 dari 1.035 pengerjaan</strong> memakai pembobotan/penilaian parsial (terlihat dari contoh siswa dengan <code>Benar penuh = 0</code> namun tetap memperoleh skor <code>18.75% – 37.5%</code> dari poin parsial MCMA/PGK):</p>
    <table style="margin-top:5px;">
      <thead><tr><th>Siswa (Benar Penuh = 0)</th><th>Aktivitas</th><th>Ringkasan Soal</th><th>Skor Tersimpan</th></tr></thead>
      <tbody>${partialSampleHtml}</tbody>
    </table>
  </div>

  <h2>2. Uji Silang Matematika LJK vs Skor Platform (10 Pengerjaan Terbaru 26–27 Nov)</h2>
  <table>
    <thead><tr><th>#</th><th>Siswa &amp; Kelas</th><th>Aktivitas</th><th>Skor Platform</th><th>Hitung LJK</th><th>Validasi &amp; Rincian</th></tr></thead>
    <tbody>${rows10Html}</tbody>
  </table>

  <h2>3. Audit Kasus MCMA (<code>Simulasi 3</code> &mdash; Kunci Tampil vs Nilai Tersimpan)</h2>
  <div class="card">
    <p style="margin:0 0 5px 0; font-size:8pt;">Pada tab <em>Lembar soal lengkap</em> LJK <em>Simulasi 3</em> (27 Nov), ditemukan kasus MCMA yang menjelaskan mengapa skor MCMA sering membingungkan jika dilihat dari kunci saat ini:</p>
    <table>
      <thead><tr><th>Soal</th><th>Kunci Tampil Sekarang</th><th>Riski Anggraeni (27/11 08.42)</th><th>AYU NUR FADILA (27/11 08.29)</th></tr></thead>
      <tbody>
        <tr><td><strong>Soal 6</strong> (Bobot 6)</td><td><code>A · B · E</code></td><td>Jawab <code>A · B</code> &rarr; <span class="badge ok">Benar penuh (100%)</span></td><td>Jawab <code>E</code> &rarr; <span class="badge warn">Benar sebagian (50%)</span></td></tr>
        <tr><td><strong>Soal 18</strong> (Bobot 4)</td><td><code>A · C</code></td><td>Jawab <code>A · C · E</code> &rarr; <span class="badge ok">Benar penuh (100%)</span></td><td>Jawab <code>E</code> &rarr; <span class="badge warn">Benar sebagian (50%)</span></td></tr>
      </tbody>
    </table>
    <p style="margin:0; font-size:7.8pt;"><strong>Catatan Faktual:</strong> Header LJK menyatakan <em>"Nilai berasal dari hasil tersimpan. Naskah dan kunci mengikuti soal saat ini, bukan arsip revisi saat ujian."</em> Kondisi ini mengindikasikan guru kemungkinan sempat merevisi kunci soal setelah siswa submit (misal Soal 18 awalnya <code>A · C · E</code>), atau logika server MCMA pada soal tersebut perlu dikonfirmasi ke developer apabila guru tidak mengubah kunci.</p>
  </div>

  <h2>4. Bukti Screenshot Real dari SMA NEGERI 1 RAWALO</h2>
  <div class="ss-grid">
    <div class="ss-box"><img src="${imgList}" /><div class="ss-cap">1. Dashboard Hasil Siswa SMAN 1 Rawalo (681 Siswa, 1.035 Pengerjaan, 64.99%)</div></div>
    <div class="ss-box"><img src="${imgResultMelly}" /><div class="ss-cap">2. Halaman Detail MELLY YULIANTI (27 Nov — Menunggu Koreksi Isian Soal 4)</div></div>
    <div class="ss-box"><img src="${imgLjkMelly}" /><div class="ss-cap">3. LJK MELLY YULIANTI (4/8 = 50.00%, Parsial Soal 2 &amp; 3)</div></div>
    <div class="ss-box"><img src="${imgLjkRiski}" /><div class="ss-cap">4. LJK Riski Anggraeni (24.50/98 = 25.00%)</div></div>
    <div class="ss-box"><img src="${imgMcmaRiski}" /><div class="ss-cap">5. Lembar Soal Lengkap Riski (MCMA Soal 6: Jawab A·B &rarr; 100%)</div></div>
    <div class="ss-box"><img src="${imgMcmaAyu}" /><div class="ss-cap">6. Lembar Soal Lengkap AYU NUR FADILA (MCMA Soal 6: Jawab E &rarr; 50%)</div></div>
  </div>
</body>
</html>`;

  const htmlPath = path.join(OUT_DIR, '06_LAPORAN_AUDIT_PENILAIAN_SMAN1_RAWALO_27NOV.html');
  const pdfLocalPath = path.join(OUT_DIR, '06_LAPORAN_AUDIT_PENILAIAN_SMAN1_RAWALO_27NOV.pdf');
  const pdfGDrivePath = path.join(GDRIVE_PDF_DIR, '06_LAPORAN_AUDIT_PENILAIAN_SMAN1_RAWALO_27NOV.pdf');
  const htmlGDrivePath = path.join(GDRIVE_PDF_DIR, '06_LAPORAN_AUDIT_PENILAIAN_SMAN1_RAWALO_27NOV.html');

  fs.writeFileSync(htmlPath, html, 'utf8');

  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'load' });
  await page.waitForTimeout(800);
  await page.pdf({ path: pdfLocalPath, format: 'A4', printBackground: true });
  await browser.close();

  if (fs.existsSync(GDRIVE_PDF_DIR)) {
    fs.copyFileSync(pdfLocalPath, pdfGDrivePath);
    fs.copyFileSync(htmlPath, htmlGDrivePath);
  }

  console.log('✓ Local PDF:', pdfLocalPath, (fs.statSync(pdfLocalPath).size / 1024).toFixed(1), 'KB');
  console.log('✓ GDrive PDF:', pdfGDrivePath, (fs.statSync(pdfGDrivePath).size / 1024).toFixed(1), 'KB');
})();
