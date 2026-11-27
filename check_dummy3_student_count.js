const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const context = await browser.newContext({
    storageState: path.join(__dirname, 'auth_state_henri.json')
  });
  const page = await context.newPage();
  
  await page.goto('https://belajarplus.com/admin/students', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  const text = await page.evaluate(() => document.body.innerText);
  console.log('--- ADMIN STUDENTS PAGE TEXT ---');
  const lines = text.split('\n').filter(l => /total|siswa|data|halaman|menampilkan/i.test(l));
  console.log(lines.slice(0, 20));

  await browser.close();
})();
