const fs = require('fs');
const path = require('path');

const files = [
  { name: 'trainer_grup', file: 'chat_extracted/trainer_grup.txt' },
  { name: 'tim_pusat', file: 'chat_extracted/tim_pusat.txt' }
];

const keywords = [
  'terkunci', 'standar', 'mode', 'cbt', 'asas', 'simulasi', 'ujian',
  'token', 'kiosk', 'browser', 'keluar', 'lempar', 'logout', 'reset',
  'layar', 'blank', 'stuck', 'error', 'floating', 'split', 'overlay'
];

for (const item of files) {
  console.log(`\n========================================`);
  console.log(`ANALISIS: ${item.name}`);
  console.log(`========================================`);
  
  const content = fs.readFileSync(path.join(__dirname, item.file), 'utf8');
  const lines = content.split('\n');
  
  console.log(`Total baris: ${lines.length}`);
  
  // Find messages mentioning mode terkunci, mode standar, simulasi, ujian, kendala
  const interestingMessages = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lower = line.toLowerCase();
    
    const matchedKw = keywords.filter(kw => lower.includes(kw));
    // Prioritaskan yang ada 'terkunci' atau 'standar' atau 'simulasi' atau ada media attachment
    if (matchedKw.length >= 2 || lower.includes('terkunci') || lower.includes('mode standar') || lower.includes('kendala') || lower.includes('troubleshoot')) {
      // Ambil konteks 2 baris sebelum dan 3 baris sesudah
      const start = Math.max(0, i - 2);
      const end = Math.min(lines.length - 1, i + 3);
      const context = lines.slice(start, end + 1).join('\n');
      interestingMessages.push({
        lineNum: i + 1,
        dateMatch: line.match(/^(\d{1,2}\/\d{1,2}\/\d{2,4})/)?.[1] || '',
        text: line.trim(),
        context: context,
        hasMedia: context.includes('<terlampir:') || context.includes('(file terlampir)') || context.includes('.jpg') || context.includes('.mp4')
      });
      i += 2; // skip a bit to avoid too many duplicate contexts
    }
  }

  console.log(`Ditemukan ${interestingMessages.length} momen percakapan teknis relevan.`);
  
  // Tampilkan yang memiliki media (gambar/video) atau kata kunci kuat
  const mediaMsgs = interestingMessages.filter(m => m.hasMedia || m.text.toLowerCase().includes('terkunci') || m.text.toLowerCase().includes('standar'));
  console.log(`Dengan media / bahasan mode spesifik: ${mediaMsgs.length}`);
  
  // Print 25 sampel paling menarik terbaru (dari belakang/bawah)
  const recent = mediaMsgs.slice(-30);
  for (const m of recent) {
    console.log(`\n--- [Baris ${m.lineNum}] [${m.dateMatch}] Media: ${m.hasMedia} ---`);
    console.log(m.context);
  }
}
