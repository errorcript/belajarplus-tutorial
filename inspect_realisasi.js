const ExcelJS = require('exceljs');

async function inspectRealisasi() {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile('H:\\My Drive\\Trainer\\bop\\Realisasi BOP B+.xlsx');
  
  console.log('Worksheets in Realisasi BOP B+.xlsx:');
  wb.worksheets.forEach((ws, idx) => {
    console.log(`[Sheet ${idx+1}] ${ws.name} (Rows: ${ws.rowCount}, Cols: ${ws.columnCount})`);
  });

  for (const ws of wb.worksheets) {
    console.log(`\n================ SHEET: ${ws.name} ================`);
    // Print first 5 rows
    for (let r = 1; r <= Math.min(10, ws.rowCount); r++) {
      const row = ws.getRow(r);
      const vals = [];
      row.eachCell({ includeEmpty: true }, (c, col) => {
        let v = c.value;
        if (v && typeof v === 'object') {
          if (v.result) v = v.result;
          else if (v.richText) v = v.richText.map(t => t.text).join('');
        }
        if (v !== null && v !== undefined && String(v).trim().length > 0) {
          vals.push(`C${col}:${String(v).substring(0, 30)}`);
        }
      });
      if (vals.length > 0) {
        console.log(`R${r}: ${vals.join(' | ')}`);
      }
    }
  }
}

inspectRealisasi().catch(console.error);
