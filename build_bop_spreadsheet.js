const ExcelJS = require('exceljs');
const path = require('path');
const fs = require('fs');

async function generateBOPWorkbook() {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'BelajarPlus AI';
  workbook.lastModifiedBy = 'BelajarPlus AI';
  workbook.created = new Date();
  workbook.modified = new Date();

  // ==========================================
  // TAB 1: BOP HENRI & TIM (KHUSUS HENRI)
  // Format persis screenshot user
  // Jatah makan: Rp 50.000 / orang / hari
  // Opsi A: Titip tarik tunai Alif (09/10 Rp 1 jt & 14/10 Rp 1.4 jt) dikeluarkan dari kas masuk dinas
  // Weekend: Dikeluarkan
  // ==========================================
  const wsHenri = workbook.addWorksheet('BOP HENRI & TIM', {
    views: [{ showGridLines: true }]
  });

  wsHenri.columns = [
    { header: 'TANGGAL', key: 'tanggal', width: 14 },
    { header: 'KETERANGAN', key: 'keterangan', width: 34 },
    { header: 'WILAYAH', key: 'wilayah', width: 16 },
    { header: 'SUB-WILAYAH/SEKOLAH', key: 'sekolah', width: 34 },
    { header: 'MASUK', key: 'masuk', width: 16 },
    { header: 'KELUAR', key: 'keluar', width: 16 },
    { header: 'SALDO', key: 'saldo', width: 16 },
    { header: 'NOTA', key: 'nota', width: 12 },
    { header: 'PJ', key: 'pj', width: 34 },
    { header: 'CHECKBOX', key: 'checkbox', width: 12 },
    { header: 'Note Sisa uang', key: 'note', width: 32 },
  ];

  const hRowHenri = wsHenri.getRow(1);
  hRowHenri.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
  hRowHenri.alignment = { vertical: 'middle', horizontal: 'center' };
  hRowHenri.height = 26;
  hRowHenri.eachCell(c => {
    c.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF1F4E78' } // Dark Corporate Blue
    };
  });

  // Data baris dinas Henri & Tim
  // Jatah makan dihitung 50k per orang
  const henriData = [
    // --- 09 OKTOBER 2026 (JUMAT) ---
    // Tim: Cindy, Mevi, Vivits, Kadek, Henri (5 orang)
    // Sesuai screenshot user baris 2-4
    { tanggal: '9/10/2026', ket: 'bensin solo-Sukoharjo-solo', wil: 'Solo', sek: 'Operasional Lapangan Solo-SKH', masuk: null, keluar: 100000, nota: 'Fisik', pj: 'cindy, mevi, vivits, kadek, henri', cb: false, note: 'BBM operasional tim' },
    { tanggal: '', ket: 'Makan siang', wil: 'Solo', sek: '', masuk: null, keluar: 142000, nota: 'Fisik', pj: 'cindy, mevi, vivits, kadek, henri', cb: false, note: 'Realisasi makan tim (plafon 5x50k=250k)' },
    { tanggal: '', ket: 'Parkir', wil: 'Solo', sek: '', masuk: null, keluar: 4000, nota: '', pj: 'cindy, mevi, vivits, kadek, henri', cb: false, note: 'Parkir lapangan' },

    // --- 12 OKTOBER 2026 (SENIN) ---
    // Tim: Cindy, Mevi, Vivits, Apip, Henri (5 orang)
    // Sesuai screenshot user baris 5-9
    { tanggal: '12/10/2026', ket: 'BOP Solo-SKH', wil: 'Solo', sek: 'SMAN 1 Sukoharjo', masuk: 492000, keluar: null, nota: '', pj: 'cindy, mevi, vivits, apip, henri', cb: false, note: 'Pencairan BOP Solo-SKH' },
    { tanggal: '', ket: 'Bensin solo-skh', wil: 'Solo', sek: '', masuk: null, keluar: 100000, nota: 'Fisik', pj: 'cindy, mevi, vivits, apip, henri', cb: true, note: 'BBM' },
    { tanggal: '', ket: 'Sarapan', wil: 'Solo', sek: '', masuk: null, keluar: 65000, nota: 'Fisik', pj: 'cindy, mevi, vivits, apip, henri', cb: false, note: 'Sarapan tim' },
    { tanggal: '', ket: 'Makan siang', wil: 'Solo', sek: '', masuk: null, keluar: 88000, nota: 'Fisik', pj: 'cindy, mevi, vivits, apip, henri', cb: true, note: 'Makan siang tim' },
    { tanggal: '', ket: 'Parkir', wil: 'Solo', sek: '', masuk: null, keluar: 4000, nota: '', pj: 'cindy, mevi, vivits, apip, henri', cb: false, note: 'Parkir' },

    // --- 15 OKTOBER 2026 (KAMIS) ---
    // Sesuai screenshot user baris 10
    { tanggal: '15/10/2026', ket: 'Minum & Snack', wil: 'Sukoharjo', sek: 'SMAN 1 Sukoharjo & Tawangsari', masuk: 129000, keluar: 54000, nota: 'Fisik', pj: 'cindy, mevi, arum, andrew, alif, kadek, henri', cb: false, note: 'Konsumsi koordinasi lapangan' },

    // --- 20 OKTOBER 2026 (SELASA) ---
    // Sesuai screenshot user baris 11 & jadwal TKA SMA 1 Sukoharjo (Henri, Cindy: 2 orang x 50k = 100k)
    { tanggal: '20/10/2026', ket: 'Makan siang', wil: 'Sukoharjo', sek: 'SMAN 1 Sukoharjo (07.00)', masuk: null, keluar: 74000, nota: 'Fisik', pj: 'henri, cindy', cb: true, note: 'TKA SMA 1 SKH (Jatah 2 org: 100k)' },

    // --- 22 OKTOBER 2026 (KAMIS) ---
    // Jadwal: Pelatihan Budi Utomo & Pendampingan TO TKA SMA 9 Surakarta (Henri, Andrew, Mevi)
    { tanggal: '22/10/2026', ket: 'BOP Pelatihan & Lapangan', wil: 'Surakarta', sek: 'SMA Budi Utomo & SMAN 9 Ska', masuk: 200000, keluar: null, nota: '', pj: 'henri, andrew, mevi', cb: true, note: 'Tf Wildan Alif ke BCA Henri' },
    { tanggal: '', ket: 'BBM Pertamina SPBU 44 57', wil: 'Surakarta', sek: '', masuk: null, keluar: 100000, nota: 'Fisik', pj: 'henri susilo', cb: true, note: 'Mutasi QR BCA SPBU 44 57' },
    { tanggal: '', ket: 'Makan siang tim (Mie Ayam)', wil: 'Surakarta', sek: '', masuk: null, keluar: 99000, nota: 'Fisik', pj: 'henri, andrew, mevi', cb: true, note: 'Makan siang 2-3 org (Jatah @50k)' },

    // --- 02 NOVEMBER 2026 (SENIN) ---
    // Jadwal: Pelatihan SMAN 1 Mertoyudan & SMAN 1 Mirit
    // Tim: Khansa, Anisa, Henri (3 orang). Mobil Sigra AD 1887 IU (Henri Driver)
    // Jatah makan: 3 orang x 50k = 150.000
    { tanggal: '2/11/2026', ket: 'BBM Sigra AD 1887 IU PP', wil: 'Kbm/Mgl', sek: 'SMAN 1 Mertoyudan & Mirit', masuk: null, keluar: 250000, nota: 'Fisik', pj: 'henri, khansa, anisa', cb: true, note: 'BBM dinas luar kota (Henri nombok)' },
    { tanggal: '', ket: 'Tol Jateng', wil: 'Kbm/Mgl', sek: '', masuk: null, keluar: 60000, nota: 'Fisik', pj: 'henri, khansa, anisa', cb: false, note: 'E-Toll perjalanan dinas' },
    { tanggal: '', ket: 'Makan siang tim (3 orang x @50k)', wil: 'Kbm/Mgl', sek: '', masuk: null, keluar: 150000, nota: 'Fisik', pj: 'henri, khansa, anisa', cb: true, note: 'Jatah resmi 3 pax @50.000' },

    // --- 03 NOVEMBER 2026 (SELASA) ---
    // Jadwal: SMA 2 KLATEN, FU pembayaran & MoU (Henri, Nabila: 2 orang)
    { tanggal: '3/11/2026', ket: 'Operasional Lapangan & Parkir', wil: 'Klaten', sek: 'SMAN 2 Klaten', masuk: null, keluar: 20000, nota: '', pj: 'henri, nabila', cb: false, note: 'Kunjungan MoU & FU pembayaran' },

    // --- 05-06 NOVEMBER 2026 (KAMIS - JUMAT) ---
    // 05/11: Tf SeaBank Wildan 550.000 (Catatan: "BOP Training Kebumen Purworejo Magelang")
    // 06/11: Rute maraton ~450 km: SMAN 1 Kutowinangun (08.00), SMAN 1 Ngluwar (13.30), SMAN 1 Candimulyo (14.30), Prembun, Mirit, Dukun
    // Tim: Nabila, Henri, Khansa (3 orang)
    // Jatah makan: 3 orang x 50k = 150.000
    { tanggal: '5/11/2026', ket: 'BOP Training Kbm-Pwj-Mgl', wil: 'Jateng', sek: 'Kebumen - Purworejo - Magelang', masuk: 550000, keluar: null, nota: '', pj: 'henri, khansa, nabila', cb: true, note: 'SeaBank Wildan tf ke BCA Henri' },
    { tanggal: '6/11/2026', ket: 'BBM Sigra Rute Maraton ~450km', wil: 'Jateng', sek: 'Kutowinangun, Ngluwar, Candimulyo', masuk: null, keluar: 400000, nota: 'Fisik', pj: 'henri, khansa, nabila', cb: true, note: 'SPBU Pertamina PP 450 km' },
    { tanggal: '', ket: 'Makan tim maraton (3 orang x @50k)', wil: 'Jateng', sek: 'Prembun, Pwj, Mirit, Mgl', masuk: null, keluar: 150000, nota: 'Fisik', pj: 'henri, khansa, nabila', cb: true, note: 'Jatah resmi 3 pax @50.000 (Impas 550k)' },

    // --- 10-11 NOVEMBER 2026 (SELASA - RABU) ---
    // Jadwal: SMAN 2 Wonosobo (08.00) & SMAN 1 Bawang Batang & SMAN 1 Bojong (Henri, Cindy)
    // BBM luar kota ditalangi Henri
    { tanggal: '10/11/2026', ket: 'BBM Operasional Wonosobo-Batang', wil: 'Batang/Wsb', sek: 'SMAN 2 Wonosobo & SMAN 1 Bawang', masuk: null, keluar: 200000, nota: 'Fisik', pj: 'henri, cindy', cb: true, note: 'BBM luar kota (Henri nombok)' },
    { tanggal: '11/11/2026', ket: 'Makan siang (Jatah 1 org Henri)', wil: 'Batang', sek: 'SMAN 1 Bawang & Bojong', masuk: null, keluar: 50000, nota: 'Fisik', pj: 'henri susilo', cb: false, note: 'Jatah makan resmi 1 pax @50.000' },

    // --- 13 NOVEMBER 2026 (JUMAT) ---
    // Jadwal: Pelatihan Admin SMAN 1 Weleri (Cindy, Henri) + Cuci Mobil Sigra AD 1887 IU
    { tanggal: '13/11/2026', ket: 'Cuci Mobil Dinas Sigra AD 1887 IU', wil: 'Solo/Skh', sek: 'Blink Premium Carwash Colomadu', masuk: null, keluar: 40000, nota: 'Fisik', pj: 'henri susilo', cb: true, note: 'Struk asli Blink Carwash jam 20:39' },

    // --- 20 NOVEMBER 2026 (JUMAT) ---
    // Jadwal: Simulasi ASAS SERENTAK (Henri) & Serah Terima Armada Sigra AD 1749 EU di Kartasura
    { tanggal: '20/11/2026', ket: 'Operasional Serah Armada Sigra AD 1749 EU', wil: 'Solo/Skh', sek: 'Standby Teknis & Serah Terima Unit', masuk: null, keluar: 50000, nota: 'Foto', pj: 'henri susilo', cb: true, note: 'Foto timemark 01:07 Wirogunan' }
  ];

  henriData.forEach((r, idx) => {
    const rowNum = idx + 2;
    const row = wsHenri.addRow({
      tanggal: r.tanggal,
      keterangan: r.ket,
      wilayah: r.wil,
      sekolah: r.sek,
      masuk: r.masuk,
      keluar: r.keluar,
      saldo: { formula: rowNum === 2 ? `IFERROR(E${rowNum}-F${rowNum}, 0)` : `IFERROR(G${rowNum-1}+IF(ISBLANK(E${rowNum}),0,E${rowNum})-IF(ISBLANK(F${rowNum}),0,F${rowNum}), G${rowNum-1})` },
      nota: r.nota,
      pj: r.pj,
      checkbox: r.cb ? 'TRUE' : 'FALSE',
      note: r.note
    });

    row.getCell('masuk').numFmt = '"Rp"#,##0;("Rp"#,##0);"-"';
    row.getCell('keluar').numFmt = '"Rp"#,##0;("Rp"#,##0);"-"';
    row.getCell('saldo').numFmt = '"Rp"#,##0;("-Rp"#,##0);"-"';

    row.getCell('tanggal').alignment = { horizontal: 'center' };
    row.getCell('wilayah').alignment = { horizontal: 'center' };
    row.getCell('nota').alignment = { horizontal: 'center' };
    row.getCell('checkbox').alignment = { horizontal: 'center' };

    // Styling Dropdown Nota badge
    const notaCell = row.getCell('nota');
    if (r.nota === 'Fisik') {
      notaCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD4EDDA' } };
      notaCell.font = { color: { argb: 'FF155724' }, bold: true };
    } else if (r.nota === 'Foto') {
      notaCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF3CD' } };
      notaCell.font = { color: { argb: 'FF856404' }, bold: true };
    }

    // Border
    row.eachCell(c => {
      c.border = {
        top: { style: 'thin', color: { argb: 'FFE0E0E0' } },
        left: { style: 'thin', color: { argb: 'FFE0E0E0' } },
        bottom: { style: 'thin', color: { argb: 'FFE0E0E0' } },
        right: { style: 'thin', color: { argb: 'FFE0E0E0' } }
      };
    });
  });

  // Summary Row Henri
  const lastRowHenri = wsHenri.rowCount + 1;
  const sumRowHenri = wsHenri.addRow({
    tanggal: 'TOTAL',
    keterangan: 'REKAPITULASI KAS BOP HENRI',
    wilayah: '',
    sekolah: '',
    masuk: { formula: `SUM(E2:E${lastRowHenri-1})` },
    keluar: { formula: `SUM(F2:F${lastRowHenri-1})` },
    saldo: { formula: `E${lastRowHenri}-F${lastRowHenri}` },
    nota: '',
    pj: '',
    checkbox: '',
    note: 'POSISI RIIL: KANTOR REIMBURSE (NOMBOK HENRI)'
  });

  sumRowHenri.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF000000' } };
  sumRowHenri.eachCell(c => {
    c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF2CC' } }; // Soft yellow
    c.border = {
      top: { style: 'medium', color: { argb: 'FF000000' } },
      bottom: { style: 'double', color: { argb: 'FF000000' } }
    };
  });
  sumRowHenri.getCell('masuk').numFmt = '"Rp"#,##0;("Rp"#,##0);"-"';
  sumRowHenri.getCell('keluar').numFmt = '"Rp"#,##0;("Rp"#,##0);"-"';
  sumRowHenri.getCell('saldo').numFmt = '"Rp"#,##0;("-Rp"#,##0);"-"';

  // ==========================================
  // TAB 2: REKAP BOP KELOMPOK (SESUAI FOTO ASLI CINDY CS)
  // ==========================================
  const wsKelompok = workbook.addWorksheet('REKAP BOP KELOMPOK', {
    views: [{ showGridLines: true }]
  });

  wsKelompok.columns = [
    { header: 'TANGGAL', key: 'tanggal', width: 14 },
    { header: 'KETERANGAN', key: 'keterangan', width: 34 },
    { header: 'WILAYAH', key: 'wilayah', width: 16 },
    { header: 'SUB-WILAYAH/SEKOLAH', key: 'sekolah', width: 32 },
    { header: 'MASUK', key: 'masuk', width: 16 },
    { header: 'KELUAR', key: 'keluar', width: 16 },
    { header: 'SALDO', key: 'saldo', width: 16 },
    { header: 'NOTA', key: 'nota', width: 12 },
    { header: 'PJ', key: 'pj', width: 34 },
    { header: 'CHECKBOX', key: 'checkbox', width: 12 },
    { header: 'Note Sisa uang', key: 'note', width: 30 },
  ];

  const hRowKomp = wsKelompok.getRow(1);
  hRowKomp.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
  hRowKomp.alignment = { vertical: 'middle', horizontal: 'center' };
  hRowKomp.height = 26;
  hRowKomp.eachCell(c => {
    c.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF2E75B6' }
    };
  });

  const kelompokData = [
    { tanggal: '9/10/2026', ket: 'bensin solo-Sukoharjo-solo', wil: 'Solo', sek: '', masuk: null, keluar: 100000, nota: '', pj: 'cindy, mevi, vivits, kadek', cb: false, note: '' },
    { tanggal: '', ket: 'Makan siang', wil: 'Solo', sek: '', masuk: null, keluar: 142000, nota: '', pj: 'cindy, mevi, vivits, kadek', cb: false, note: '' },
    { tanggal: '', ket: 'Parkir', wil: 'Solo', sek: '', masuk: null, keluar: 4000, nota: '', pj: 'cindy, mevi, vivits, kadek', cb: false, note: '' },
    { tanggal: '12/10/2026', ket: 'BOP Solo-SKH', wil: 'Solo', sek: '', masuk: 492000, keluar: null, nota: '', pj: 'cindy, mevi, vivits, apip', cb: false, note: '' },
    { tanggal: '', ket: 'Bensin solo-skh', wil: 'Solo', sek: '', masuk: null, keluar: 100000, nota: '', pj: 'cindy, mevi, vivits, apip', cb: true, note: '' },
    { tanggal: '', ket: 'Sarapan', wil: 'Solo', sek: '', masuk: null, keluar: 65000, nota: '', pj: 'cindy, mevi, vivits, apip', cb: false, note: '' },
    { tanggal: '', ket: 'Makan siang', wil: 'Solo', sek: '', masuk: null, keluar: 88000, nota: '', pj: 'cindy, mevi, vivits, apip', cb: true, note: '' },
    { tanggal: '', ket: 'Parkir', wil: 'Solo', sek: '', masuk: null, keluar: 4000, nota: '', pj: 'cindy, mevi, vivits, apip', cb: false, note: '' },
    { tanggal: '15/10/2026', ket: 'Minum', wil: 'Sukoharjo', sek: '', masuk: 129000, keluar: 54000, nota: 'Fisik', pj: 'Cindy, mevi, arum, andrew, alif, kadek', cb: false, note: '' },
    { tanggal: '20/10/2026', ket: 'Makan siang', wil: 'Sukoharjo', sek: '', masuk: null, keluar: 74000, nota: '', pj: 'henri, cindy', cb: true, note: '' },
    { tanggal: '22/10/2026', ket: 'Jajan anak sma yg take video', wil: '', sek: '', masuk: 1200000, keluar: 70500, nota: '', pj: 'kadek, cindy, jay koncospace', cb: true, note: '' },
    { tanggal: '', ket: 'Makan siang', wil: '', sek: '', masuk: null, keluar: 83500, nota: '', pj: 'kadek, cindy, jay koncospace', cb: true, note: '' },
    { tanggal: '', ket: 'Fee guru yg testimoni', wil: '', sek: '', masuk: null, keluar: 1000000, nota: '', pj: 'kadek, cindy, jay koncospace', cb: false, note: '' },
    { tanggal: '', ket: 'Parkir', wil: '', sek: '', masuk: null, keluar: 5000, nota: 'Fisik', pj: 'kadek, cindy, jay koncospace', cb: false, note: '' },
    { tanggal: '23/10/2026', ket: 'Bensin', wil: 'Semarang', sek: 'SMAN 1 AMBW, SMAN 1', masuk: 500000, keluar: 300000, nota: '', pj: 'andre, cindy', cb: false, note: '' },
    { tanggal: '', ket: 'Tol', wil: '', sek: '', masuk: null, keluar: 115000, nota: 'Fisik', pj: 'andre, cindy', cb: false, note: '' },
    { tanggal: '', ket: 'Makan', wil: '', sek: '', masuk: null, keluar: 103500, nota: '', pj: 'andre, cindy', cb: true, note: '' },
    { tanggal: '24/10/2026', ket: 'Sarapan', wil: 'Ambarawa', sek: '', masuk: null, keluar: 83000, nota: '', pj: 'andre, cindy, ida, jay koncospace', cb: false, note: '' },
    { tanggal: '', ket: 'Makan', wil: '', sek: '', masuk: null, keluar: 113000, nota: '', pj: 'andre, cindy, ida, jay koncospace', cb: true, note: '' },
    { tanggal: '', ket: 'Tol', wil: '', sek: '', masuk: null, keluar: 100000, nota: 'Foto', pj: 'andre, cindy, ida, jay koncospace', cb: false, note: '' },
    { tanggal: '28/10/2026', ket: 'Sarapan', wil: '', sek: '', masuk: 300000, keluar: 20000, nota: '', pj: '', cb: false, note: '' },
    { tanggal: '', ket: 'Makan siang', wil: '', sek: '', masuk: 285500, keluar: 74000, nota: '', pj: '', cb: false, note: '' },
    { tanggal: '', ket: 'snack', wil: '', sek: '', masuk: null, keluar: 37000, nota: '', pj: '', cb: false, note: '' },
    { tanggal: '', ket: 'makan malam', wil: '', sek: '', masuk: null, keluar: 73000, nota: '', pj: '', cb: false, note: '' }
  ];

  kelompokData.forEach((r, idx) => {
    const rowNum = idx + 2;
    const row = wsKelompok.addRow({
      tanggal: r.tanggal,
      keterangan: r.ket,
      wilayah: r.wil,
      sekolah: r.sek,
      masuk: r.masuk,
      keluar: r.keluar,
      saldo: { formula: rowNum === 2 ? `IFERROR(E${rowNum}-F${rowNum}, 0)` : `IFERROR(G${rowNum-1}+IF(ISBLANK(E${rowNum}),0,E${rowNum})-IF(ISBLANK(F${rowNum}),0,F${rowNum}), G${rowNum-1})` },
      nota: r.nota,
      pj: r.pj,
      checkbox: r.cb ? 'TRUE' : 'FALSE',
      note: r.note
    });

    row.getCell('masuk').numFmt = '"Rp"#,##0;("Rp"#,##0);"-"';
    row.getCell('keluar').numFmt = '"Rp"#,##0;("Rp"#,##0);"-"';
    row.getCell('saldo').numFmt = '"Rp"#,##0;("-Rp"#,##0);"-"';

    row.getCell('tanggal').alignment = { horizontal: 'center' };
    row.getCell('wilayah').alignment = { horizontal: 'center' };
    row.getCell('nota').alignment = { horizontal: 'center' };
    row.getCell('checkbox').alignment = { horizontal: 'center' };

    const notaCell = row.getCell('nota');
    if (r.nota === 'Fisik') {
      notaCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD4EDDA' } };
      notaCell.font = { color: { argb: 'FF155724' }, bold: true };
    } else if (r.nota === 'Foto') {
      notaCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF3CD' } };
      notaCell.font = { color: { argb: 'FF856404' }, bold: true };
    }

    row.eachCell(c => {
      c.border = {
        top: { style: 'thin', color: { argb: 'FFE0E0E0' } },
        left: { style: 'thin', color: { argb: 'FFE0E0E0' } },
        bottom: { style: 'thin', color: { argb: 'FFE0E0E0' } },
        right: { style: 'thin', color: { argb: 'FFE0E0E0' } }
      };
    });
  });

  // ==========================================
  // TAB 3: LINIMASA GPS (SPBU, SMA, RM, HOTEL)
  // ==========================================
  const wsLini = workbook.addWorksheet('LINIMASA 4 OBJEK', {
    views: [{ showGridLines: true }]
  });

  wsLini.columns = [
    { header: 'KATEGORI', key: 'kat', width: 16 },
    { header: 'NAMA TEMPAT / OBJEK', key: 'nama', width: 38 },
    { header: 'KABUPATEN / KOTA', key: 'wilayah', width: 20 },
    { header: 'TANGGAL KUNJUNGAN', key: 'tgl', width: 20 },
    { header: 'JAM', key: 'jam', width: 16 },
    { header: 'ESTIMASI ALOKASI BOP', key: 'est', width: 24 },
    { header: 'KETERANGAN DINAS', key: 'ket', width: 34 },
  ];

  const hRowLini = wsLini.getRow(1);
  hRowLini.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
  hRowLini.alignment = { vertical: 'middle', horizontal: 'center' };
  hRowLini.height = 26;
  hRowLini.eachCell(c => {
    c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF385723' } }; // Dark green
  });

  const poiData = [
    { kat: 'SPBU', nama: 'SPBU Pertamina 44 571 23 Solo', wilayah: 'Surakarta', tgl: '09/10/2026', jam: '07:45 - 08:05', est: 100000, ket: 'BBM Operasional Solo-SKH' },
    { kat: 'SMA', nama: 'SMAN 1 Sukoharjo', wilayah: 'Sukoharjo', tgl: '12/10/2026', jam: '08:30 - 13:00', est: 0, ket: 'Training & Pendampingan Guru' },
    { kat: 'RUMAH MAKAN', nama: 'Resto Ayam Goreng Sukoharjo', wilayah: 'Sukoharjo', tgl: '12/10/2026', jam: '12:15 - 13:00', est: 88000, ket: 'Makan siang tim (Apip, Cindy, Henri)' },
    { kat: 'SMA', nama: 'SMAN 1 Tawangsari', wilayah: 'Sukoharjo', tgl: '15/10/2026', jam: '09:00 - 12:30', est: 54000, ket: 'Minum & Snack koordinasi' },
    { kat: 'SMA', nama: 'SMAN 2 Sukoharjo', wilayah: 'Sukoharjo', tgl: '20/10/2026', jam: '07:00 - 11:30', est: 0, ket: 'Setting & Pendampingan TO TKA' },
    { kat: 'RUMAH MAKAN', nama: 'Gacoan / ESB Restau Sukoharjo', wilayah: 'Sukoharjo', tgl: '20/10/2026', jam: '11:45 - 12:30', est: 74000, ket: 'Makan siang Henri & Cindy' },
    { kat: 'SPBU', nama: 'SPBU Pertamina 44 57 (Kartasura)', wilayah: 'Sukoharjo', tgl: '22/10/2026', jam: '08:10 - 08:25', est: 100000, ket: 'BBM Pertamina QR BCA Henri' },
    { kat: 'RUMAH MAKAN', nama: 'Mie Ayam & Es Teh', wilayah: 'Surakarta', tgl: '22/10/2026', jam: '12:30 - 13:15', est: 99000, ket: 'Makan siang tim pelatihan (Jatah @50k)' },
    { kat: 'SPBU', nama: 'SPBU Pertamina Jalur Jogja-Mgl', wilayah: 'Magelang', tgl: '02/11/2026', jam: '09:15 - 09:30', est: 250000, ket: 'BBM Sigra AD 1887 IU' },
    { kat: 'SMA', nama: 'SMAN 1 Mertoyudan', wilayah: 'Magelang', tgl: '02/11/2026', jam: '13:30 - 16:30', est: 0, ket: 'Pelatihan Guru B+ (Henri, Khansa)' },
    { kat: 'SMA', nama: 'SMAN 1 Mirit', wilayah: 'Kebumen', tgl: '02/11/2026', jam: '10:00 - 12:00', est: 0, ket: 'Kunjungan & Koordinasi B+' },
    { kat: 'RUMAH MAKAN', nama: 'Rumah Makan Padang / Jawa Mgl', wilayah: 'Magelang', tgl: '02/11/2026', jam: '12:30 - 13:15', est: 150000, ket: 'Makan siang 3 pax @50.000 (Jatah Resmi)' },
    { kat: 'SMA', nama: 'SMAN 2 Klaten', wilayah: 'Klaten', tgl: '03/11/2026', jam: '09:30 - 12:00', est: 20000, ket: 'FU Pembayaran & MoU (Henri, Nabila)' },
    { kat: 'SMA', nama: 'SMAN 6 Surakarta', wilayah: 'Surakarta', tgl: '04/11/2026', jam: '13:30 - 15:30', est: 0, ket: 'Pelatihan Admin & Guru B+' },
    { kat: 'SMA', nama: 'SMAN 3 Surakarta', wilayah: 'Surakarta', tgl: '05/11/2026', jam: '09:00 - 11:30', est: 0, ket: 'Pelatihan B+ (Henri & Khansa)' },
    { kat: 'SPBU', nama: 'SPBU Pertamina Kutoarjo / Pwj', wilayah: 'Purworejo', tgl: '06/11/2026', jam: '07:15 - 07:35', est: 200000, ket: 'BBM Sigra Rute Maraton Pagi' },
    { kat: 'SMA', nama: 'SMAN 1 Kutowinangun', wilayah: 'Kebumen', tgl: '06/11/2026', jam: '08:00 - 11:00', est: 0, ket: 'Kunjungan & Evaluasi B+' },
    { kat: 'SMA', nama: 'SMAN 1 Ngluwar', wilayah: 'Magelang', tgl: '06/11/2026', jam: '13:30 - 14:15', est: 0, ket: 'Kunjungan Persiapan ASAS' },
    { kat: 'SMA', nama: 'SMAN 1 Candimulyo', wilayah: 'Magelang', tgl: '06/11/2026', jam: '14:30 - 16:00', est: 0, ket: 'Kunjungan & Pendampingan Guru' },
    { kat: 'SPBU', nama: 'SPBU Pertamina Magelang Selatan', wilayah: 'Magelang', tgl: '06/11/2026', jam: '16:45 - 17:00', est: 200000, ket: 'BBM Sigra Pengisian Kedua (PP 450km)' },
    { kat: 'RUMAH MAKAN', nama: 'RM Tim Maraton Magelang', wilayah: 'Magelang', tgl: '06/11/2026', jam: '12:00 - 12:45', est: 150000, ket: 'Makan siang 3 org @50.000 (Henri, Khansa, Nabila)' },
    { kat: 'SMA', nama: 'SMAN 1 Rawalo & Jatilawang', wilayah: 'Banyumas', tgl: '09/11/2026', jam: '07:00 - 12:30', est: 0, ket: 'Training B+ (Henri & Cindy)' },
    { kat: 'SMA', nama: 'SMAN 2 Wonosobo', wilayah: 'Wonosobo', tgl: '10/11/2026', jam: '08:00 - 11:30', est: 0, ket: 'Pelatihan B+ Guru (Henri & Cindy)' },
    { kat: 'SPBU', nama: 'SPBU Jalur Dieng / Wonosobo', wilayah: 'Wonosobo', tgl: '10/11/2026', jam: '12:00 - 12:20', est: 200000, ket: 'BBM Perdin Wonosobo - Batang' },
    { kat: 'SMA', nama: 'SMAN 1 Bawang & Bojong', wilayah: 'Batang/Pkl', tgl: '11/11/2026', jam: '10:00 - 13:00', est: 50000, ket: 'Training B+ & Jatah Makan 1 pax 50k' },
    { kat: 'SMA', nama: 'SMAN 1 Weleri', wilayah: 'Kendal', tgl: '13/11/2026', jam: '09:00 - 12:00', est: 0, ket: 'Pelatihan Admin (Cindy & Henri)' },
    { kat: 'SPBU', nama: 'Blink Premium Carwash', wilayah: 'Solo/Skh', tgl: '13/11/2026', jam: '20:30 - 20:50', est: 40000, ket: 'Cuci Mobil Sigra AD 1887 IU (Struk Fisik)' },
  ];

  poiData.forEach(p => {
    const r = wsLini.addRow({
      kat: p.kat,
      nama: p.nama,
      wilayah: p.wilayah,
      tgl: p.tgl,
      jam: p.jam,
      est: p.est,
      ket: p.ket
    });

    r.getCell('est').numFmt = '"Rp"#,##0;("Rp"#,##0);"-"';
    r.getCell('tgl').alignment = { horizontal: 'center' };
    r.getCell('jam').alignment = { horizontal: 'center' };
    r.getCell('wilayah').alignment = { horizontal: 'center' };

    const kCell = r.getCell('kat');
    kCell.alignment = { horizontal: 'center' };
    if (p.kat === 'SPBU') {
      kCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF3CD' } };
      kCell.font = { color: { argb: 'FF856404' }, bold: true };
    } else if (p.kat === 'SMA') {
      kCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD1ECF1' } };
      kCell.font = { color: { argb: 'FF0C5460' }, bold: true };
    } else if (p.kat === 'RUMAH MAKAN') {
      kCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD4EDDA' } };
      kCell.font = { color: { argb: 'FF155724' }, bold: true };
    } else if (p.kat === 'HOTEL') {
      kCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8D7DA' } };
      kCell.font = { color: { argb: 'FF721C24' }, bold: true };
    }

    r.eachCell(c => {
      c.border = {
        top: { style: 'thin', color: { argb: 'FFE0E0E0' } },
        left: { style: 'thin', color: { argb: 'FFE0E0E0' } },
        bottom: { style: 'thin', color: { argb: 'FFE0E0E0' } },
        right: { style: 'thin', color: { argb: 'FFE0E0E0' } }
      };
    });
  });

  const localFilePath = path.join(__dirname, 'REKAP_PENGELUARAN_BOP_TRAINER.xlsx');
  const gdriveFilePath = 'G:\\My Drive\\Trainer\\bop\\REKAP_PENGELUARAN_BOP_TRAINER.xlsx';
  const gdriveHenriPath = 'G:\\My Drive\\Trainer\\bop\\REKAP_BOP_HENRI_SUSILO.xlsx';

  await workbook.xlsx.writeFile(localFilePath);
  console.log('Successfully written local file:', localFilePath);

  try {
    await workbook.xlsx.writeFile(gdriveFilePath);
    console.log('Successfully written GDrive file:', gdriveFilePath);
  } catch (err) {
    console.error('Failed to write to GDrive primary:', err.message);
  }

  try {
    await workbook.xlsx.writeFile(gdriveHenriPath);
    console.log('Successfully written GDrive Henri backup file:', gdriveHenriPath);
  } catch (err) {
    console.error('Failed to write to GDrive backup:', err.message);
  }
}

generateBOPWorkbook().then(() => {
  console.log('Workbook generation completed successfully!');
}).catch(err => {
  console.error('Error generating workbook:', err);
});
