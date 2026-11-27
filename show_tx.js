const fs = require('fs');
const lines = fs.readFileSync('bca_oct_clean.txt', 'utf8').split('\n');

console.log('=== LINES FROM OCT 18 TO 24 ===');
for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  if (/18\/10|19\/10|20\/10|21\/10|22\/10|23\/10|24\/10/.test(l)) {
    // print context
    console.log(`\n[Line ${i}]`);
    console.log(lines.slice(Math.max(0, i - 1), Math.min(lines.length, i + 5)).join('\n'));
  }
}
