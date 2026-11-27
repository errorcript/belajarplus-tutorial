const https = require('https');

https.get('https://belajarplus.com/assets/index-CV8Ol7oe.js', (res) => {
  let js = '';
  res.on('data', c => js += c);
  res.on('end', () => {
    function findContext(hash, name) {
      const idx = js.indexOf(hash);
      if (idx !== -1) {
        console.log(`\n================ ${name} (${hash.substring(0, 10)}) ================`);
        console.log(js.substring(Math.max(0, idx - 400), Math.min(js.length, idx + 400)));
      }
    }

    findContext('d9ad5fe3fa2dcaaa0db206b313e2d83c90bd89b29a7546052ca86dd5b4be0aa8', 'FUNCTION 1 (2.03s)');
    findContext('1d0a7f9e4661cd0469d78b554c5b658bda0c5c3c7a309c90e2bb7a6c8c6ddb58', 'FUNCTION 2 (1.93s)');
    findContext('e35542c971d68586633ce35db94ff40095d3062c0d6693763dae07ac400ba23d', 'FUNCTION 3 (1.16s)');
  });
}).on('error', console.error);
