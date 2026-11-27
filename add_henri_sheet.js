const ExcelJS = require('exceljs');
const fs = require('fs');

async function addHenriSheet() {
  const filePath = 'H:/My Drive/Trainer/bop/Realisasi BOP B+.xlsx';
  const backupPath = 'H:/My Drive/Trainer/bop/Realisasi BOP B+_backup.xlsx';

  // 1. Backup original file
  fs.copyFileSync(filePath, backupPath);
  console.log('Backup created at:', backupPath);

  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(filePath);

  // 2. Remove existing 'BOP Henri' or 'BOP HENRI' if already present
  const existingSheet = wb.getWorksheet('BOP Henri') || wb.getWorksheet('BOP HENRI');
  if (existingSheet) {
    wb.removeWorksheet(existingSheet.id);
    console.log('Removed existing BOP Henri sheet');
  }

  // 3. Add new worksheet 'BOP Henri'
  const ws = wb.addWorksheet('BOP Henri', {
    views: [{ showGridLines: true }]
  });

  // Column definitions
  ws.columns = [
    { key: 'tanggal', width: 14 },
    { key: 'keterangan', width: 42 },
    { key: 'wilayah', width: 15 },
    { key: 'masuk', width: 16 },
    { key: 'keluar', width: 16 },
    { key: 'saldo', width: 16 },
    { key: 'nota', width: 14 },
    { key: 'pj', width: 25 },
    { key: 'checkbox', width: 12 },
    { key: 'note', width: 38 },
    { key: 'link', width: 20 }
  ];

  // Header row
  const headerValues = [
    'TANGGAL', 'KETERANGAN', 'WILAYAH', 'MASUK', 'KELUAR', 'SALDO',
    'NOTA', 'PJ', false, 'Note Sisa uang', 'Link Foto nota'
  ];
  const headerRow = ws.addRow(headerValues);
  headerRow.height = 24;

  const headerFont = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF000000' } };
  const headerFill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF2F2F2' } };
  const thinBorder = {
    top: { style: 'thin', color: { argb: 'FFD3D3D3' } },
    left: { style: 'thin', color: { argb: 'FFD3D3D3' } },
    bottom: { style: 'thin', color: { argb: 'FFD3D3D3' } },
    right: { style: 'thin', color: { argb: 'FFD3D3D3' } }
  };

  headerRow.eachCell((cell, colNumber) => {
    cell.font = headerFont;
    cell.fill = headerFill;
    cell.border = thinBorder;
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
  });

  // Rows data
  const data = [
    {
      tanggal: '2026-10-20',
      keterangan: 'BOP SMA 1 Sukoharjo (Transfer Alif)',
      wilayah: 'Sukoharjo',
      masuk: 154000,
      keluar: null,
      saldoFormula: 'D2-IF(ISBLANK(E2),0,E2)',
      nota: 'Mutasi BCA',
      pj: 'Henri',
      checkbox: true,
      note: 'Masuk rek BCA (Jatah SKH Henri & titipan Cindy)'
    },
    {
      tanggal: '2026-10-20',
      keterangan: 'Bensin Solo - Sukoharjo PP',
      wilayah: 'Sukoharjo',
      masuk: null,
      keluar: 25000,
      saldoFormula: 'F2+IF(ISBLANK(D3),0,D3)-IF(ISBLANK(E3),0,E3)',
      nota: '-',
      pj: 'Henri',
      checkbox: true,
      note: 'BBM operasional dinas'
    },
    {
      tanggal: '2026-10-20',
      keterangan: 'Parkir Lapangan',
      wilayah: 'Sukoharjo',
      masuk: null,
      keluar: 2000,
      saldoFormula: 'F3+IF(ISBLANK(D4),0,D4)-IF(ISBLANK(E4),0,E4)',
      nota: 'Tunai',
      pj: 'Henri',
      checkbox: true,
      note: 'Parkir lokasi dinas'
    },
    {
      tanggal: '2026-10-20',
      keterangan: 'Makan Siang ESB Restau (Gacoan)',
      wilayah: 'Sukoharjo',
      masuk: null,
      keluar: 74000,
      saldoFormula: 'F4+IF(ISBLANK(D5),0,D5)-IF(ISBLANK(E5),0,E5)',
      nota: 'QR BCA',
      pj: 'Henri, Cindy',
      checkbox: true,
      note: 'Dicatat Cindy di sheet Cindy row 11'
    },
    {
      tanggal: '2026-10-20',
      keterangan: 'Transfer sisa titipan BOP ke Cindy',
      wilayah: 'Sukoharjo',
      masuk: null,
      keluar: 53000,
      saldoFormula: 'F5+IF(ISBLANK(D6),0,D6)-IF(ISBLANK(E6),0,E6)',
      nota: 'Mutasi BCA',
      pj: 'Henri, Cindy',
      checkbox: true,
      note: 'Sisa dana jatah Cindy diserahkan (Saldo pos 1 impas)'
    },
    {
      tanggal: '2026-10-22',
      keterangan: 'BOP SMAN 9 & SMA Budi Utomo (Transfer Alif)',
      wilayah: 'Surakarta',
      masuk: 200000,
      keluar: null,
      saldoFormula: 'F6+IF(ISBLANK(D7),0,D7)-IF(ISBLANK(E7),0,E7)',
      nota: 'Mutasi BCA',
      pj: 'Henri',
      checkbox: true,
      note: 'Masuk rek BCA'
    },
    {
      tanggal: '2026-10-22',
      keterangan: 'BBM SPBU 44 57 Kartasura',
      wilayah: 'Surakarta',
      masuk: null,
      keluar: 100000,
      saldoFormula: 'F7+IF(ISBLANK(D8),0,D8)-IF(ISBLANK(E8),0,E8)',
      nota: 'QR BCA',
      pj: 'Henri',
      checkbox: true,
      note: 'SPBU Pertamina'
    },
    {
      tanggal: '2026-10-22',
      keterangan: 'Makan Siang Pelatihan (Mie Ayam)',
      wilayah: 'Surakarta',
      masuk: null,
      keluar: 99000,
      saldoFormula: 'F8+IF(ISBLANK(D9),0,D9)-IF(ISBLANK(E9),0,E9)',
      nota: 'QR BCA',
      pj: 'Henri, Tim',
      checkbox: true,
      note: 'Makan siang pelatihan tim'
    },
    {
      tanggal: '2026-10-22',
      keterangan: 'Parkir Lapangan',
      wilayah: 'Surakarta',
      masuk: null,
      keluar: 3000,
      saldoFormula: 'F9+IF(ISBLANK(D10),0,D10)-IF(ISBLANK(E10),0,E10)',
      nota: 'Tunai',
      pj: 'Henri',
      checkbox: true,
      note: 'Parkir sekolah (Pos 2 nombok Rp 2.000)'
    },
    {
      tanggal: '2026-11-05',
      keterangan: 'BOP Training Kbm-Pwj-Mgl (SeaBank Alif)',
      wilayah: 'Jateng',
      masuk: 550000,
      keluar: null,
      saldoFormula: 'F10+IF(ISBLANK(D11),0,D11)-IF(ISBLANK(E11),0,E11)',
      nota: 'Mutasi BCA',
      pj: 'Henri, Tim',
      checkbox: true,
      note: 'Dana tim maraton 3 orang'
    },
    {
      tanggal: '2026-11-06',
      keterangan: 'BBM Sigra Rute Maraton (~450 km)',
      wilayah: 'Jateng',
      masuk: null,
      keluar: 400000,
      saldoFormula: 'F11+IF(ISBLANK(D12),0,D12)-IF(ISBLANK(E12),0,E12)',
      nota: 'Fisik',
      pj: 'Henri',
      checkbox: true,
      note: '2x pengisian SPBU rute Kbm-Pwj-Mgl'
    },
    {
      tanggal: '2026-11-06',
      keterangan: 'Makan Siang Tim Maraton (3 org x @50k)',
      wilayah: 'Jateng',
      masuk: null,
      keluar: 150000,
      saldoFormula: 'F12+IF(ISBLANK(D13),0,D13)-IF(ISBLANK(E13),0,E13)',
      nota: 'Fisik',
      pj: 'Henri, Khansa, Nabila',
      checkbox: true,
      note: 'Jatah dinas resmi 3 orang @50.000 (Impas)'
    },
    {
      tanggal: '2026-11-13',
      keterangan: 'Cuci Mobil Sigra AD 1887 IU (Blink Carwash)',
      wilayah: 'Surakarta',
      masuk: null,
      keluar: 40000,
      saldoFormula: 'F13+IF(ISBLANK(D14),0,D14)-IF(ISBLANK(E14),0,E14)',
      nota: 'Fisik',
      pj: 'Henri Susilo',
      checkbox: true,
      note: 'Talangan cuci armada dinas (Henri nombok pribadi)'
    }
  ];

  const bodyFont = { name: 'Arial', size: 10, color: { argb: 'FF000000' } };
  const currencyFmt = '[$Rp]#,##0;([$Rp]#,##0);"-"';

  data.forEach((item, idx) => {
    const row = ws.addRow([
      new Date(item.tanggal),
      item.keterangan,
      item.wilayah,
      item.masuk,
      item.keluar,
      { formula: item.saldoFormula },
      item.nota,
      item.pj,
      item.checkbox,
      item.note,
      null
    ]);

    row.height = 20;

    row.getCell(1).numFmt = 'dd/mm/yyyy';
    row.getCell(1).alignment = { horizontal: 'center', vertical: 'middle' };
    row.getCell(2).alignment = { horizontal: 'left', vertical: 'middle' };
    row.getCell(3).alignment = { horizontal: 'left', vertical: 'middle' };

    [4, 5, 6].forEach(col => {
      row.getCell(col).numFmt = currencyFmt;
      row.getCell(col).alignment = { horizontal: 'right', vertical: 'middle' };
    });

    row.getCell(7).alignment = { horizontal: 'center', vertical: 'middle' };
    row.getCell(8).alignment = { horizontal: 'left', vertical: 'middle' };
    row.getCell(9).alignment = { horizontal: 'center', vertical: 'middle' };
    row.getCell(10).alignment = { horizontal: 'left', vertical: 'middle' };

    row.eachCell({ includeEmpty: true }, (cell) => {
      cell.font = bodyFont;
      cell.border = thinBorder;
    });
  });

  // Total Row
  const totalRowNumber = data.length + 2; // Row 15
  const totalRow = ws.addRow([
    null,
    'TOTAL REALISASI',
    null,
    { formula: 'SUM(D2:D14)' },
    { formula: 'SUM(E2:E14)' },
    { formula: 'D15-E15' },
    null,
    null,
    null,
    'Sisa BOP / Nombok Henri: Rp -42.000',
    null
  ]);

  totalRow.height = 24;
  const totalFont = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF000000' } };
  const totalFill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF2CC' } }; // Light yellow
  const doubleBottomBorder = {
    top: { style: 'thin', color: { argb: 'FF000000' } },
    left: { style: 'thin', color: { argb: 'FFD3D3D3' } },
    bottom: { style: 'double', color: { argb: 'FF000000' } },
    right: { style: 'thin', color: { argb: 'FFD3D3D3' } }
  };

  totalRow.eachCell({ includeEmpty: true }, (cell, colNumber) => {
    cell.font = totalFont;
    cell.fill = totalFill;
    cell.border = doubleBottomBorder;
  });

  totalRow.getCell(2).alignment = { horizontal: 'center', vertical: 'middle' };
  [4, 5, 6].forEach(col => {
    totalRow.getCell(col).numFmt = currencyFmt;
    totalRow.getCell(col).alignment = { horizontal: 'right', vertical: 'middle' };
  });

  // Save updated master file
  await wb.xlsx.writeFile(filePath);
  console.log('Successfully added BOP Henri to Realisasi BOP B+.xlsx');
}

addHenriSheet().catch(err => console.error('Error adding sheet:', err));
