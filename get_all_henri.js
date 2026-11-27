const ExcelJS = require('exceljs');

async function getAllHenriEvents() {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile('jadwal_full.xlsx');

  const events = [];

  for (const sheetName of ['Okt', 'Nov', 'Des']) {
    const ws = wb.getWorksheet(sheetName);
    if (!ws) continue;

    // The planner has blocks:
    // Week 1: Date headers at row 5 (cols 11..24)
    // Week 2: Date headers at row 14 or 15
    // Week 3: Date headers at row 23 or 24 or 31
    // Let's scan all rows that have Date objects in them to find date-header rows
    const dateRowCols = [];
    for (let r = 1; r <= ws.rowCount; r++) {
      const row = ws.getRow(r);
      row.eachCell({ includeEmpty: false }, (cell, c) => {
        let val = cell.value;
        if (val && typeof val === 'object' && val.result) val = val.result;
        if (val instanceof Date || (typeof val === 'string' && val.match(/^\d{4}-\d{2}-\d{2}/))) {
          const d = new Date(val);
          if (!isNaN(d.getTime()) && c >= 10) {
            dateRowCols.push({ row: r, col: c, date: d });
          }
        }
      });
    }

    // Now look for any cell mentioning "henri"
    for (let r = 1; r <= ws.rowCount; r++) {
      const row = ws.getRow(r);
      row.eachCell({ includeEmpty: false }, (cell, c) => {
        let text = '';
        if (cell.value) {
          if (typeof cell.value === 'string') text = cell.value;
          else if (cell.value.richText) text = cell.value.richText.map(t => t.text).join('');
          else if (cell.value.result) text = String(cell.value.result);
        }
        if (/henri/i.test(text)) {
          // Find the corresponding date for column c
          // Usually col c matches date header col c or col c-1 (if merged)
          const matchedDateHeader = dateRowCols
            .filter(dh => dh.row < r && (dh.col === c || dh.col === c - 1 || dh.col === c + 1))
            .sort((a, b) => b.row - a.row)[0];

          events.push({
            sheet: sheetName,
            row: r,
            col: c,
            date: matchedDateHeader ? matchedDateHeader.date.toISOString().split('T')[0] : 'UNKNOWN_DATE',
            task: text.trim().replace(/\r?\n+/g, ' | ')
          });
        }
      });
    }
  }

  // Sort by date
  events.sort((a, b) => a.date.localeCompare(b.date));
  console.log(`TOTAL HENRI EVENTS FOUND: ${events.length}`);
  events.forEach(e => console.log(`${e.date} [${e.sheet} R${e.row}C${e.col}]: ${e.task}`));
}

getAllHenriEvents().catch(console.error);
