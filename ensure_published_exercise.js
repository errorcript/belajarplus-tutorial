const { chromium } = require('playwright');
const path = require('path');

(async () => {
  console.log('=== MEMASTIKAN AKTIVITAS DITERBITKAN DI KELAS ===');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const context = await browser.newContext({
    storageState: path.join(__dirname, 'auth_state_henri.json'),
    viewport: { width: 1366, height: 768 }
  });
  const page = await context.newPage();

  await page.goto('https://belajarplus.com/admin/classes/ce705e2d-a972-40b8-9f93-3b723f9fd046?tab=aktivitas', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Ambil semua button di card aktivitas
  const buttons = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('button, a')).map(b => ({
      text: b.innerText.trim(),
      className: b.className
    })).filter(x => x.text.length > 0 && x.text.length < 50);
  });
  console.log('Buttons on Aktivitas tab:\n', JSON.stringify(buttons, null, 2));

  // Klik tombol titik tiga / opsi menu
  const menuButtons = await page.locator('button:has-text("⋮"), button:has-text("..."), button[aria-haspopup="menu"]').all();
  console.log(`Ditemukan ${menuButtons.length} menu buttons`);
  for (let mb of menuButtons) {
    if (await mb.isVisible()) {
      await mb.click();
      await page.waitForTimeout(500);
      const menuItems = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('[role="menuitem"], [role="option"], button')).map(el => el.innerText.trim()).filter(t => t.length > 0 && t.length < 30);
      });
      console.log('Menu items found:\n', menuItems);

      // Cari Terbitkan / Publikasikan / Aktifkan
      const publishItem = page.locator('button[role="radio"]:has-text("Terbit")').first();
      if (await publishItem.isVisible().catch(() => false)) {
        console.log('Klik menu item TERBIT (force)...');
        await publishItem.click({ force: true });
        await page.waitForTimeout(2000);
        console.log('Berhasil diubah menjadi TERBIT!');
        break;
      }
    }
  }

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'uji_khansa_henri', '10_after_publish_attempt.png'), fullPage: true });
  await browser.close();
})();
