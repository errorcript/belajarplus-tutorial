const { chromium, devices } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const context = await browser.newContext({
    storageState: path.join(__dirname, 'auth_state_student.json'),
    ...devices['iPhone 14']
  });
  const page = await context.newPage();

  const previewUrl = 'https://belajarplus.com/preview/56f4ba32-e7ec-4140-adbc-f492656d7abb?class=ce705e2d-a972-40b8-9f93-3b723f9fd046';
  await page.goto(previewUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  console.log('URL:', page.url());
  const bodyText = await page.evaluate(() => document.body.innerText.substring(0, 1000));
  console.log('Body Text:\n', bodyText);

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'uji_khansa_henri', 'status_awal_siswa.png') });
  await browser.close();
})();
