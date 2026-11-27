const fs = require('fs');
const path = require('path');

const files = [
  { name: 'trainer_grup', file: 'chat_extracted/trainer_grup.txt' },
  { name: 'tim_pusat', file: 'chat_extracted/tim_pusat.txt' }
];

for (const item of files) {
  const content = fs.readFileSync(path.join(__dirname, item.file), 'utf8');
  const lines = content.split('\n');
  
  console.log(`\n========================================`);
  console.log(`CHAT TERKINI (16 - 24 NOV 2026): ${item.name}`);
  console.log(`========================================`);

  let currentBlock = [];
  let inRecent = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Deteksi tanggal
    const match = line.match(/^(\d{1,2}\/\d{1,2}\/(\d{2,4}))/);
    if (match) {
      const dt = match[1];
      // Cek apakah tanggal 16/11/26 s/d 24/11/26 atau sekitarnya
      if (dt.includes('16/11') || dt.includes('17/11') || dt.includes('18/11') || 
          dt.includes('19/11') || dt.includes('20/11') || dt.includes('21/11') || 
          dt.includes('22/11') || dt.includes('23/11') || dt.includes('24/11')) {
        inRecent = true;
      } else {
        inRecent = false;
      }
    }

    if (inRecent) {
      currentBlock.push(line);
    }
  }

  console.log(`Total baris tanggal 16-24 Nov: ${currentBlock.length}`);
  
  // Tulis ke file scratch agar bisa kita telusuri secara komprehensif
  const outPath = path.join(__dirname, `chat_recent_${item.name}.txt`);
  fs.writeFileSync(outPath, currentBlock.join('\n'), 'utf8');
  console.log(`Disimpan ke: ${outPath}`);
}
