const fs = require('fs');
const chat = fs.readFileSync('bop_extracted/Chat WhatsApp dengan KOORDINASI TIM TRAINER & TIM PUSAT.txt', 'utf8');

const lines = chat.split('\n');

const dates = ['02/11/26', '05/11/26', '06/11/26', '10/11/26', '11/11/26', '13/11/26', '18/11/26', '19/11/26', '20/11/26'];

let extracted = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (line.includes('enri:') && (line.includes('BOP') || line.includes('bop') || line.includes('IMG-'))) {
    extracted.push({
      lineNum: i,
      snippet: lines.slice(Math.max(0, i - 1), Math.min(lines.length, i + 12)).join('\n')
    });
  }
}

console.log('Total snippets found for Henri BOP:', extracted.length);
extracted.forEach((e, idx) => {
  console.log('--- SNIPPET ' + (idx + 1) + ' ---');
  console.log(e.snippet);
});
