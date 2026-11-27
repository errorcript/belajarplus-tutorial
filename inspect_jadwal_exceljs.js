const ExcelJS = require('exceljs');

async function main() {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile('jadwal_full.xlsx');
  console.log('Worksheets:', wb.worksheets.map(w => w.name));
  
  for (const ws of wb.worksheets) {
    console.log(`\n=== SHEET: ${ws.name} (rows: ${ws.rowCount}) ===`);
    let count = 0;
    ws.eachRow((row, rowNumber) => {
      const values = row.values;
      const rowStr = JSON.stringify(values);
      // check if mentions henri or relevant dates
      if (rowNumber <= 5 || /henri/i.test(rowStr)) {
        console.log(`Row ${rowNumber}:`, rowStr);
        count++;
      }
    });
    console.log(`Found ${count} rows shown.`);
  }
}

main().catch(console.error);
