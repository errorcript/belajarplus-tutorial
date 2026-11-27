const ExcelJS = require('exceljs');
const fs = require('fs');

async function createLemburNov() {
  const templatePath = 'H:/My Drive/Trainer/Lembur/Form Bukti Lembur Henri.xlsx';
  const targetPath = 'H:/My Drive/Trainer/Lembur/Bukti Lembur Henri 2-7 november.xlsx';

  // Read existing template
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(templatePath);

  // We can clone the worksheet or use it
  const ws = wb.worksheets[0];

  // Update Header title
  ws.getCell('A1').value = 'Form Bukti Lembur Karyawan';
  ws.getCell('A2').value = 'Bulan : 2 - 7 November 2026';

  // Clear data rows from row 5 to 32
  for (let r = 5; r <= 32; r++) {
    for (let c = 1; c <= 8; c++) {
      ws.getRow(r).getCell(c).value = null;
    }
  }

  // Data 2 - 7 November 2026
  const data = [
    {
      nama: 'Henri Susilo',
      divisi: 'Trainer',
      hari: 'Senin',
      tanggal: new Date('2026-11-02T00:00:00.000Z'),
      keterangan: '[DINAS LUAR KOTA] Pelatihan guru SMAN 1 Mertoyudan Magelang, kunjungan SMAN 1 Mirit Kebumen & perjalanan dinas kepulangan Magelang-Solo',
      mulai: new Date('1899-12-30T16:00:00.000Z'),
      selesai: new Date('1899-12-30T19:30:00.000Z'),
      total: 3.5
    },
    {
      nama: 'Henri Susilo',
      divisi: 'Trainer',
      hari: 'Selasa',
      tanggal: new Date('2026-11-03T00:00:00.000Z'),
      keterangan: 'Follow up MoU & pembayaran SMAN 2 Klaten serta evaluasi kesiapan ASAS sekolah bersama manajemen',
      mulai: new Date('1899-12-30T16:00:00.000Z'),
      selesai: new Date('1899-12-30T18:00:00.000Z'),
      total: 2.0
    },
    {
      nama: 'Henri Susilo',
      divisi: 'Trainer',
      hari: 'Rabu',
      tanggal: new Date('2026-11-04T00:00:00.000Z'),
      keterangan: 'Pelatihan Guru/Admin SMAN 6 Surakarta & pendampingan teknis impor rombel/siswa kendala login pasca pelatihan',
      mulai: new Date('1899-12-30T16:00:00.000Z'),
      selesai: new Date('1899-12-30T18:00:00.000Z'),
      total: 2.0
    },
    {
      nama: 'Henri Susilo',
      divisi: 'Trainer',
      hari: 'Kamis',
      tanggal: new Date('2026-11-05T00:00:00.000Z'),
      keterangan: 'Pelatihan guru SMAN 3 Surakarta & persiapan teknis mapping rute dinas maraton 4 kabupaten armada Sigra AD 1887 IU',
      mulai: new Date('1899-12-30T16:00:00.000Z'),
      selesai: new Date('1899-12-30T19:00:00.000Z'),
      total: 3.0
    },
    {
      nama: 'Henri Susilo',
      divisi: 'Trainer',
      hari: 'Jumat',
      tanggal: new Date('2026-11-06T00:00:00.000Z'),
      keterangan: '[DINAS LUAR KOTA] Driver Sigra rute maraton ~450 km (Solo-Pwj-Kbm-Mgl-Solo), pendampingan SMAN 1 Kutowinangun, Mirit, Ngluwar, Candimulyo & perjalanan pulang malam',
      mulai: new Date('1899-12-30T16:00:00.000Z'),
      selesai: new Date('1899-12-30T20:30:00.000Z'),
      total: 4.5
    },
    {
      nama: 'Henri Susilo',
      divisi: 'Trainer',
      hari: 'Sabtu',
      tanggal: new Date('2026-11-07T00:00:00.000Z'),
      keterangan: 'Meeting evaluasi mingguan tim trainer pasca perdin maraton & penyelesaian rekap kendala teknis ASAS B+',
      mulai: new Date('1899-12-30T13:00:00.000Z'),
      selesai: new Date('1899-12-30T15:30:00.000Z'),
      total: 2.5
    }
  ];

  data.forEach((item, idx) => {
    const rowNum = 5 + idx;
    const row = ws.getRow(rowNum);

    row.getCell(1).value = item.nama;
    row.getCell(2).value = item.divisi;
    row.getCell(3).value = item.hari;
    row.getCell(4).value = item.tanggal;
    row.getCell(4).numFmt = 'd mmmm yyyy';
    row.getCell(5).value = item.keterangan;
    row.getCell(6).value = item.mulai;
    row.getCell(6).numFmt = 'hh:mm';
    row.getCell(7).value = item.selesai;
    row.getCell(7).numFmt = 'hh:mm';
    row.getCell(8).value = {
      formula: `(G${rowNum}-F${rowNum})*24`,
      result: item.total
    };
    row.getCell(8).numFmt = '#,##0.00';
  });

  // Rows 11 to 32 remain empty but with standard formula if needed, or null
  for (let r = 11; r <= 32; r++) {
    const row = ws.getRow(r);
    row.getCell(1).value = 'Henri Susilo';
    row.getCell(2).value = 'Trainer';
    row.getCell(8).value = {
      formula: `IF(AND(F${r}="",G${r}=""),"",(G${r}-F${r})*24)`
    };
    row.getCell(8).numFmt = '#,##0.00';
  }

  // Row 33 (Total)
  const totalPoin = data.reduce((acc, d) => acc + d.total, 0);
  const totalCell = ws.getRow(33).getCell(8);
  totalCell.value = {
    formula: 'SUM(H5:H32)',
    result: totalPoin
  };
  totalCell.numFmt = '#,##0.00';

  // Footer update
  ws.getCell('F35').value = 'Sukoharjo, 07 November 2026';
  ws.getCell('F39').value = 'Henri Susilo';
  ws.getCell('F40').value = 'Trainer';

  // Force full recalculation on load
  wb.calcPr = { fullCalcOnLoad: true };

  // Save as new separate file requested by user: Bukti Lembur Henri 2-7 november.xlsx
  await wb.xlsx.writeFile(targetPath);
  console.log('Saved to:', targetPath);

  // Also add sheet to Form Bukti Lembur Henri.xlsx
  try {
    const wbMaster = new ExcelJS.Workbook();
    await wbMaster.xlsx.readFile(templatePath);
    let wsNov = wbMaster.getWorksheet('2-7 Nov 2026');
    if (wsNov) {
      wbMaster.removeWorksheet(wsNov.id);
    }
    // clone or write
    const newWs = wbMaster.addWorksheet('2-7 Nov 2026');
    // Copy content from ws to newWs
    ws.eachRow({ includeEmpty: true }, (row, rowNumber) => {
      const newRow = newWs.getRow(rowNumber);
      newRow.height = row.height;
      row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
        const newCell = newRow.getCell(colNumber);
        newCell.value = cell.value;
        newCell.style = cell.style;
      });
    });
    // Copy merges
    for (const mergeRange in ws._merges) {
      newWs.mergeCells(mergeRange);
    }
    // Copy columns width
    ws.columns.forEach((col, idx) => {
      if (newWs.columns[idx]) {
        newWs.columns[idx].width = col.width;
      }
    });
    await wbMaster.xlsx.writeFile(templatePath);
    console.log('Also updated tab 2-7 Nov 2026 in Form Bukti Lembur Henri.xlsx');
  } catch(e) {
    console.warn('Could not update template workbook:', e.message);
  }
}

createLemburNov().catch(err => console.error(err));
