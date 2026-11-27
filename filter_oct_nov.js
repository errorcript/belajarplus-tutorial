const fs = require('fs');
const path = require('path');

const chatFile = path.resolve('bop_extracted', 'Chat WhatsApp dengan KOORDINASI TIM TRAINER & TIM PUSAT.txt');
const content = fs.readFileSync(chatFile, 'utf8');

// Let's find all messages between 08/10/26 and 15/11/26
const regex = /(\d{1,2}\/\d{1,2}\/\d{2,4}),?\s+(\d{1,2}[:.]\d{2}(?:[:.]\d{2})?(?:\s*[ap]m)?)\s+-\s+([^:]+):\s*([\s\S]*?)(?=(?:\d{1,2}\/\d{1,2}\/\d{2,4},?\s+\d{1,2}[:.]\d{2})|$)/g;

let m;
const financialMessages = [];
const kw = [/rp/i, /tf/i, /transfer/i, /bop/i, /uang/i, /nota/i, /struk/i, /bensin/i, /tol/i, /makan/i, /parkir/i, /alif/i, /wildan/i, /rekap/i, /konsumsi/i, /hotel/i];

while ((m = regex.exec(content)) !== null) {
  const date = m[1];
  const time = m[2];
  const sender = m[3].trim();
  const text = m[4].trim();

  // Check if date is in Oct or Nov 2026
  if (date.includes('/10/26') || date.includes('/11/26')) {
    if (kw.some(k => k.test(text))) {
      financialMessages.push({ date, time, sender, text });
    }
  }
}

console.log('Total financial messages in Oct/Nov:', financialMessages.length);
fs.writeFileSync('oct_nov_bop_chat.json', JSON.stringify(financialMessages, null, 2));

// Also let's inspect messages from Wildan Alif or mentioning Alif or Henri or Cindy
const wildanChat = financialMessages.filter(f => /wildan/i.test(f.sender) || /alif/i.test(f.text) || /wildan/i.test(f.text) || /enri/i.test(f.sender) || /cindy/i.test(f.sender) || /adnan/i.test(f.sender));
console.log('Wildan/Henri/Cindy financial messages count:', wildanChat.length);

fs.writeFileSync('wildan_henri_cindy_bop.txt', wildanChat.map(w => `[${w.date} ${w.time}] ${w.sender}:\n${w.text}\n-------------------`).join('\n'));
