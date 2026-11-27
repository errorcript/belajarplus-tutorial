const { chromium } = require('playwright');
const path = require('path');

(async () => {
  console.log('=== MENETAPKAN SUMBER BELAJAR DI KELAS QA TRAINER (HENRI) ===');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const ctx = await browser.newContext({ storageState: path.resolve('auth_state_henri.json') });
  const page = await ctx.newPage();

  const classSumberUrl = 'https://belajarplus.com/admin/classes/ce705e2d-a972-40b8-9f93-3b723f9fd046?tab=sumber';
  console.log('Buka tab sumber belajar kelas admin:', classSumberUrl);
  await page.goto(classSumberUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);

  const text = await page.evaluate(() => document.body.innerText.slice(0, 1000));
  console.log('Teks Tab Sumber Admin:\n', text);

  // Cari tombol Tambah Sumber Belajar / Pilih Buku
  const btnTambah = page.locator('button:has-text("Tambah"), button:has-text("Pilih Buku"), button:has-text("Sumber Belajar")').first();
  if (await btnTambah.isVisible()) {
    console.log('Klik Tambah Sumber Belajar...');
    await btnTambah.click();
    await page.waitForTimeout(2000);

    // Ambil daftar buku yang tersedia
    const books = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('[role="dialog"] button, [role="dialog"] div, .modal button')).map(b => b.innerText.trim()).filter(t => t.length > 0 && t.length < 50);
    });
    console.log('Buku di modal:', books);

    // Pilih buku pertama
    const firstBook = page.locator('[role="dialog"] button:has-text("Pilih"), [role="dialog"] button:has-text("Gunakan"), [role="dialog"] input[type="checkbox"]').first();
    if (await firstBook.isVisible()) {
      await firstBook.click();
      await page.waitForTimeout(1000);
      const simpanBtn = page.locator('[role="dialog"] button:has-text("Simpan"), [role="dialog"] button:has-text("Tambah")').first();
      if (await simpanBtn.isVisible()) {
        await simpanBtn.click();
        await page.waitForTimeout(3000);
        console.log('✓ Buku sumber belajar berhasil ditambahkan ke kelas!');
      }
    }
  }

  await page.screenshot({ path: 'output_pdf/STRESS_TEST_300_SISWA_ASAS/screenshots/admin_tab_sumber_added.png' });
  await browser.close();
})();
