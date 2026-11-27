const fs = require('fs');
const pdf = require('pdf-parse');

async function extract() {
  const dataBuffer = fs.readFileSync('H:\\My Drive\\Trainer\\bop\\4561337327_OKT_2026 (1).pdf');
  const data = await pdf(dataBuffer);
  fs.writeFileSync('bca_oct_full.txt', data.text);
  console.log('Total text length:', data.text.length);

  const lines = data.text.split('\n');
  console.log('\n=== MUTASI TANGGAL 20 - 22 OKTOBER 2026 ===');
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('20/10') || lines[i].includes('21/10') || lines[i].includes('22/10') || lines[i].toLowerCase().includes('cindy') || lines[i].toLowerCase().includes('khansa')) {
      console.log(`[L${i}]`, lines.slice(Math.max(0, i-1), Math.min(lines.length, i+3)).join(' | '));
    }
  }
}

extract().catch(console.error);
