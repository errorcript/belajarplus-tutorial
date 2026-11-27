const ExcelJS = require('exceljs');

async function inspectPlannerDates(sheetName) {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile('jadwal_full.xlsx');
  const ws = wb.getWorksheet(sheetName);

  console.log(`\n=== DETAIL KALENDER SHEET ${sheetName} ===`);
  // Look at rows 5 to 7, 16 to 18, 27 to 29, 38 to 40, 49 to 51
  // Print headers and columns
  for (let r = 5; r <= 35; r++) {
    const row = ws.getRow(r);
    const rowVals = [];
    row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
      let val = cell.value;
      if (val && typeof val === 'object') {
        if (val.result) val = val.result;
        else if (val.richText) val = val.richText.map(t => t.text).join('');
      }
      if (val !== null && val !== undefined) {
        rowVals.push(`C${colNumber}: ${String(val).substring(0, 30).replace(/\n/g, ' ')}`);
      }
    });
    if (rowVals.length > 0) {
      console.log(`R${r}: ${rowVals.join(' | ')}`);
    }
  }
}

async function run() {
  await inspectPlannerDates('Okt');
  await inspectPlannerDates('Nov');
}

run().catch(console.error);
