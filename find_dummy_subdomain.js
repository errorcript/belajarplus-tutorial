const fs = require('fs');
const path = require('path');

const files = ['chat_extracted/tim_pusat.txt', 'chat_extracted/trainer_grup.txt'];
const links = new Set();
const matches = [];

for (const f of files) {
  const p = path.join(__dirname, f);
  if (!fs.existsSync(p)) continue;
  const content = fs.readFileSync(p, 'utf8');
  
  // match belajarplus url
  const regex = /https?:\/\/[a-zA-Z0-9.-]*belajarplus\.com[^\s]*/gi;
  let m;
  while ((m = regex.exec(content)) !== null) {
    links.add(m[0]);
  }

  // search for "dummy" or "trainer 3"
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    if (line.toLowerCase().includes('dummy') || line.toLowerCase().includes('trainer 3')) {
      matches.push(`[${f}:${idx+1}] ${line.trim()}`);
    }
  });
}

console.log('--- FOUND LINKS ---');
links.forEach(l => console.log(l));

console.log('\n--- MATCHES DUMMY / TRAINER 3 ---');
matches.slice(0, 25).forEach(m => console.log(m));
