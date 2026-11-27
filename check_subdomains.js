const https = require('https');
const dns = require('dns');
const { performance } = require('perf_hooks');

const subdomains = [
  'belajarplus.com',
  'www.belajarplus.com',
  'app.belajarplus.com',
  'api.belajarplus.com',
  'admin.belajarplus.com',
  'cbt.belajarplus.com',
  'ujian.belajarplus.com',
  'lms.belajarplus.com',
  'auth.belajarplus.com',
  'dashboard.belajarplus.com'
];

async function probeSubdomain(sub) {
  let ip = null;
  try {
    const res = await dns.promises.resolve4(sub);
    ip = res.join(', ');
  } catch (e) {
    return { sub, status: 'DNS_ERROR', error: e.code };
  }

  return new Promise((resolve) => {
    const start = performance.now();
    const req = https.get(`https://${sub}`, { timeout: 8000 }, (res) => {
      const ttfb = (performance.now() - start).toFixed(0);
      let len = 0;
      res.on('data', chunk => len += chunk.length);
      res.on('end', () => {
        const total = (performance.now() - start).toFixed(0);
        resolve({
          sub,
          ip,
          httpStatus: `${res.statusCode} ${res.statusMessage}`,
          ttfb: `${ttfb}ms`,
          totalTime: `${total}ms`,
          server: res.headers['server'] || '-',
          cfRay: res.headers['cf-ray'] || '-',
          location: res.headers['location'] || '-'
        });
      });
    });

    req.on('timeout', () => {
      req.destroy();
      resolve({ sub, ip, status: 'TIMEOUT (>8s)' });
    });

    req.on('error', (err) => {
      resolve({ sub, ip, status: 'HTTP_ERROR', error: err.message });
    });
  });
}

async function run() {
  console.log('Testing subdomains of belajarplus.com...');
  const results = await Promise.all(subdomains.map(probeSubdomain));
  console.table(results);
}

run();
