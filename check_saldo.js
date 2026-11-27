const ExcelJS = require('exceljs');

async function checkSaldo() {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile('H:/My Drive/Trainer/bop/Realisasi BOP B+.xlsx');
  
  const ws = wb.getWorksheet('BOP Henri');
  console.log('--- BOP Henri Header and First 5 rows ---');
  for (let r = 1; r <= 10; r++) {
    const row = ws.getRow(r);
    console.log('Row ' + r + ' values:');
    row.eachCell({ includeEmpty: true }, (cell, col) => {
      console.log('  Col ' + col + ' (' + cell.address + '): ' + JSON.stringify(cell.value));
    });
  }

  console.log('--- BOP Alif Header and First 3 rows ---');
  const sAlif = wb.getWorksheet('BOP Alif');
  for (let r = 1; r <= 3; r++) {
    const row = sAlif.getRow(r);
    console.log('Alif Row ' + r + ' values:');
    row.eachCell({ includeEmpty: true }, (cell, col) => {
      console.log('  Col ' + col + ' (' + cell.address + '): ' + JSON.stringify(cell.value));
    });
  }
}

checkSaldo().catch(e => console.error(e));
