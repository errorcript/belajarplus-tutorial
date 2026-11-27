const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const ctx = await browser.newContext({
    storageState: path.resolve('auth_state_henri.json'),
    viewport: { width: 1366, height: 768 }
  });
  const page = await ctx.newPage();

  await page.goto('https://belajarplus.com/admin/classes/ce705e2d-a972-40b8-9f93-3b723f9fd046?tab=aktivitas', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Print seluruh teks dari AKTIVITAS SOAL sampai bawah
  const fullCardText = await page.evaluate(() => {
    const idx = document.body.innerText.indexOf('AKTIVITAS SOAL');
    return idx >= 0 ? document.body.innerText.slice(idx) : document.body.innerText;
  });
  console.log('=== TEKS LENGKAP CARD AKTIVITAS ===\n', fullCardText);

  // Klik "Terbit" lalu cek semua tombol Simpan di halaman
  const terbitBtn = page.locator('button[role="radio"]:text-is("Terbit")').first();
  await terbitBtn.click();
  await page.waitForTimeout(1000);
  console.log('aria-checked setelah klik Terbit:', await terbitBtn.getAttribute('aria-checked'));

  // Cek apakah ada tombol Simpan yang muncul setelah klik Terbit
  const saveBtns = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim()).filter(t => /simpan|terbit|save|update|terapkan/i.test(t));
  });
  console.log('Tombol Simpan/Terbit yang tersedia:', saveBtns);

  await page.screenshot({ path: 'output_pdf/STRESS_TEST_300_SISWA_ASAS/screenshots/debug_card_aktivitas.png', fullPage: true });
  await browser.close();
})();
