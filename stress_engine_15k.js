/**
 * STRESS & LOAD ENGINE BELAJARPLUS - 15.884 CONCURRENT SOCKETS
 * Skenario Ujian Realistis Mode Standar di SEKOLAH DUMMY TRAINER 3
 * 
 * Target: 15.884 Concurrent Sockets (Maksimal Socket Dinamis Windows 16.384 - 500)
 * Asesmen: 56f4ba32-e7ec-4140-adbc-f492656d7abb
 * Kelas: ce705e2d-a972-40b8-9f93-3b723f9fd046
 * Institusi: 3fb6de09-129e-4762-9ebd-f215fa748238 (SEKOLAH DUMMY TRAINER 3)
 */

const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Tuning HTTPS Agent untuk menampung 16.000 sockets TCP Keep-Alive
const httpsAgent = new https.Agent({
  keepAlive: true,
  keepAliveMsecs: 30000,
  maxSockets: 16000,
  maxFreeSockets: 2000,
  timeout: 60000
});

// Konfigurasi Target
const TARGET_SOCKETS = 15884; // 16.384 - 500
const EXERCISE_ID = '56f4ba32-e7ec-4140-adbc-f492656d7abb';
const CLASS_ID = 'ce705e2d-a972-40b8-9f93-3b723f9fd046';
const SCHOOL_ID = '3fb6de09-129e-4762-9ebd-f215fa748238';

// Baca token auth siswa dummy yang aktif
let studentToken = '';
try {
  const authState = JSON.parse(fs.readFileSync(path.join(__dirname, 'auth_state_student.json'), 'utf8'));
  const origin = authState.origins.find(o => o.origin === 'https://belajarplus.com');
  const tokenItem = origin.localStorage.find(i => i.name.includes('auth-token'));
  studentToken = JSON.parse(tokenItem.value).access_token;
  console.log('[OK] Token Auth Siswa terbaca:', studentToken.substring(0, 25) + '...');
} catch (e) {
  console.error('[WARN] Gagal membaca auth_state_student.json, menggunakan token fallback:', e.message);
}

// Global Metrics Counter
const metrics = {
  activeSockets: 0,
  totalSent: 0,
  success2xx: 0,
  clientError4xx: 0,
  rateLimit429: 0,
  serverError5xx: 0,
  networkErrors: 0,
  latencies: [],
  startTime: Date.now()
};

// Fungsi helper HTTP POST/GET via Node Native HTTPS
function sendRequest(options, postData = null) {
  return new Promise((resolve) => {
    const start = Date.now();
    metrics.activeSockets++;
    metrics.totalSent++;

    const req = https.request({ ...options, agent: httpsAgent }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        metrics.activeSockets--;
        const duration = Date.now() - start;
        metrics.latencies.push(duration);
        if (metrics.latencies.length > 500) metrics.latencies.shift();

        if (res.statusCode >= 200 && res.statusCode < 300) {
          metrics.success2xx++;
        } else if (res.statusCode === 429) {
          metrics.rateLimit429++;
        } else if (res.statusCode >= 400 && res.statusCode < 500) {
          metrics.clientError4xx++;
        } else if (res.statusCode >= 500) {
          metrics.serverError5xx++;
        }
        resolve({ status: res.statusCode, data });
      });
    });

    req.on('error', (err) => {
      metrics.activeSockets--;
      metrics.networkErrors++;
      resolve({ status: 0, error: err.message });
    });

    req.setTimeout(15000, () => {
      req.destroy();
      metrics.activeSockets--;
      metrics.networkErrors++;
      resolve({ status: 408, error: 'TIMEOUT' });
    });

    if (postData) {
      req.write(postData);
    }
    req.end();
  });
}

// Simulasi 1 Virtual Worker Siswa
async function runStudentWorker(workerId, persona) {
  const headers = {
    'Authorization': 'Bearer ' + studentToken,
    'x-school-override': SCHOOL_ID,
    'x-tsr-serverfn': 'true',
    'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15',
    'Referer': `https://belajarplus.com/e/${EXERCISE_ID}?class=${CLASS_ID}`,
    'Content-Type': 'application/json'
  };

  // Step 1: Initial Handshake / Aturan Pengerjaan
  const payloadHandshake = JSON.stringify({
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

  await sendRequest({
    hostname: 'belajarplus.com',
    path: '/_serverFn/aa658a04dc84b0e951146850adcf7bf1a65bb8185019352696137060290249bd',
    method: 'POST',
    headers
  }, payloadHandshake);

  // Loop Pengerjaan berdasarkan Persona
  // Persona 1: Tertib (75%) -> Heartbeat + Simpan Jawaban
  // Persona 2: Nakal / Pelanggaran Tab (15%) -> Sering kirim sinyal blur / event
  // Persona 3: Spike Submit (10%) -> Tembak submit
  while (isRunning) {
    const delay = persona === 'tertib' ? (8000 + Math.random() * 5000) : (3000 + Math.random() * 3000);
    await new Promise(r => setTimeout(r, delay));
    if (!isRunning) break;

    if (persona === 'pelanggaran') {
      // Kirim event pelanggaran tab
      await sendRequest({
        hostname: 'belajarplus.com',
        path: '/_serverFn/814e265537d335d58c19ea72e99451fe3452ecddc48be19fa8ccdff6d9667829',
        method: 'GET',
        headers
      });
    } else {
      // Heartbeat pengawasan & fetch status
      await sendRequest({
        hostname: 'belajarplus.com',
        path: '/api/public/build-id',
        method: 'GET',
        headers: { 'User-Agent': headers['User-Agent'] }
      });
    }
  }
}

// CLI Argument Handler
const args = process.argv.slice(2);
const isDryRun = args.includes('--dry-run');
const maxWorkers = isDryRun ? 100 : TARGET_SOCKETS;
let isRunning = true;

console.log('================================================================');
console.log('🚀 BELAJARPLUS HIGH-CONCURRENCY EXAM LOAD ENGINE');
console.log(`🎯 Target Virtual Sockets : ${maxWorkers} connections`);
console.log(`🏫 Institusi Target       : SEKOLAH DUMMY TRAINER 3 (${SCHOOL_ID})`);
console.log(`📝 Kelas & Asesmen        : ${CLASS_ID} | ${EXERCISE_ID}`);
console.log(`⚙️ Mode Eksekusi          : ${isDryRun ? 'DRY-RUN (Smoke Test 100 Sockets)' : 'FULL-THROTTLE (15.884 Sockets)'}`);
console.log('================================================================\n');

// Dashboard Ticker Tiap 1 Detik
let lastTotalSent = 0;
const intervalDashboard = setInterval(() => {
  const elapsedSec = Math.max(1, Math.floor((Date.now() - metrics.startTime) / 1000));
  const rps = metrics.totalSent - lastTotalSent;
  lastTotalSent = metrics.totalSent;

  const avgLatency = metrics.latencies.length > 0
    ? Math.round(metrics.latencies.reduce((a, b) => a + b, 0) / metrics.latencies.length)
    : 0;

  process.stdout.write(
    `\r⏱️ ${elapsedSec}s | Sockets Aktif: ${metrics.activeSockets}/${maxWorkers} | RPS: ${rps} | Sukses: ${metrics.success2xx} | 429: ${metrics.rateLimit429} | 5xx: ${metrics.serverError5xx} | Err: ${metrics.networkErrors} | Lat: ${avgLatency}ms   `
  );
}, 1000);

// Spawning Workers secara bertahap (Ramping Up)
(async () => {
  console.log(`[START] Meluncurkan ${maxWorkers} virtual student workers...`);
  const rampBatchSize = isDryRun ? 10 : 250;
  const rampInterval = isDryRun ? 100 : 150;

  for (let i = 0; i < maxWorkers; i++) {
    const rand = Math.random();
    let persona = 'tertib';
    if (rand < 0.15) persona = 'pelanggaran';
    else if (rand < 0.25) persona = 'spike';

    runStudentWorker(i, persona);

    if (i % rampBatchSize === 0 && i > 0) {
      await new Promise(r => setTimeout(r, rampInterval));
    }
  }

  console.log(`\n[OK] Seluruh ${maxWorkers} workers sudah ter-spawn! Mempertahankan socket aktif...\n`);

  // Jika dry run, jalankan selama 30 detik lalu selesai
  if (isDryRun) {
    setTimeout(() => {
      console.log('\n\n[FINISH] Dry-run 30 detik selesai. Menghentikan seluruh socket...');
      isRunning = false;
      clearInterval(intervalDashboard);
      setTimeout(() => process.exit(0), 2000);
    }, 30000);
  }
})();

// Graceful Shutdown pada Ctrl+C
process.on('SIGINT', () => {
  console.log('\n\n[STOPPING] Menerima sinyal interrupt. Menutup koneksi socket...');
  isRunning = false;
  clearInterval(intervalDashboard);
  setTimeout(() => {
    console.log('[CLOSED] Selesai.');
    process.exit(0);
  }, 1500);
});
