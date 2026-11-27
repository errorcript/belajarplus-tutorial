const https = require('https');
const http = require('http');
const dns = require('dns');
const { performance } = require('perf_hooks');

async function checkDomain(hostname) {
  console.log(`=== CHECKING: ${hostname} ===`);

  // 1. DNS Resolution
  const dnsStart = performance.now();
  try {
    const addresses = await dns.promises.resolve4(hostname);
    const dnsTime = (performance.now() - dnsStart).toFixed(2);
    console.log(`DNS Resolve A: ${addresses.join(', ')} (${dnsTime} ms)`);
  } catch (err) {
    console.error(`DNS Resolve Failed:`, err.message);
  }

  // 2. HTTPS Probe
  const url = `https://${hostname}`;
  console.log(`\nProbing URL: ${url}`);
  
  const reqStart = performance.now();
  let dnsLookupTime, tcpConnectTime, tlsHandshakeTime, firstByteTime, totalTime;

  const req = https.get(url, { timeout: 15000 }, (res) => {
    firstByteTime = (performance.now() - reqStart).toFixed(2);
    console.log(`HTTP Status: ${res.statusCode} ${res.statusMessage}`);
    console.log(`TTFB (Time to First Byte): ${firstByteTime} ms`);
    console.log(`Server Headers:`);
    for (const [k, v] of Object.entries(res.headers)) {
      if (['server', 'x-powered-by', 'cf-ray', 'cf-cache-status', 'content-type', 'content-length', 'location', 'age'].includes(k.toLowerCase())) {
        console.log(`  ${k}: ${v}`);
      }
    }

    let bodyLength = 0;
    res.on('data', (chunk) => {
      bodyLength += chunk.length;
    });

    res.on('end', () => {
      totalTime = (performance.now() - reqStart).toFixed(2);
      console.log(`Total Download Time: ${totalTime} ms`);
      console.log(`Body Size: ${bodyLength} bytes`);
      console.log(`DNS Lookup: ${dnsLookupTime} ms`);
      console.log(`TCP Connect: ${tcpConnectTime} ms`);
      console.log(`TLS Handshake: ${tlsHandshakeTime} ms`);
    });
  });

  req.on('socket', (socket) => {
    socket.on('lookup', () => {
      dnsLookupTime = (performance.now() - reqStart).toFixed(2);
    });
    socket.on('connect', () => {
      tcpConnectTime = (performance.now() - reqStart).toFixed(2);
    });
    socket.on('secureConnect', () => {
      tlsHandshakeTime = (performance.now() - reqStart).toFixed(2);
    });
  });

  req.on('timeout', () => {
    console.error('ERROR: Request TIMED OUT after 15000 ms!');
    req.destroy();
  });

  req.on('error', (err) => {
    console.error('Request Error:', err.message);
  });
}

checkDomain('belajarplus.com');
checkDomain('www.belajarplus.com');
