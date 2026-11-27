const fs = require('fs');
const path = require('path');

const chatFile = path.resolve('bop_extracted', 'Chat WhatsApp dengan KOORDINASI TIM TRAINER & TIM PUSAT.txt');
const lines = fs.readFileSync(chatFile, 'utf8').split('\n');

console.log('Total chat lines:', lines.length);

const messages = [];
let cur = null;
const dateRegex = /^(\d{1,2}\/\d{1,2}\/\d{2,4}),?\s+(\d{1,2}[:.]\d{2}(?:[:.]\d{2})?(?:\s*[ap]m)?)\s+-\s+([^:]+):\s*(.*)/i;

for (const line of lines) {
  const m = line.match(dateRegex);
  if (m) {
    if (cur) messages.push(cur);
    cur = {
      date: m[1],
      time: m[2],
      sender: m[3].trim(),
      text: m[4]
    };
  } else if (cur) {
    cur.text += '\n' + line;
  }
}
if (cur) messages.push(cur);

console.log('Total parsed messages:', messages.length);

// Let's filter messages mentioning wildan, alif, bop, tf, transfer, or nota/pengeluaran
const targetKeywords = [/wildan/i, /alif/i, /bop/i, /transfer/i, /\btf\b/i, /rekap/i, /pengeluaran/i, /rembes/i, /reimburse/i, /saldo/i, /nota/i, /struk/i, /bensin/i];

const relevant = [];
messages.forEach((msg, idx) => {
  const hasKeyword = targetKeywords.some(rx => rx.test(msg.text));
  if (hasKeyword) {
    relevant.push({ idx: idx + 1, ...msg });
  }
});

console.log('Relevant messages count:', relevant.length);

fs.writeFileSync('bop_relevant_messages.json', JSON.stringify(relevant, null, 2));

// Print summary of relevant messages
relevant.slice(0, 50).forEach(r => {
  console.log(`[#${r.idx}] ${r.date} ${r.time} | ${r.sender}: ${r.text.replace(/\r?\n/g, ' ').substring(0, 140)}`);
});
