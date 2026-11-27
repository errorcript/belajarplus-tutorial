const fs = require('fs');
const { PDFParse } = require('pdf-parse');

async function readContract() {
  const buf = fs.readFileSync('H:/My Drive/Trainer/Lembur/006 PKWT MEDTRA Henri Susilo-1.pdf');
  const uint8 = new Uint8Array(buf);
  const parser = new PDFParse(uint8);
  await parser.load();
  const text = await parser.getText();
  console.log('--- CONTRACT TEXT ---');
  console.log(text);
}

readContract().catch(e => console.error(e));
