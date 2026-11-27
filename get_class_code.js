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
  await page.goto(`https://belajarplus.com/admin/classes/${classId}?tab=ringkasan`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Ambil semua teks dan kode yang berawalan BLJ-
  const classCode = await page.evaluate(() => {
    const text = document.body.innerText;
    const match = text.match(/BLJ-[A-Z0-9]+/i) || text.match(/Kode\s*([A-Z0-9-]+)/i);
    return {
      match: match ? match[0] : null,
      fullText: text.slice(0, 600)
    };
  });
  console.log('Kode Kelas ditemukan:', classCode.match);
  console.log('Full summary snippet:\n', classCode.fullText);

  await browser.close();
})();
