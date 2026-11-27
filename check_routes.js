const { chromium } = require('playwright');

async function checkRoutes() {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const page = await browser.newPage();

  const routes = ['https://belajarplus.com/', 'https://belajarplus.com/masuk', 'https://belajarplus.com/auth/login', 'https://app.belajarplus.com'];
  for (const r of routes) {
    try {
      const res = await page.goto(r, { waitUntil: 'networkidle' });
      const title = await page.title();
      const has404 = (await page.content()).includes('404');
      console.log(`[${res.status()}] ${r} -> Title: "${title}", 404: ${has404}`);
      if (!has404 && res.status() === 200) {
        // Cari tombol masuk atau login
        const buttons = await page.$$eval('a, button', els => els.map(e => ({ text: e.innerText.trim(), href: e.href })).filter(e => e.text.toLowerCase().includes('masuk') || e.text.toLowerCase().includes('login')));
        console.log('  Buttons found:', buttons);
      }
    } catch(e) {
      console.log(`[ERR] ${r}: ${e.message}`);
    }
  }

  await browser.close();
}

checkRoutes();
