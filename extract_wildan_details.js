const fs = require('fs');
const relevant = JSON.parse(fs.readFileSync('bop_relevant_messages.json', 'utf8'));

console.log('Total relevant messages:', relevant.length);

const out = [];
relevant.forEach(r => {
  out.push(`[MSG #${r.idx}] ${r.date} ${r.time} | ${r.sender}:\n${r.text}\n----------------------------------------`);
});

fs.writeFileSync('all_bop_chat_details.txt', out.join('\n'));
console.log('Saved all_bop_chat_details.txt');
