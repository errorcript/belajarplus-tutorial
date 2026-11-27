const dns = require('dns');
const https = require('https');

async function checkGeo() {
  const sbIp = await dns.promises.resolve4('rwmcfzsnkjkklytthmow.supabase.co');
  console.log('Supabase IP:', sbIp);

  const lovableIp = await dns.promises.resolve4('lovable-app-cd-1-4.p.l5e.io');
  console.log('Lovable IP:', lovableIp);

  // Probe Supabase latency from local
  const start = Date.now();
  https.get('https://rwmcfzsnkjkklytthmow.supabase.co/rest/v1/', (res) => {
    console.log(`Supabase ping: ${Date.now() - start}ms (status ${res.statusCode})`);
  }).on('error', console.error);
}

checkGeo();
