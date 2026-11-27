const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUT_DIR = path.resolve('output_pdf/AUDIT_RAWALO_27NOV');
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

(async () => {
  console.log('=== DOWNLOAD EXPORT EXCEL READ-ONLY SMAN 1 RAWALO ===');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const ctx = await browser.newContext({
    storageState: path.resolve('auth_state_henri.json'),
    viewport: { width: 1366, height: 850 },
    acceptDownloads: true
  });
  const page = await ctx.newPage();

  await page.goto('https://belajarplus.com/admin/submissions', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  const hdr = await page.evaluate(() => document.querySelector('header')?.innerText || '');
  if (!hdr.includes('RAWALO')) {
    await page.locator('header button').first().click();
    await page.waitForTimeout(800);
    const searchIn = page.locator('input[placeholder*="Cari"], input[type="search"]').first();
    if (await searchIn.isVisible().catch(() => false)) {
      await searchIn.fill('rawalo');
      await page.waitForTimeout(800);
    }
    await page.locator('button:has-text("RAWALO"), [role="menuitem"]:has-text("RAWALO"), div:has-text("RAWALO")').last().click();
    await page.waitForTimeout(3000);
    await page.goto('https://belajarplus.com/admin/submissions', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2500);
  }

  console.log('Clicking Export Excel (read-only)...');
  const downloadPromise = page.waitForEvent('download', { timeout: 60000 });
  await page.locator('button:has-text("Export Excel")').first().click();
  const download = await downloadPromise;
  const xlsxPath = path.join(OUT_DIR, 'SMAN1_RAWALO_ALL_SUBMISSIONS.xlsx');
  await download.saveAs(xlsxPath);
  console.log('✓ Downloaded full school Excel:', xlsxPath, fs.statSync(xlsxPath).size, 'bytes');

  await browser.close();
})();
