const https = require('https');
const { performance } = require('perf_hooks');

const targets = [
  'https://belajarplus.com',
  'https://belajarplus.com/auth',
  'https://belajarplus.com/login',
  'https://belajarplus.com/api',
  'https://belajarplus.id',
  'https://belajarplus.id/auth',
  'https://belajarplus-tutorial.vercel.app'
];

async function testUrl(target) {
  return new Promise((resolve) => {
    const start = performance.now();
    const req = https.get(target, { timeout: 10000, headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      const ttfb = (performance.now() - start).toFixed(0);
      let len = 0;
      res.on('data', c => len += c.length);
      res.on('end', () => {
        const total = (performance.now() - start).toFixed(0);
        resolve({
          target,
          status: `${res.statusCode} ${res.statusMessage}`,
          ttfb: `${ttfb} ms`,
          total: `${total} ms`,
          size: `${len} bytes`,
          server: res.headers['server'] || res.headers['x-powered-by'] || '-',
          cfRay: res.headers['cf-ray'] || '-'
        });
      });
    });

    req.on('timeout', () => {
      req.destroy();
      resolve({ target, status: 'TIMEOUT (>10s)' });
    });

    req.on('error', (err) => {
      resolve({ target, status: 'ERROR', error: err.message });
    });
  });
}

async function run() {
  console.log('Testing BelajarPlus endpoints...');
  const results = await Promise.all(targets.map(testUrl));
  console.table(results);
}

run();
