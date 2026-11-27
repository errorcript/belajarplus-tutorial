const fs = require('fs');
const lines = fs.readFileSync('wildan_henri_cindy_bop.txt', 'utf8').split('-------------------');

console.log('Total entries:', lines.length);

// Let's filter entries by date ranges
const octEntries = lines.filter(l => l.includes('/10/26'));
console.log('October entries:', octEntries.length);

// Let's print each entry with sender and first 300 chars
octEntries.forEach((e, idx) => {
  const clean = e.trim().replace(/\r?\n/g, ' ');
  if (clean.length > 0) {
    console.log(`[OCT #${idx+1}] ${clean.substring(0, 160)}`);
  }
});
