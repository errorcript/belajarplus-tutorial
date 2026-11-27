const fs = require('fs');
const path = require('path');

const content = fs.readFileSync(path.join(__dirname, 'chat_recent_trainer_grup.txt'), 'utf8');
const lines = content.split('\n');

console.log(lines.slice(550, 750).join('\n'));
