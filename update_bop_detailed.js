const ExcelJS = require('exceljs');
const fs = require('fs');

async function updateHenriSheetDetailed() {
  const filePath = 'H:/My Drive/Trainer/bop/Realisasi BOP B+.xlsx';
  const backupPath = `H:/My Drive/Trainer/bop/Realisasi_BOP_B+_backup_${Date.now()}.xlsx`;

  try {
    fs.copyFileSync(filePath, backupPath);
    console.log('Backup created at:', backupPath);
  } catch (err) {
    console.warn('Backup skipped:', err.message);
  }

  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(filePath);

  // Remove existing BOP Henri sheet
  const existingSheet = wb.getWorksheet('BOP Henri');
  if (existingSheet) {
    wb.removeWorksheet(existingSheet.id);
  }

  // Create new worksheet
  const ws = wb.addWorksheet('BOP Henri', {
    views: [{ showGridLines: true }]
  });

  // Setup columns
  ws.columns = [
    { key: 'tanggal', width: 13 },
    { key: 'jam', width: 15 },
    { key: 'keterangan', width: 36 },
    { key: 'lokasi', width: 38 },
    { key: 'wilayah', width: 16 },
    { key: 'masuk', width: 16 },
    { key: 'keluar', width: 16 },
    { key: 'saldo', width: 16 },
    { key: 'nota', width: 14 },
    { key: 'pj', width: 26 },
    { key: 'checkbox', width: 12 },
    { key: 'note', width: 46 }
  ];

  // Header row
  const headers = [
    'TANGGAL', 'JAM', 'KETERANGAN / AGENDA', 'LOKASI / SEKOLAH / TEMPAT',
    'KOTA / KAB', 'MASUK', 'KELUAR', 'SALDO', 'NOTA', 'PJ / TIM',
    'VERIFIKASI', 'DETAIL CATATAN & ALIRAN DANA'
  ];

  const headerRow = ws.addRow(headers);
  headerRow.height = 26;

  const headerFont = { name: 'Arial', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
  const headerFill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1F4E79' } }; // Dark Navy Blue
  const thinBorder = {
    top: { style: 'thin', color: { argb: 'FFD3D3D3' } },
    left: { style: 'thin', color: { argb: 'FFD3D3D3' } },
    bottom: { style: 'thin', color: { argb: 'FFD3D3D3' } },
    right: { style: 'thin', color: { argb: 'FFD3D3D3' } }
  };

  headerRow.eachCell((cell) => {
    cell.font = headerFont;
    cell.fill = headerFill;
    cell.border = thinBorder;
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
  });

  // Complete data list
  const rows = [
    // --- 09/10/2026: Titip Tarik Tunai Alif (Magelang) ---
    {
      tanggal: '2026-10-09',
      jam: '07:30 - 08:00',
      keterangan: 'Titip Tarik Tunai Alif (BOP Magelang)',
      lokasi: 'ATM BCA / Mobile Banking',
      wilayah: 'Surakarta',
      masuk: 1000000,
      keluar: null,
      nota: 'Mutasi BCA',
      pj: 'Wildan Alif, Henri',
      checkbox: true,
      note: 'Transfer BI-FAST Alif ke Henri (Tercatat di Rekap All row 15)'
    },
    {
      tanggal: '2026-10-09',
      jam: '08:15 - 08:30',
      keterangan: 'Penyerahan Tarik Tunai ke Alif',
      lokasi: 'ATM BCA 9089520162290',
      wilayah: 'Surakarta',
      masuk: null,
      keluar: 1000000,
      nota: 'Struk ATM',
      pj: 'Wildan Alif, Henri',
      checkbox: true,
      note: 'Ditarik tunai di ATM & diserahkan ke Alif (Status: Impas Rp 0)'
    },

    // --- 14/10/2026: Titip Tarik Tunai Alif ---
    {
      tanggal: '2026-10-14',
      jam: '09:00 - 09:30',
      keterangan: 'Titip Tarik Tunai Alif (Operasional)',
      lokasi: 'ATM BCA / Mobile Banking',
      wilayah: 'Surakarta',
      masuk: 1400000,
      keluar: null,
      nota: 'Mutasi BCA',
      pj: 'Wildan Alif, Henri',
      checkbox: true,
      note: 'Transfer BI-FAST Alif ke BCA Henri Rp 1.400.000'
    },
    {
      tanggal: '2026-10-14',
      jam: '09:45 - 10:00',
      keterangan: 'Penyerahan Tarik Tunai ke Alif',
      lokasi: 'ATM BCA 9089520162290',
      wilayah: 'Surakarta',
      masuk: null,
      keluar: 1400000,
      nota: 'Struk ATM',
      pj: 'Wildan Alif, Henri',
      checkbox: true,
      note: 'Ditarik tunai pas Rp 1.400.000 & diserahkan ke Alif (Impas Rp 0)'
    },

    // --- 20/10/2026: POS 1 Sukoharjo ---
    {
      tanggal: '2026-10-20',
      jam: '06:45 - 07:00',
      keterangan: 'BOP SMA 1 Sukoharjo (Transfer Alif)',
      lokasi: 'Rekening BCA Henri',
      wilayah: 'Sukoharjo',
      masuk: 154000,
      keluar: null,
      nota: 'Mutasi BCA',
      pj: 'Henri',
      checkbox: true,
      note: 'Masuk rek BCA (Jatah BOP Henri & titipan jatah Cindy)'
    },
    {
      tanggal: '2026-10-20',
      jam: '07:00 - 11:30',
      keterangan: 'Pendampingan & Setting Tryout TKA',
      lokasi: 'SMAN 2 Sukoharjo',
      wilayah: 'Sukoharjo',
      masuk: null,
      keluar: 25000,
      nota: '-',
      pj: 'Henri',
      checkbox: true,
      note: 'BBM motor/operasional Solo - Sukoharjo PP'
    },
    {
      tanggal: '2026-10-20',
      jam: '11:30 - 11:45',
      keterangan: 'Parkir Lapangan Sekolah',
      lokasi: 'SMAN 2 Sukoharjo',
      wilayah: 'Sukoharjo',
      masuk: null,
      keluar: 2000,
      nota: 'Tunai',
      pj: 'Henri',
      checkbox: true,
      note: 'Parkir lokasi dinas'
    },
    {
      tanggal: '2026-10-20',
      jam: '11:45 - 12:30',
      keterangan: 'Makan Siang Tim',
      lokasi: 'Resto ESB Restau (Mie Gacoan Solo-SKH)',
      wilayah: 'Sukoharjo',
      masuk: null,
      keluar: 74000,
      nota: 'QR BCA',
      pj: 'Henri, Cindy',
      checkbox: true,
      note: 'QR BCA Henri Rp 74k (Dicatat di sheet Cindy row 11)'
    },
    {
      tanggal: '2026-10-20',
      jam: '13:00 - 13:15',
      keterangan: 'Transfer Sisa Titipan Dana BOP ke Cindy',
      lokasi: 'Transfer Rekening',
      wilayah: 'Sukoharjo',
      masuk: null,
      keluar: 53000,
      nota: 'Mutasi BCA',
      pj: 'Henri, Cindy',
      checkbox: true,
      note: 'Sisa uang jatah Cindy dikembalikan (Net Pos SKH: Impas Rp 0)'
    },

    // --- 22/10/2026: POS 2 Solo ---
    {
      tanggal: '2026-10-22',
      jam: '07:30 - 08:00',
      keterangan: 'BOP Pelatihan SMAN 9 & Budi Utomo',
      lokasi: 'Rekening BCA Henri',
      wilayah: 'Surakarta',
      masuk: 200000,
      keluar: null,
      nota: 'Mutasi BCA',
      pj: 'Henri',
      checkbox: true,
      note: 'Transfer Alif BOP Budi Utomo Solo (Tercatat di Rekap All row 42)'
    },
    {
      tanggal: '2026-10-22',
      jam: '08:10 - 08:25',
      keterangan: 'Pengisian BBM Kendaraan Operasional',
      lokasi: 'SPBU Pertamina 44 57 (Kartasura)',
      wilayah: 'Surakarta',
      masuk: null,
      keluar: 100000,
      nota: 'QR BCA',
      pj: 'Henri',
      checkbox: true,
      note: 'QR BCA Henri 100.000 ke SPBU 44 57'
    },
    {
      tanggal: '2026-10-22',
      jam: '08:30 - 12:15',
      keterangan: 'Pelatihan Guru & Sosialisasi Aplikasi B+',
      lokasi: 'SMAN 9 Surakarta & SMA Budi Utomo',
      wilayah: 'Surakarta',
      masuk: null,
      keluar: 3000,
      nota: 'Tunai',
      pj: 'Henri',
      checkbox: true,
      note: 'Parkir dinas lapangan sekolah'
    },
    {
      tanggal: '2026-10-22',
      jam: '12:30 - 13:15',
      keterangan: 'Makan Siang Tim Pelatihan',
      lokasi: 'Warung Mie Ayam & Es Teh Solo',
      wilayah: 'Surakarta',
      masuk: null,
      keluar: 99000,
      nota: 'QR BCA',
      pj: 'Henri, Tim',
      checkbox: true,
      note: 'QR BCA Henri 99.000 (Pos Solo posisi nombok Rp 2.000)'
    },

    // --- 05/11 - 06/11: POS 3 Maraton Kbm-Pwj-Mgl ---
    {
      tanggal: '2026-11-05',
      jam: '16:00 - 16:30',
      keterangan: 'BOP Training Kbm-Pwj-Mgl (SeaBank Alif)',
      lokasi: 'Rekening BCA Henri',
      wilayah: 'Jateng',
      masuk: 550000,
      keluar: null,
      nota: 'Mutasi BCA',
      pj: 'Henri, Tim',
      checkbox: true,
      note: 'Dana tim maraton bertiga (Henri driver Sigra, Khansa, Nabila)'
    },
    {
      tanggal: '2026-11-06',
      jam: '07:15 - 07:35',
      keterangan: 'BBM Sigra AD 1887 IU (Rute Berangkat Pagi)',
      lokasi: 'SPBU Pertamina Kutoarjo / Purworejo',
      wilayah: 'Purworejo',
      masuk: null,
      keluar: 200000,
      nota: 'Fisik',
      pj: 'Henri',
      checkbox: true,
      note: 'Pengisian BBM pertama rute lintas kabupaten'
    },
    {
      tanggal: '2026-11-06',
      jam: '08:00 - 11:30',
      keterangan: 'Kunjungan & Evaluasi BelajarPlus',
      lokasi: 'SMAN 1 Kutowinangun & SMAN 1 Mirit',
      wilayah: 'Kebumen',
      masuk: null,
      keluar: null,
      nota: '-',
      pj: 'Henri, Khansa, Nabila',
      checkbox: true,
      note: 'Pendampingan tim teknis sekolah & kepala sekolah'
    },
    {
      tanggal: '2026-11-06',
      jam: '12:00 - 12:45',
      keterangan: 'Makan Siang Tim Maraton (3 pax @50k)',
      lokasi: 'Rumah Makan Padang / Jawa Magelang',
      wilayah: 'Magelang',
      masuk: null,
      keluar: 150000,
      nota: 'Fisik',
      pj: 'Henri, Khansa, Nabila',
      checkbox: true,
      note: 'Jatah resmi konsumsi dinas 3 orang x Rp 50.000'
    },
    {
      tanggal: '2026-11-06',
      jam: '13:30 - 16:00',
      keterangan: 'Kunjungan Persiapan ASAS & Training Guru',
      lokasi: 'SMAN 1 Ngluwar & SMAN 1 Candimulyo',
      wilayah: 'Magelang',
      masuk: null,
      keluar: null,
      nota: '-',
      pj: 'Henri, Khansa, Nabila',
      checkbox: true,
      note: 'Pendampingan guru mapel & proktor sekolah'
    },
    {
      tanggal: '2026-11-06',
      jam: '16:45 - 17:00',
      keterangan: 'BBM Sigra AD 1887 IU (Rute Pulang Solo)',
      lokasi: 'SPBU Pertamina Magelang Selatan',
      wilayah: 'Magelang',
      masuk: null,
      keluar: 200000,
      nota: 'Fisik',
      pj: 'Henri',
      checkbox: true,
      note: 'Pengisian BBM kedua total PP ~450km (Pos 3 Impas Rp 0)'
    },

    // --- 13/11/2026: Operasional Armada & Cuci Mobil ---
    {
      tanggal: '2026-11-13',
      jam: '09:00 - 12:00',
      keterangan: 'Pelatihan Admin & Guru BelajarPlus',
      lokasi: 'SMAN 1 Weleri',
      wilayah: 'Kendal',
      masuk: null,
      keluar: null,
      nota: '-',
      pj: 'Cindy, Henri',
      checkbox: true,
      note: 'Pelatihan persiapan simulasi sekolah'
    },
    {
      tanggal: '2026-11-13',
      jam: '20:30 - 20:50',
      keterangan: 'Cuci Mobil Operasional Sigra AD 1887 IU',
      lokasi: 'Blink Premium Carwash (Colomadu/Solo)',
      wilayah: 'Surakarta',
      masuk: null,
      keluar: 40000,
      nota: 'Fisik',
      pj: 'Henri Susilo',
      checkbox: true,
      note: 'Cuci bersih unit operasional dinas (Ditalangi Henri pribadi)'
    }
  ];

  const bodyFont = { name: 'Arial', size: 9.5, color: { argb: 'FF000000' } };
  const currencyFmt = '[$Rp]#,##0;([$Rp]#,##0);"-"';

  rows.forEach((item, index) => {
    const rowNum = index + 2; // Starts from row 2
    let saldoFormula;
    if (rowNum === 2) {
      saldoFormula = `F2-IF(ISBLANK(G2),0,G2)`;
    } else {
      saldoFormula = `H${rowNum - 1}+IF(ISBLANK(F${rowNum}),0,F${rowNum})-IF(ISBLANK(G${rowNum}),0,G${rowNum})`;
    }

    const row = ws.addRow([
      new Date(item.tanggal),
      item.jam,
      item.keterangan,
      item.lokasi,
      item.wilayah,
      item.masuk,
      item.keluar,
      { formula: saldoFormula },
      item.nota,
      item.pj,
      item.checkbox,
      item.note
    ]);

    row.height = 21;

    // Formatting
    row.getCell(1).numFmt = 'dd/mm/yyyy';
    row.getCell(1).alignment = { horizontal: 'center', vertical: 'middle' };
    row.getCell(2).alignment = { horizontal: 'center', vertical: 'middle' };
    row.getCell(3).alignment = { horizontal: 'left', vertical: 'middle' };
    row.getCell(4).alignment = { horizontal: 'left', vertical: 'middle' };
    row.getCell(5).alignment = { horizontal: 'center', vertical: 'middle' };

    [6, 7, 8].forEach(col => {
      row.getCell(col).numFmt = currencyFmt;
      row.getCell(col).alignment = { horizontal: 'right', vertical: 'middle' };
    });

    row.getCell(9).alignment = { horizontal: 'center', vertical: 'middle' };
    row.getCell(10).alignment = { horizontal: 'left', vertical: 'middle' };
    row.getCell(11).alignment = { horizontal: 'center', vertical: 'middle' };
    row.getCell(12).alignment = { horizontal: 'left', vertical: 'middle' };

    // Zebra striping for better readability
    const isEven = rowNum % 2 === 0;
    const rowFill = isEven
      ? { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } }
      : { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF9FAFB' } };

    row.eachCell({ includeEmpty: true }, (cell) => {
      cell.font = bodyFont;
      cell.border = thinBorder;
      if (!cell.fill || cell.fill.pattern === 'none') {
        cell.fill = rowFill;
      }
    });
  });

  // Total Summary Row
  const lastDataRow = rows.length + 1; // row 22
  const totalRowNum = lastDataRow + 1; // row 23

  const totalRow = ws.addRow([
    null,
    null,
    'TOTAL REKAPITULASI REALISASI',
    'Akumulasi Masuk, Keluar & Sisa Talangan Henri',
    null,
    { formula: `SUM(F2:F${lastDataRow})` },
    { formula: `SUM(G2:G${lastDataRow})` },
    { formula: `F${totalRowNum}-G${totalRowNum}` },
    null,
    'Henri Susilo',
    true,
    'Total Nombok Pribadi Henri: Rp -42.000 (Pengajuan Reimburse)'
  ]);

  totalRow.height = 25;
  const totalFont = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF000000' } };
  const totalFill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF2CC' } }; // Light golden yellow
  const doubleBorder = {
    top: { style: 'thin', color: { argb: 'FF000000' } },
    left: { style: 'thin', color: { argb: 'FFD3D3D3' } },
    bottom: { style: 'double', color: { argb: 'FF000000' } },
    right: { style: 'thin', color: { argb: 'FFD3D3D3' } }
  };

  totalRow.eachCell({ includeEmpty: true }, (cell) => {
    cell.font = totalFont;
    cell.fill = totalFill;
    cell.border = doubleBorder;
  });

  totalRow.getCell(3).alignment = { horizontal: 'center', vertical: 'middle' };
  totalRow.getCell(4).alignment = { horizontal: 'left', vertical: 'middle' };

  [6, 7, 8].forEach(col => {
    totalRow.getCell(col).numFmt = currencyFmt;
    totalRow.getCell(col).alignment = { horizontal: 'right', vertical: 'middle' };
  });

  await wb.xlsx.writeFile(filePath);
  console.log('SUCCESS! Updated BOP Henri with all timestamps, schools, restaurants, and cash withdrawals.');
}

updateHenriSheetDetailed().catch(err => console.error(err));
