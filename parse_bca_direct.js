const fs = require('fs');
const pdfParse = require('pdf-parse/lib/pdf-parse.js');

async function run() {
  const buf = fs.readFileSync('H:\\My Drive\\Trainer\\bop\\4561337327_OKT_2026 (1).pdf');
  const res = await pdfParse(buf);
  fs.writeFileSync('bca_oct_clean.txt', res.text);
  console.log('PDF text written! Length:', res.text.length);

  const lines = res.text.split('\n');
  lines.forEach((l, idx) => {
    if (l.includes('20/10') || l.includes('21/10') || l.includes('22/10') || l.includes('154.000') || l.includes('200.000') || l.includes('CINDY') || l.includes('ADNAN')) {
      console.log(`L${idx}:`, l);
    }
  });
}

run().catch(console.error);
