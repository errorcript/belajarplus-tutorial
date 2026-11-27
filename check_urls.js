const fs = require('fs');

// Check html or js files in workspace for domain mentions
const files = ['index.html', 'sman6ska.html', 'get_fa2_members_modal.js', 'get_bandongan_fa2_students.js'];

files.forEach(f => {
  if (fs.existsSync(f)) {
    const c = fs.readFileSync(f, 'utf8');
    const matches = c.match(/https?:\/\/[^\s"'`<>]+/g) || [];
    console.log(`=== ${f} ===`);
    const unique = [...new Set(matches)];
    console.log(unique.slice(0, 10));
  }
});
