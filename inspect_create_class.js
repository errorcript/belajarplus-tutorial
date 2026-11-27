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

  console.log('1. Buka /admin/classes...');
  await page.goto('https://belajarplus.com/admin/classes', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  console.log('2. Klik Buat Kelas Sekolah...');
  await page.locator('button:has-text("Buat Kelas Sekolah")').first().click();
  await page.waitForTimeout(2000);

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'modal_buat_kelas.png') });

  // Inspeksi input field di modal
  const inputs = await page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]') || document.body;
    const fields = Array.from(dialog.querySelectorAll('input, select, textarea, button, [role="combobox"]'));
    return fields.map(f => ({
      tag: f.tagName,
      type: f.getAttribute('type'),
      name: f.getAttribute('name'),
      placeholder: f.getAttribute('placeholder'),
      text: f.innerText ? f.innerText.slice(0, 50) : null
    }));
  });

  console.log('Fields in modal:', JSON.stringify(inputs, null, 2));
  await browser.close();
})();
