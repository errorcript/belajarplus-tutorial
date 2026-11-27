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

  // 1. Tab Aktivitas Belajar
  await page.goto('https://belajarplus.com/admin/classes/ce705e2d-a972-40b8-9f93-3b723f9fd046?tab=aktivitas', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'uji_khansa_henri', '05_tab_aktivitas_kelas.png'), fullPage: true });

  const aktText = await page.evaluate(() => document.body.innerText.substring(0, 1000));
  console.log('--- AKTIVITAS TAB TEXT ---\n', aktText);

  // 2. Tab Hasil Belajar
  await page.goto('https://belajarplus.com/admin/classes/ce705e2d-a972-40b8-9f93-3b723f9fd046?tab=hasil', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'uji_khansa_henri', '06_tab_hasil_belajar.png'), fullPage: true });

  const hasilText = await page.evaluate(() => document.body.innerText.substring(0, 1000));
  console.log('--- HASIL TAB TEXT ---\n', hasilText);

  await browser.close();
})();
