const { chromium } = require('playwright');
const path = require('path');

(async () => {
  console.log('=== MEMATIKAN ATUR WAKTU MULAI AGAR LANGSUNG BISA DIKERJAKAN ===');

  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const context = await browser.newContext({
    storageState: path.join(__dirname, 'auth_state_henri.json'),
    viewport: { width: 1366, height: 768 }
  });
  const page = await context.newPage();

  const exerciseUrl = 'https://belajarplus.com/admin/exercises/56f4ba32-e7ec-4140-adbc-f492656d7abb?from=&fromClass=';
  await page.goto(exerciseUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Uncheck "Atur waktu mulai"
  const waktuMulaiCheck = page.locator('label, div').filter({ hasText: /Atur waktu mulai/i }).locator('input[type="checkbox"]').first();
  if (await waktuMulaiCheck.isVisible().catch(() => false)) {
    const isChecked = await waktuMulaiCheck.isChecked();
    if (isChecked) {
      await waktuMulaiCheck.uncheck();
      console.log('Checkbox Atur waktu mulai berhasil dimatikan!');
    }
  }

  // Klik Simpan pengaturan
  const saveSettingBtn = page.locator('button:has-text("Simpan pengaturan")').first();
  if (await saveSettingBtn.isVisible().catch(() => false)) {
    await saveSettingBtn.click();
    await page.waitForTimeout(1500);
  }

  // Klik Simpan semua
  const saveAllBtn = page.locator('button:has-text("Simpan semua")').first();
  if (await saveAllBtn.isVisible().catch(() => false)) {
    await saveAllBtn.click();
    await page.waitForTimeout(2000);
  }

  console.log('Pengaturan tersimpan bebas waktu!');
  await browser.close();
})();
