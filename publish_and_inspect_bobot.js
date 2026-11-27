const { chromium } = require('playwright');
const path = require('path');

(async () => {
  console.log('=== PUBLISH EXAM & INSPECT BOBOT & KKM ===');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const context = await browser.newContext({
    storageState: path.join(__dirname, 'auth_state_henri.json'),
    viewport: { width: 1366, height: 768 }
  });
  const page = await context.newPage();

  // 1. Buka Tab Hasil Belajar untuk cek Atur Bobot & KKM
  await page.goto('https://belajarplus.com/admin/classes/ce705e2d-a972-40b8-9f93-3b723f9fd046?tab=hasil', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Klik tombol Buka pada Atur Bobot & KKM
  const bobotBtn = page.locator('button:has-text("Buka"), a:has-text("Buka")').first();
  if (await bobotBtn.isVisible().catch(() => false)) {
    console.log('Membuka modal Atur Bobot & KKM...');
    await bobotBtn.click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'uji_khansa_henri', '07_modal_atur_bobot_kkm.png'), fullPage: true });

    const bobotModalText = await page.evaluate(() => {
      const modal = document.querySelector('[role="dialog"]');
      return modal ? modal.innerText : document.body.innerText;
    });
    console.log('Modal Bobot & KKM Text:\n', bobotModalText);
  }

  // 2. Buka Tab Aktivitas Belajar untuk Publish Ujian
  await page.goto('https://belajarplus.com/admin/classes/ce705e2d-a972-40b8-9f93-3b723f9fd046?tab=aktivitas', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Cari tombol menu pada card SIMULASI ASAS QA TRAINER
  const menuBtn = page.locator('button[aria-haspopup="menu"], button:has-text("⋮"), button:has-text("...")').first();
  if (await menuBtn.isVisible().catch(() => false)) {
    console.log('Membuka menu dropdown aktivitas...');
    await menuBtn.click();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'uji_khansa_henri', '08_menu_aktivitas.png') });
  }

  // Cek apakah ada tombol "Terbitkan" atau "Tugaskan"
  const publishBtn = page.locator('button:has-text("Terbitkan"), [role="menuitem"]:has-text("Terbitkan")').first();
  if (await publishBtn.isVisible().catch(() => false)) {
    console.log('Klik Terbitkan...');
    await publishBtn.click();
    await page.waitForTimeout(2000);
  }

  await browser.close();
})();
