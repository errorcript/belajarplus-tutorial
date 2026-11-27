const fs = require('fs');

// Let's inspect get_henri_bop_details.js
if (fs.existsSync('get_henri_bop_details.js')) {
  console.log('=== get_henri_bop_details.js ===');
  console.log(fs.readFileSync('get_henri_bop_details.js', 'utf8').substring(0, 1000));
}

// Let's inspect late_oct_nov_bop.txt
if (fs.existsSync('late_oct_nov_bop.txt')) {
  console.log('=== late_oct_nov_bop.txt (first 500 chars) ===');
  console.log(fs.readFileSync('late_oct_nov_bop.txt', 'utf8').substring(0, 500));
}
