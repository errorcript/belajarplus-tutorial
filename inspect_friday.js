const fs = require('fs');
const data = JSON.parse(fs.readFileSync('parsed_summary.json', 'utf8'));

for (let i = 180; i <= data.messages.length; i++) {
  const m = data.messages[i-1];
  console.log(`\n================== [MSG #${i}] ${m.date} ${m.time} | ${m.sender} ==================`);
  console.log(m.text);
}

