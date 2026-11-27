const fs = require('fs');
const path = require('path');

const files = ['chat_recent_trainer_grup.txt', 'chat_recent_tim_pusat.txt'];

for (const fname of files) {
  console.log(`\n======================================================`);
  console.log(`DETAIL KENDALA, GAMBAR & VIDEO: ${fname}`);
  console.log(`======================================================`);
  
  const content = fs.readFileSync(path.join(__dirname, fname), 'utf8');
  const lines = content.split('\n');

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Jika baris berisi lampiran media atau kata kunci kendala
    if (line.includes('.jpg') || line.includes('.mp4') || line.includes('kendala') || 
        line.includes('error') || line.includes('terkunci') || line.includes('standar') || 
        line.includes('password') || line.includes('keluar') || line.includes('reset') ||
        line.includes('simulasi') || line.includes('ujian') || line.includes('masalah')) {
      
      // Ambil 1 baris sebelum dan 2 baris sesudah
      const start = Math.max(0, i - 1);
      const end = Math.min(lines.length - 1, i + 3);
      const snippet = lines.slice(start, end + 1).map(l => l.trim()).join(' | ');
      console.log(`[L${i+1}] ${snippet}`);
      i += 1;
    }
  }
}
