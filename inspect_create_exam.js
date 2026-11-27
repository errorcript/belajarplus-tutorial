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

  const classId = 'ce705e2d-a972-40b8-9f93-3b723f9fd046';
  console.log('1. Buka Tab Aktivitas Kelas Baru...');
  await page.goto(`https://belajarplus.com/admin/classes/${classId}?tab=aktivitas`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  console.log('2. Klik tombol Buat Aktivitas Soal...');
  const createExamBtn = page.locator('button:has-text("Buat Aktivitas Soal")').first();
  await createExamBtn.click();
  await page.waitForTimeout(3000);

  console.log('URL saat ini setelah klik Buat Aktivitas Soal:', page.url());
  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'editor_aktivitas_soal.png') });

  const pageInfo = await page.evaluate(() => {
    return {
      title: document.title,
      h1: Array.from(document.querySelectorAll('h1, h2, h3')).map(h => h.innerText),
      inputs: Array.from(document.querySelectorAll('input, textarea, button')).map(el => ({
        tag: el.tagName,
        type: el.getAttribute('type'),
        placeholder: el.getAttribute('placeholder'),
        text: el.innerText ? el.innerText.trim().slice(0, 40) : null
      })).filter(x => x.placeholder || (x.text && x.text.length > 0))
    };
  });
  console.log('Editor Info:\n', JSON.stringify(pageInfo, null, 2));

  await browser.close();
})();
