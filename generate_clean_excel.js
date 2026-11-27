const ExcelJS = require('exceljs');
const fs = require('fs');

async function createCleanWorkbook(filePath) {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'Henri Susilo';
  wb.lastModifiedBy = 'Henri Susilo';
  wb.created = new Date();
  wb.modified = new Date();

  const ws = wb.addWorksheet('Periode 2 - 24 Nov 2026', {
    pageSetup: { paperSize: 9, orientation: 'landscape' },
    views: [{ showGridLines: true }]
  });

  // Set Columns width
  ws.columns = [
    { key: 'nama', width: 16 },
    { key: 'divisi', width: 14 },
    { key: 'hari', width: 12 },
    { key: 'tanggal', width: 16 },
    { key: 'keterangan', width: 68 },
    { key: 'mulai', width: 12 },
    { key: 'selesai', width: 12 },
    { key: 'total', width: 12 }
  ];

  // Title
  ws.mergeCells('A1:H1');
  const titleCell = ws.getCell('A1');
  titleCell.value = 'Form Bukti Lembur Karyawan';
  titleCell.font = { name: 'Arial', size: 14, bold: true };
  titleCell.alignment = { vertical: 'middle', horizontal: 'center' };
  ws.getRow(1).height = 28;

  // Month
  ws.mergeCells('A2:H2');
  const monthCell = ws.getCell('A2');
  monthCell.value = 'Bulan : 2 - 24 November 2026';
  monthCell.font = { name: 'Arial', size: 11, bold: true };
  monthCell.alignment = { vertical: 'middle', horizontal: 'left' };
  ws.getRow(2).height = 20;

  // Header Row 3 (Sub-header Waktu)
  ws.mergeCells('F3:G3');
  const waktuCell = ws.getCell('F3');
  waktuCell.value = 'Waktu';
  waktuCell.font = { name: 'Arial', size: 10, bold: true };
  waktuCell.alignment = { vertical: 'middle', horizontal: 'center' };
  waktuCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD9E1F2' } };

  // Header Row 4
  const headers = ['Nama', 'Divisi', 'Hari', 'Tanggal', 'Keterangan', 'Mulai', 'Selesai', 'Total'];
  const r4 = ws.getRow(4);
  r4.height = 24;
  headers.forEach((h, idx) => {
    const colNum = idx + 1;
    const cell = r4.getCell(colNum);
    cell.value = h;
    cell.font = { name: 'Arial', size: 10, bold: true };
    cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD9E1F2' } };
    cell.border = {
      top: { style: 'thin' },
      left: { style: 'thin' },
      bottom: { style: 'thin' },
      right: { style: 'thin' }
    };
  });
  ws.getCell('F3').border = { top: { style: 'thin' }, left: { style: 'thin' }, right: { style: 'thin' } };
  ws.getCell('G3').border = { top: { style: 'thin' }, left: { style: 'thin' }, right: { style: 'thin' } };

  const dataFull = [
    { hari: 'Senin', tgl: '02/11/2026', ket: '[DINAS LUAR KOTA] Pelatihan guru SMAN 1 Mertoyudan Magelang, kunjungan SMAN 1 Mirit Kebumen & perjalanan dinas kepulangan Magelang-Solo', mulai: '16:00', selesai: '21:45', total: 5.75 },
    { hari: 'Selasa', tgl: '03/11/2026', ket: '[DINAS LUAR KOTA] Perjalanan dinas ke Semarang bersama Mas Alif, koordinasi & pertemuan dengan Kabid Jepara di Hotel Citradream Semarang (Jl. Imam Bonjol) serta kepulangan dinas malam ke Solo', mulai: '16:00', selesai: '22:45', total: 6.75 },
    { hari: 'Rabu', tgl: '04/11/2026', ket: 'Pelatihan Guru/Admin SMAN 6 Surakarta & lembur kantor pendampingan teknis impor rombel/siswa kendala login', mulai: '16:00', selesai: '19:00', total: 3.00 },
    { hari: 'Kamis', tgl: '05/11/2026', ket: 'Pelatihan guru SMAN 3 Surakarta & persiapan teknis mapping rute dinas maraton 4 kabupaten armada Sigra AD 1887 IU', mulai: '16:00', selesai: '18:30', total: 2.50 },
    { hari: 'Jumat', tgl: '06/11/2026', ket: '[DINAS LUAR KOTA] Driver Sigra rute maraton ~450 km (Solo-Pwj-Kbm-Mgl-Solo), pendampingan SMAN 1 Kutowinangun, Mirit, Ngluwar, Candimulyo & kepulangan dinas malam', mulai: '16:00', selesai: '20:30', total: 4.50 },
    { hari: 'Sabtu', tgl: '07/11/2026', ket: 'Meeting evaluasi mingguan tim trainer pasca perdin maraton & penyelesaian rekap kendala teknis ASAS B+', mulai: '13:00', selesai: '15:30', total: 2.50 },
    { hari: 'Senin', tgl: '09/11/2026', ket: '[DINAS LUAR KOTA] Pendampingan implementasi CBT SMAN 1 Rawalo & SMAN 1 Jatilawang Banyumas serta perjalanan dinas malam ke Wonosobo', mulai: '16:00', selesai: '20:45', total: 4.75 },
    { hari: 'Selasa', tgl: '10/11/2026', ket: '[DINAS LUAR KOTA] Pendampingan teknis persiapan ASAS SMAN 2 Wonosobo, trouble-clearing server & perjalanan dinas Batang', mulai: '16:00', selesai: '21:30', total: 5.50 },
    { hari: 'Rabu', tgl: '11/11/2026', ket: '[DINAS LUAR KOTA] Training admin CBT SMAN 1 Bawang & monitoring kesiapan server SMAN 1 Bojong Pekalongan-Batang', mulai: '16:00', selesai: '20:00', total: 4.00 },
    { hari: 'Kamis', tgl: '12/11/2026', ket: '[DINAS LUAR KOTA] Koordinasi teknis simulasi ASAS SMA wilayah Kendal-Batang & standarisasi format soal ujian digital', mulai: '16:00', selesai: '19:00', total: 3.00 },
    { hari: 'Jumat', tgl: '13/11/2026', ket: '[DINAS LUAR KOTA] Pendampingan SMAN 1 Weleri, perawatan & cuci mobil operasional Sigra di Blink Carwash Sukoharjo setelah perdin Pantura', mulai: '16:00', selesai: '20:50', total: 4.83 },
    { hari: 'Senin', tgl: '16/11/2026', ket: '[DINAS LUAR KOTA] Perjalanan dinas Magelang-Salatiga, penyusunan FAQ & panduan troubleshooting kendala login ASAS se-Jateng tiba kantor malam', mulai: '16:00', selesai: '20:50', total: 4.83 },
    { hari: 'Selasa', tgl: '17/11/2026', ket: '[DINAS LUAR KOTA] Distribusi panduan teknis ASAS ke proktor 44 sekolah & monitoring server BelajarPlus di wilayah Magelang/Muntilan', mulai: '16:00', selesai: '18:30', total: 2.50 },
    { hari: 'Rabu', tgl: '18/11/2026', ket: '[DINAS LUAR KOTA] Control room simulasi ASAS hari ke-1, sinkronisasi token ujian & pendampingan proktor wilayah Purworejo-Kebumen', mulai: '16:00', selesai: '21:30', total: 5.50 },
    { hari: 'Kamis', tgl: '19/11/2026', ket: '[DINAS LUAR KOTA] Pendampingan live Zoom simulasi ASAS Jateng & perjalanan dinas kembali ke Solo tiba malam', mulai: '16:00', selesai: '21:00', total: 5.00 },
    { hari: 'Jumat', tgl: '20/11/2026', ket: 'Troubleshooting integrasi akun siswa dini hari, monitoring simulasi sesi sore & koordinasi proktor SMAN 1 Tuntang', mulai: '16:00', selesai: '18:00', total: 2.00 },
    { hari: 'Senin', tgl: '23/11/2026', ket: 'Handle live Zoom pendampingan ASAS serentak mulai pkl 07.00 WIB, pendampingan on-site SMAN 2 Sukoharjo & monitoring server ujian', mulai: '16:00', selesai: '18:30', total: 2.50 },
    { hari: 'Selasa', tgl: '24/11/2026', ket: 'Monitoring ujian ASAS hari ke-2, rekapitulasi data rombel/siswa, penyelesaian rekap BOP & form lemburan karyawan', mulai: '16:00', selesai: '18:00', total: 2.00 }
  ];

  let startRow = 5;
  dataFull.forEach((d, i) => {
    const rNum = startRow + i;
    const row = ws.getRow(rNum);
    row.height = 24;

    row.getCell(1).value = 'Henri Susilo';
    row.getCell(2).value = 'Trainer';
    row.getCell(3).value = d.hari;
    row.getCell(4).value = d.tgl;
    row.getCell(5).value = d.ket;
    row.getCell(6).value = d.mulai;
    row.getCell(7).value = d.selesai;
    row.getCell(8).value = d.total;

    row.getCell(1).alignment = { vertical: 'middle', horizontal: 'center' };
    row.getCell(2).alignment = { vertical: 'middle', horizontal: 'center' };
    row.getCell(3).alignment = { vertical: 'middle', horizontal: 'center' };
    row.getCell(4).alignment = { vertical: 'middle', horizontal: 'center' };
    row.getCell(5).alignment = { vertical: 'middle', horizontal: 'left', wrapText: true };
    row.getCell(6).alignment = { vertical: 'middle', horizontal: 'center' };
    row.getCell(7).alignment = { vertical: 'middle', horizontal: 'center' };
    row.getCell(8).alignment = { vertical: 'middle', horizontal: 'right' };
    row.getCell(8).numFmt = '#,##0.00';

    for (let c = 1; c <= 8; c++) {
      row.getCell(c).font = { name: 'Arial', size: 9 };
      row.getCell(c).border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' }
      };
    }
  });

  // Total Row
  const totalRowNum = startRow + dataFull.length;
  ws.mergeCells('A' + totalRowNum + ':G' + totalRowNum);
  const totalLabel = ws.getCell('A' + totalRowNum);
  totalLabel.value = 'TOTAL Poin';
  totalLabel.font = { name: 'Arial', size: 10, bold: true };
  totalLabel.alignment = { vertical: 'middle', horizontal: 'center' };

  const totalVal = ws.getCell('H' + totalRowNum);
  totalVal.value = {
    formula: 'SUM(H5:H' + (totalRowNum - 1) + ')',
    result: 71.41
  };
  totalVal.font = { name: 'Arial', size: 10, bold: true };
  totalVal.alignment = { vertical: 'middle', horizontal: 'right' };
  totalVal.numFmt = '#,##0.00';

  for (let c = 1; c <= 8; c++) {
    const cell = ws.getRow(totalRowNum).getCell(c);
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF2F2F2' } };
    cell.border = {
      top: { style: 'thin' },
      left: { style: 'thin' },
      bottom: { style: 'double' },
      right: { style: 'thin' }
    };
  }

  // Footer / Tanda Tangan
  const fRow = totalRowNum + 2;
  ws.getCell('F' + fRow).value = 'Sukoharjo, 24 November 2026';
  ws.getCell('F' + fRow).font = { name: 'Arial', size: 10 };

  ws.getCell('F' + (fRow + 1)).value = 'Karyawan,';
  ws.getCell('F' + (fRow + 1)).font = { name: 'Arial', size: 10 };

  ws.getCell('F' + (fRow + 4)).value = 'Henri Susilo';
  ws.getCell('F' + (fRow + 4)).font = { name: 'Arial', size: 10, bold: true, underline: true };

  ws.getCell('F' + (fRow + 5)).value = 'Trainer';
  ws.getCell('F' + (fRow + 5)).font = { name: 'Arial', size: 10 };

  await wb.xlsx.writeFile(filePath);
  console.log('Successfully created clean standalone XLSX:', filePath);
}

async function main() {
  const p1 = 'H:/My Drive/Trainer/Lembur/REKAP_LEMBUR_HENRI_2-24_NOVEMBER_2026.xlsx';
  const p2 = 'H:/My Drive/Trainer/Lembur/Henri_Form_Bukti_Lembur_November_2026_CLEAN.xlsx';
  await createCleanWorkbook(p1);
  await createCleanWorkbook(p2);
}

main().catch(console.error);
