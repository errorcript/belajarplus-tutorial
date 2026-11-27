const fs = require('fs');
const path = require('path');

const targets = [
  'H:\\My Drive\\Trainer\\B+\\wa grup\\Chat WhatsApp dengan TRAINER APLIKASI BELAJAR DIGITAL',
  'H:\\My Drive\\Trainer\\bop\\Chat WhatsApp dengan KOORDINASI TIM TRAINER & TIM PUSAT',
  'H:\\My Drive\\Trainer\\bop',
  'H:\\My Drive\\Trainer\\B+\\wa grup',
  'C:\\Users\\errorscript\\Downloads'
];

for (const t of targets) {
  try {
    const stat = fs.statSync(t);
    if (stat.isDirectory()) {
      console.log(`DIR: ${t}`);
      const files = fs.readdirSync(t).map(f => {
        try {
          const s = fs.statSync(path.join(t, f));
          return { name: f, size: s.size, mtime: s.mtime };
        } catch(e) {
          return { name: f };
        }
      });
      files.sort((a,b) => (b.mtime?.getTime() || 0) - (a.mtime?.getTime() || 0));
      files.slice(0, 15).forEach(f => console.log(`  ${f.name} (${f.size} bytes, ${f.mtime?.toISOString()})`));
    } else {
      console.log(`FILE: ${t} (${stat.size} bytes, mtime: ${stat.mtime.toISOString()})`);
      // check header 4 bytes
      const fd = fs.openSync(t, 'r');
      const buf = Buffer.alloc(16);
      fs.readSync(fd, buf, 0, 16, 0);
      fs.closeSync(fd);
      console.log(`  Header hex: ${buf.toString('hex')}, text: ${buf.toString('utf8', 0, 4)}`);
    }
  } catch (err) {
    console.error(`Error ${t}:`, err.message);
  }
}
