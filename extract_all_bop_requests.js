const fs = require('fs');

const chat = fs.readFileSync('bop_extracted/Chat WhatsApp dengan KOORDINASI TIM TRAINER & TIM PUSAT.txt', 'utf8');

// Search for all lines with Pengajuan BOP or rincian bop
const regex = /(Pengajuan BOP|Ajuan BOP|Realisasi BOP|bensin|bbm|tol|makan|hotel|penginapan)/gi;

const lines = chat.split('\n');
let results = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (/pengajuan bop|ajuan bop|realisasi bop/i.test(line)) {
    // capture block of 15 lines
    const block = lines.slice(i, i + 15).join('\n');
    results.push({
      lineIndex: i,
      header: line,
      content: block
    });
  }
}

console.log('Total Pengajuan BOP blocks found:', results.length);
results.forEach(r => {
  console.log('=== ' + r.header + ' ===');
  console.log(r.content);
  console.log('--------------------------------------------------');
});

fs.writeFileSync('all_pengajuan_bop.txt', results.map(r => r.content).join('\n\n========================================\n\n'));
