const { chromium } = require('playwright');
const path = require('path');

(async () => {
  console.log('=== AKTIFKAN BOBOT & KKM UNTUK UJI KASUS KHANSA ===');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const context = await browser.newContext({
    storageState: path.join(__dirname, 'auth_state_henri.json'),
    viewport: { width: 1366, height: 768 }
  });
  const page = await context.newPage();

  await page.goto('https://belajarplus.com/admin/classes/ce705e2d-a972-40b8-9f93-3b723f9fd046?tab=hasil', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Klik tombol Buka pada Atur Bobot & KKM
  const bobotBtn = page.locator('button:has-text("Buka"), a:has-text("Buka")').first();
  await bobotBtn.click();
  await page.waitForTimeout(1000);

  // Centang checkbox "Masuk nilai"
  const masukNilaiCheck = page.locator('input[type="checkbox"]').first();
  if (await masukNilaiCheck.isVisible()) {
    if (!await masukNilaiCheck.isChecked()) {
      await masukNilaiCheck.check();
      console.log('Checkbox Masuk Nilai dicentang!');
    }
  }

  // Isi KKM: 75
  const kkmInput = page.locator('input[placeholder*="KKM"], input[type="number"]').first();
  if (await kkmInput.isVisible()) {
    await kkmInput.fill('75');
    console.log('KKM diisi 75');
  }

  // Klik Simpan Pengaturan
  const saveBtn = page.locator('button:has-text("Simpan Pengaturan")').first();
  if (await saveBtn.isVisible()) {
    await saveBtn.click();
    console.log('Klik Simpan Pengaturan...');
    await page.waitForTimeout(2000);
  }

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'uji_khansa_henri', '09_bobot_tersimpan.png'), fullPage: true });
  console.log('Pengaturan Bobot & KKM berhasil disimpan!');

  await browser.close();
})();
