const dns = require('dns');
const https = require('https');

async function checkDNS() {
  console.log('=== 1. DNS & NAMESERVERS ===');
  try {
    const ns = await dns.promises.resolveNs('belajarplus.com');
    console.log('NS belajarplus.com:', ns);
  } catch (e) {
    console.log('NS error:', e.message);
  }

  try {
    const a = await dns.promises.resolve4('belajarplus.com');
    console.log('A belajarplus.com:', a);
  } catch (e) {
    console.log('A error:', e.message);
  }

  try {
    const cnameWww = await dns.promises.resolveCname('www.belajarplus.com');
    console.log('CNAME www.belajarplus.com:', cnameWww);
  } catch (e) {
    console.log('CNAME www error:', e.message);
    try {
      const aWww = await dns.promises.resolve4('www.belajarplus.com');
      console.log('A www.belajarplus.com:', aWww);
    } catch (e2) {
      console.log('A www error:', e2.message);
    }
  }

  try {
    const aId = await dns.promises.resolve4('belajarplus.id');
    console.log('A belajarplus.id:', aId);
  } catch (e) {
    console.log('A belajarplus.id error:', e.message);
  }

  try {
    const ptr = await dns.promises.reverse('185.158.133.1');
    console.log('PTR 185.158.133.1:', ptr);
  } catch (e) {
    console.log('PTR error:', e.message);
  }
}

async function inspectServerFnInBundle() {
  console.log('\n=== 2. MENGINSPEKSI ASAL SERVER FUNCTIONS DI BUNDLE ===');
  // Download admin bundle to see what d9ad5fe3fa2dcaaa and 1d0a7f9e call
  const adminLayoutUrl = 'https://belajarplus.com/assets/admin-layout-CBjUSOBj.js';
  https.get(adminLayoutUrl, (res) => {
    let js = '';
    res.on('data', c => js += c);
    res.on('end', () => {
      console.log(`admin-layout-CBjUSOBj.js size: ${js.length}`);
      // Find server function references or names
      const fnMatches = js.match(/[a-zA-Z0-9_$]+createServerFn[^\n]{0,100}/g) || [];
      console.log('createServerFn in admin-layout:', fnMatches);
      
      const serverFnCalls = js.match(/_serverFn\/[a-f0-9]+/g) || [];
      console.log('ServerFn IDs in admin-layout:', [...new Set(serverFnCalls)]);
    });
  }).on('error', console.error);

  const mainBundle = 'https://belajarplus.com/assets/index-CV8Ol7oe.js';
  https.get(mainBundle, (res) => {
    let js = '';
    res.on('data', c => js += c);
    res.on('end', () => {
      const serverFnMatches = js.match(/"_serverFn\/([a-f0-9]+)"/g) || [];
      console.log(`Total _serverFn in index bundle: ${[...new Set(serverFnMatches)].length}`);

      // Search for specific hashes: d9ad5fe3fa2dcaaa and 1d0a7f9e
      for (const hash of ['d9ad5fe3fa2dcaaa0db206b313e2d83c90bd89b29a7546052ca86dd5b4be0aa8', '1d0a7f9e4661cd0469d78b554c5b658bda0c5c3c7a309c90e2bb7a6c8c6ddb58']) {
        const idx = js.indexOf(hash);
        if (idx !== -1) {
          console.log(`\nFound context for ${hash.substring(0, 10)}...:`);
          console.log(js.substring(Math.max(0, idx - 200), Math.min(js.length, idx + 400)));
        }
      }
    });
  }).on('error', console.error);
}

async function run() {
  await checkDNS();
  await inspectServerFnInBundle();
}

run();
