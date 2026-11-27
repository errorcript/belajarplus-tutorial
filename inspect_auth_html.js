const https = require('https');

https.get('https://belajarplus.com/auth', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('=== HTML /auth ===');
    console.log(data.substring(0, 1500));
    
    // Find all script tags or API endpoints
    const scripts = data.match(/src="([^"]+)"/g) || [];
    console.log('\nScripts:', scripts);

    const apis = data.match(/https?:\/\/[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}[^\s"'`<>]+/g) || [];
    console.log('\nExternal URLs in /auth:', [...new Set(apis)]);
  });
}).on('error', console.error);
