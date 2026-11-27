const https = require('https');

https.get('https://belajarplus.com/assets/index-CV8Ol7oe.js', (res) => {
  let js = '';
  res.on('data', chunk => js += chunk);
  res.on('end', () => {
    console.log('JS Size:', js.length);
    // Find supabase or api urls
    const urls = js.match(/https:\/\/[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}[^\s"'`<>]+/g) || [];
    const unique = [...new Set(urls)];
    console.log('URLs in bundle:', unique.filter(u => u.includes('supabase') || u.includes('api') || u.includes('belajar') || u.includes('lovable') || u.includes('r2.dev')));
  });
}).on('error', console.error);
