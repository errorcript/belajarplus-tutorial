const ExcelJS = require('exceljs');

async function checkHenriExcel() {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile('H:/My Drive/Trainer/bop/REKAP_BOP_HENRI_SUSILO.xlsx');
  console.log('Sheets in REKAP_BOP_HENRI_SUSILO:', wb.worksheets.map(w => w.name));
  wb.worksheets.forEach(ws => {
    console.log('=== Sheet:', ws.name, '===');
    ws.eachRow((row, rowNumber) => {
      console.log('Row ' + rowNumber + ':', JSON.stringify(row.values));
    });
  });
}

checkHenriExcel().catch(err => console.error(err));
