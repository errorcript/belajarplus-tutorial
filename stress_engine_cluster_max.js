/**
 * BELAJARPLUS EXTREME MULTI-CORE CLUSTER LOAD ENGINE
 * Memanfaatkan 6 Core CPU Ryzen Paralel untuk tembus 3.000+ RPS
 */

const cluster = require('cluster');
const os = require('os');
const https = require('https');
const fs = require('fs');
const path = require('path');

const TOTAL_CORES = 6; // Gunakan 6 dari 8 Core agar OS tetap responsif
const TARGET_PER_WORKER = 3500; // 6 core * 3.500 = 21.000 Sockets Total!
const SCHOOL_ID = '3fb6de09-129e-4762-9ebd-f215fa748238';
const EXERCISE_ID = '56f4ba32-e7ec-4140-adbc-f492656d7abb';
const CLASS_ID = 'ce705e2d-a972-40b8-9f93-3b723f9fd046';

let studentToken = '';
try {
  const authState = JSON.parse(fs.readFileSync(path.join(__dirname, 'auth_state_student.json'), 'utf8'));
  const origin = authState.origins.find(o => o.origin === 'https://belajarplus.com');
  const tokenItem = origin.localStorage.find(i => i.name.includes('auth-token'));
  studentToken = JSON.parse(tokenItem.value).access_token;
} catch (e) {}

if (cluster.isMaster) {
  console.log('================================================================');
  console.log('💥 EXTREME MULTI-CORE CLUSTER LOAD TEST (6 WORKER PROCESSES)');
  console.log(`🚀 Total Concurrency Target : ~21.000 Sockets (3.500 per Core)`);
  console.log(`🏫 Institusi Target         : SEKOLAH DUMMY TRAINER 3`);
  console.log(`🖥️ Hardware Platform        : 8-Core AMD Ryzen CPU (6 Dedicated Cores)`);
  console.log('================================================================\n');

  let aggMetrics = {
    totalSent: 0,
    success2xx: 0,
    rateLimit429: 0,
    serverError5xx: 0,
    networkErrors: 0,
    activeSockets: 0,
    startTime: Date.now()
  };

  const workerStats = {};

  // Listen data dari semua worker
  for (let i = 0; i < TOTAL_CORES; i++) {
    const worker = cluster.fork();
    workerStats[worker.id] = { totalSent: 0, success2xx: 0, activeSockets: 0 };

    worker.on('message', (msg) => {
      if (msg.type === 'METRICS') {
        workerStats[worker.id] = msg.data;
      }
    });
  }

  let lastTotal = 0;
  setInterval(() => {
    let currentTotal = 0;
    let currentSuccess = 0;
    let current429 = 0;
    let current5xx = 0;
    let currentErr = 0;
    let currentSockets = 0;

    for (let id in workerStats) {
      const s = workerStats[id];
      currentTotal += s.totalSent || 0;
      currentSuccess += s.success2xx || 0;
      current429 += s.rateLimit429 || 0;
      current5xx += s.serverError5xx || 0;
      currentErr += s.networkErrors || 0;
      currentSockets += s.activeSockets || 0;
    }

    const elapsed = Math.max(1, Math.floor((Date.now() - aggMetrics.startTime) / 1000));
    const rps = currentTotal - lastTotal;
    lastTotal = currentTotal;

    process.stdout.write(
      `\r🔥 ${elapsed}s | Sockets: ${currentSockets}/21000 | RPS: ${rps} req/s | 200 OK: ${currentSuccess} | 429: ${current429} | 5xx: ${current5xx} | Err: ${currentErr}   `
    );
  }, 1000);

  process.on('SIGINT', () => {
    console.log('\n\n[MASTER] Menghentikan semua worker...');
    for (const id in cluster.workers) {
      cluster.workers[id].kill();
    }
    process.exit(0);
  });

} else {
  // WORKER PROCESS
  const httpsAgent = new https.Agent({
    keepAlive: true,
    keepAliveMsecs: 45000,
    maxSockets: 5000,
    maxFreeSockets: 1000,
    timeout: 45000
  });

  const workerMetrics = {
    totalSent: 0,
    success2xx: 0,
    rateLimit429: 0,
    serverError5xx: 0,
    networkErrors: 0,
    activeSockets: 0
  };

  // Report ke master tiap 1 detik
  setInterval(() => {
    if (process.send) {
      process.send({ type: 'METRICS', data: workerMetrics });
    }
  }, 1000);

  function requestRaw(path, method, headers, postData = null) {
    return new Promise(resolve => {
      workerMetrics.activeSockets++;
      workerMetrics.totalSent++;

      const req = https.request({
        hostname: 'belajarplus.com',
        path,
        method,
        headers,
        agent: httpsAgent
      }, (res) => {
        res.on('data', () => {});
        res.on('end', () => {
          workerMetrics.activeSockets--;
          if (res.statusCode >= 200 && res.statusCode < 300) workerMetrics.success2xx++;
          else if (res.statusCode === 429) workerMetrics.rateLimit429++;
          else if (res.statusCode >= 500) workerMetrics.serverError5xx++;
          resolve(res.statusCode);
        });
      });

      req.on('error', () => {
        workerMetrics.activeSockets--;
        workerMetrics.networkErrors++;
        resolve(0);
      });

      req.setTimeout(45000, () => {
        req.destroy();
        workerMetrics.activeSockets--;
        workerMetrics.networkErrors++;
        resolve(408);
      });

      if (postData) req.write(postData);
      req.end();
    });
  }

  const baseHeaders = {
    'Authorization': 'Bearer ' + studentToken,
    'x-school-override': SCHOOL_ID,
    'x-tsr-serverfn': 'true',
    'User-Agent': `LoadWorker-${cluster.worker.id}/1.0`,
    'Content-Type': 'application/json'
  };

  const handshakeBody = JSON.stringify({
    t: {
      t: 10, i: 0,
      p: {
        k: ['data'],
        v: [{
          t: 10, i: 1,
          p: {
            k: ['exerciseId', 'classId'],
            v: [{ t: 1, s: EXERCISE_ID }, { t: 1, s: CLASS_ID }]
          },
          o: 0
        }]
      },
      o: 0
    },
    f: 127, m: []
  });

  (async () => {
    for (let i = 0; i < TARGET_PER_WORKER; i++) {
      (async () => {
        // Handshake
        await requestRaw('/_serverFn/aa658a04dc84b0e951146850adcf7bf1a65bb8185019352696137060290249bd', 'POST', baseHeaders, handshakeBody);
        
        while (true) {
          await new Promise(r => setTimeout(r, 4000 + Math.random() * 4000));
          // Ping pengawasan & build check
          await requestRaw('/api/public/build-id', 'GET', { 'User-Agent': baseHeaders['User-Agent'] });
        }
      })();

      if (i % 100 === 0) {
        await new Promise(r => setTimeout(r, 100));
      }
    }
  })();
}
