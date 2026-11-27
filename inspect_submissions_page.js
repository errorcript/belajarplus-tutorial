const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const context = await browser.newContext({
    storageState: path.join(__dirname, 'auth_state_henri.json'),
    viewport: { width: 1366, height: 768 }
  });
  const page = await context.newPage();

  await page.goto('https://belajarplus.com/admin/submissions', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'uji_khansa_henri', '03_admin_submissions.png'), fullPage: true });

  const text = await page.evaluate(() => document.body.innerText);
  console.log('Submissions Page Text:\n', text.substring(0, 1500));

  const items = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('tr, [role="row"], .card, a')).map(el => ({
      text: el.innerText.trim().replace(/\n+/g, ' | '),
      href: el.getAttribute('href')
    })).filter(x => x.text.length > 5 && x.text.length < 200).slice(0, 20);
  });
  console.log('Items:\n', JSON.stringify(items, null, 2));

  await browser.close();
})();
