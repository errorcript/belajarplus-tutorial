const fs = require('fs');
const data = JSON.parse(fs.readFileSync('parsed_summary.json', 'utf8'));

console.log('=== CHAT OVERVIEW (Total: ' + data.messages.length + ') ===');
data.messages.forEach((m, idx) => {
  const cleanText = m.text.replace(/\r?\n/g, ' ');
  console.log(`[#${idx+1}] ${m.date} ${m.time} | ${m.sender}: ${cleanText.substring(0, 180)}`);
});

