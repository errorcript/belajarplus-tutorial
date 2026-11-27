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

  const classUrl = 'https://belajarplus.com/admin/classes/ce705e2d-a972-40b8-9f93-3b723f9fd046';
  await page.goto(classUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'uji_khansa_henri', '04_detail_kelas_khusus.png'), fullPage: true });

  const text = await page.evaluate(() => document.body.innerText);
  console.log('Class Page Text:\n', text.substring(0, 1500));

  const buttonsAndLinks = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('a, button, [role="tab"]')).map(el => ({
      text: el.innerText.trim(),
      href: el.getAttribute('href')
    })).filter(x => x.text.length > 0 && x.text.length < 50);
  });
  console.log('Buttons/Links in Class:\n', JSON.stringify(buttonsAndLinks, null, 2));

  await browser.close();
})();
