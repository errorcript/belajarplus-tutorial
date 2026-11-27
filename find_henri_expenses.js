const fs = require('fs');

const chat = fs.readFileSync('bop_extracted/Chat WhatsApp dengan KOORDINASI TIM TRAINER & TIM PUSAT.txt', 'utf8');
const lines = chat.split('\n');

console.log('Total chat lines:', lines.length);

console.log('\n=== PESAN DARI ENRI TENTANG BIAYA / NOTA / CUCI / SPBU ===');
for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  if (l.includes('enri:')) {
    // print message and following 4 lines
    const snippet = lines.slice(i, Math.min(lines.length, i + 6)).join('\n');
    if (/cuci|bop|bensin|tol|parkir|nota|struk|lampir|mobil|makan|rp|rb|ribu|sigra/i.test(snippet)) {
      console.log(`\n[Line ${i}] ${snippet}`);
    }
  }
}
