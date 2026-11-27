const fs = require('fs');

const content = fs.readFileSync('build_bop_spreadsheet.js', 'utf8');
const lines = content.split('\n');
console.log('Lines 30 to 120:');
console.log(lines.slice(30, 120).join('\n'));
