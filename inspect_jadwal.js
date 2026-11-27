const XLSX = require('xlsx');

const wb = XLSX.readFile('jadwal_full.xlsx');
console.log('Sheets in jadwal_full.xlsx:', wb.SheetNames);

for (const name of wb.SheetNames) {
  const ws = wb.Sheets[name];
  const rows = XLSX.utils.sheet_to_json(ws, { header: 1 });
  console.log(`\n=== SHEET: ${name} (total ${rows.length} rows) ===`);
  // print first 5 rows
  for (let i = 0; i < Math.min(5, rows.length); i++) {
    console.log(`Row ${i}:`, JSON.stringify(rows[i]));
  }
}
