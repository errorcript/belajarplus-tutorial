const https = require('https');

https.get('https://belajarplus.com/assets/index-CV8Ol7oe.js', (res) => {
  let js = '';
  res.on('data', chunk => js += chunk);
  res.on('end', () => {
    // Check supabase
    const sb = js.match(/https:\/\/[a-z0-9_-]+\.supabase\.co/gi) || [];
    console.log('Supabase URL:', [...new Set(sb)]);

    // Check backend API endpoints
    const envs = js.match(/VITE_[A-Z0-9_]+/g) || [];
    console.log('VITE vars:', [...new Set(envs)]);

    // Check API fetches
    const fetchMatches = js.match(/fetch\(["'`]([^"'`]+)["'`]/g) || [];
    console.log('Fetch calls sample:', fetchMatches.slice(0, 10));

    // Check Lovable
    const lovable = js.match(/https:\/\/[a-z0-9.-]+\.lovable\.app[^\s"'`]*/gi) || [];
    console.log('Lovable URLs:', [...new Set(lovable)]);
  });
}).on('error', console.error);
