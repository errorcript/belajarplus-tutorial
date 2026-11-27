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

  const stats = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('div, section, p, span')).map(el => el.innerText.trim());
    const totalMatch = cards.filter(c => c.includes('Total Siswa'));
    return {
      totalMatch: totalMatch.slice(0, 5),
      bodySnippet: document.body.innerText.substring(0, 1000)
    };
  });

  console.log('STATS:\n', JSON.stringify(stats, null, 2));
  await browser.close();
})();
