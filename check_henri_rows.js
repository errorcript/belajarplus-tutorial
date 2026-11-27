const fs = require('fs');

const content = fs.readFileSync('build_bop_spreadsheet.js', 'utf8');
const start = content.indexOf('const henriRows = [');
const end = content.indexOf('];', start);
console.log(content.substring(start, end + 2));
