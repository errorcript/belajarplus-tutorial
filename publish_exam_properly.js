const { chromium } = require('playwright');
const path = require('path');

(async () => {
  console.log('=== MENERBITKAN AKTIVITAS SOAL DI KELAS GURU HENRI ===');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const ctx = await browser.newContext({
    storageState: path.resolve('auth_state_henri.json'),
    viewport: { width: 1366, height: 768 }
  });
  const page = await ctx.newPage();

  const classUrl = 'https://belajarplus.com/admin/classes/ce705e2d-a972-40b8-9f93-3b723f9fd046?tab=aktivitas';
  await page.goto(classUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);

  // Cari card aktivitas
  const card = page.locator('div, li, tr').filter({ hasText: /SIMULASI ASAS QA TRAINER/i }).first();
  console.log('Card aktivitas ditemukan');

  // Cari tombol opsi menu (titik tiga ⋮ atau button dalam card)
  const menuButtons = await page.locator('button').all();
  console.log(`Ditemukan ${menuButtons.length} button`);

  // Cari button yang berada di card aktivitas
  let terbitClicked = false;
  for (const b of menuButtons) {
    const text = await b.innerText().catch(() => '');
    if (text.includes('⋮') || text.includes('...') || text === '' || text.includes('Menu') || text.includes('Opsi')) {
      const isVisible = await b.isVisible().catch(() => false);
      if (isVisible) {
        // Coba klik menu
        await b.click({ force: true }).catch(() => {});
        await page.waitForTimeout(500);

        // Cek apakah ada menu popup yang muncul
        const menuItems = await page.evaluate(() => {
          return Array.from(document.querySelectorAll('[role="menuitem"], [role="option"], button, a')).map(el => el.innerText.trim()).filter(t => t.length > 0 && t.length < 30);
        });

        const hasTerbitkan = menuItems.find(m => /terbit|publikasi|aktif/i.test(m));
        if (hasTerbitkan) {
          console.log('Menu terbit ditemukan:', hasTerbitkan);
          const terbitBtn = page.locator(`[role="menuitem"]:has-text("${hasTerbitkan}"), button:has-text("${hasTerbitkan}"), a:has-text("${hasTerbitkan}")`).first();
          await terbitBtn.click({ force: true });
          console.log('✓ Tombol Terbitkan berhasil diklik!');
          terbitClicked = true;
          await page.waitForTimeout(3000);
          break;
        }
      }
    }
  }

  // Jika belum berhasil via menu titik tiga, cek apakah ada radio button atau toggle Draf/Terbit
  if (!terbitClicked) {
    console.log('Mencoba klik tombol Terbit langsung jika ada radio/toggle...');
    const radioTerbit = page.locator('button[role="radio"]:has-text("Terbit"), [role="radio"]:has-text("Terbit"), button:has-text("Terbitkan")').first();
    if (await radioTerbit.isVisible()) {
      await radioTerbit.click({ force: true });
      console.log('✓ Radio Terbit diklik');
      await page.waitForTimeout(2000);
    }
  }

  // Refresh dan cek teks status
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  const updatedText = await page.evaluate(() => document.body.innerText.slice(0, 1000));
  console.log('Teks setelah reload:\n', updatedText);

  await page.screenshot({ path: 'output_pdf/STRESS_TEST_300_SISWA_ASAS/screenshots/status_aktivitas_terbit.png' });
  await browser.close();
})();
