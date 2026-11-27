const https = require('https');
const fs = require('fs');

const overpassQuery = '[out:json][timeout:90];' +
  '(' +
  '  node["amenity"="fuel"](-7.8,109.0,-6.9,111.2);' +
  '  node["amenity"="school"](-7.8,109.0,-6.9,111.2);' +
  '  node["amenity"="restaurant"](-7.8,109.0,-6.9,111.2);' +
  '  node["amenity"="cafe"](-7.8,109.0,-6.9,111.2);' +
  '  node["tourism"="hotel"](-7.8,109.0,-6.9,111.2);' +
  '  node["tourism"="guest_house"](-7.8,109.0,-6.9,111.2);' +
  ');' +
  'out tags center;';

console.log('Fetching Overpass Central Java POIs...');
const postData = 'data=' + encodeURIComponent(overpassQuery);

const req = https.request('https://overpass-api.de/api/interpreter', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
    'Content-Length': Buffer.byteLength(postData),
    'User-Agent': 'BelajarPlus-POI/1.0'
  }
}, res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const parsed = JSON.parse(data);
      console.log('Total POIs fetched:', parsed.elements.length);
      fs.writeFileSync('overpass_pois.json', JSON.stringify(parsed.elements));
    } catch (e) {
      console.error('Parse error:', e.message, data.slice(0, 200));
    }
  });
});

req.on('error', e => console.error('Req error:', e.message));
req.write(postData);
req.end();
