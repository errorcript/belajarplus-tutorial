const https = require('https');

const candidates = [
  'sekolahdummytrainer3.belajarplus.com',
  'dummytrainer3.belajarplus.com',
  'trainer3.belajarplus.com',
  'sekolahdummy3.belajarplus.com',
  'dummy3.belajarplus.com',
  'sekolah-dummy-trainer-3.belajarplus.com',
  'sekolahdummytrainer1.belajarplus.com',
  'sekolahdummytrainer2.belajarplus.com',
  'sekolahdummytrainer5.belajarplus.com',
  'belajarplus.com'
];

for (const host of candidates) {
  const req = https.request({
    method: 'HEAD',
    host: host,
    path: '/',
    timeout: 3000
  }, (res) => {
    console.log(`[${res.statusCode}] https://${host}`);
  });
  req.on('error', (err) => {
    // console.log(`[ERR] https://${host}: ${err.message}`);
  });
  req.end();
}
