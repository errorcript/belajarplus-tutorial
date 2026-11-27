const fs = require('fs');
const data = JSON.parse(fs.readFileSync('parsed_summary.json', 'utf8'));

const indicesToInspect = [5, 13, 23, 25, 30, 34, 37, 41, 43, 70, 116, 117, 124, 137, 142, 143, 187, 188, 202];

indicesToInspect.forEach(i => {
  const m = data.messages[i-1];
  if (m) {
    console.log(`\n================== [MSG #${i}] ${m.date} ${m.time} | ${m.sender} ==================`);
    console.log(m.text);
  }
});

