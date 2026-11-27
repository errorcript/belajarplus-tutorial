const fs = require('fs');

const content = fs.readFileSync('build_bop_spreadsheet.js', 'utf8');
console.log('Total length:', content.length);
// print first 1500 chars and last 1500 chars
console.log('--- HEAD ---');
console.log(content.substring(0, 1500));
console.log('--- TAIL ---');
console.log(content.substring(content.length - 1500));
