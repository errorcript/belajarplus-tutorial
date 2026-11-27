const fs = require('fs');
const chat = fs.readFileSync('bop_extracted/Chat WhatsApp dengan KOORDINASI TIM TRAINER & TIM PUSAT.txt', 'utf8');

const lines = chat.split('\n');
console.log('=== ALL MEDIA SENT BY ENRI ===');

for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  if (l.includes('enri:') && (l.includes('IMG-') || l.includes('file terlampir'))) {
    console.log(`[L${i}] ${l}`);
    // print 2 lines before and 4 lines after
    console.log(lines.slice(Math.max(0, i-2), Math.min(lines.length, i+5)).join('\n'));
    console.log('---');
  }
}
