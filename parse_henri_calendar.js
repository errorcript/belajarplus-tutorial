const ExcelJS = require('exceljs');

async function extractHenriSchedule() {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile('jadwal_full.xlsx');
  
  for (const sheetName of ['Okt', 'Nov']) {
    const ws = wb.getWorksheet(sheetName);
    console.log(`\n================== SCHEDULE ${sheetName} ==================`);
    
    // In this planner template, let's see how weeks/dates are laid out
    // Usually row 5, 16, 27, 38, etc. have dates, or columns have dates
    for (let r = 1; r <= ws.rowCount; r++) {
      const row = ws.getRow(r);
      const values = row.values;
      const str = JSON.stringify(values);
      if (/henri/i.test(str)) {
        console.log(`[Row ${r}]`, str);
      }
    }
  }
}

extractHenriSchedule().catch(console.error);
