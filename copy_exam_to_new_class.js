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

  // Buka kelas SIMULASI ASAS SE JATENG
  const sourceClassId = 'b0af7119-15a1-434d-bac5-17ebf77f0459';
  console.log('1. Buka kelas sumber SIMULASI ASAS SE JATENG...');
  await page.goto(`https://belajarplus.com/admin/classes/${sourceClassId}?tab=aktivitas`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Klik tombol "Salin ke Kelas Lain"
  console.log('2. Klik tombol Salin ke Kelas Lain...');
  const copyBtn = page.locator('button:has-text("Salin ke Kelas Lain")').first();
  await copyBtn.click();
  await page.waitForTimeout(2000);

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'modal_salin_ke_kelas_lain.png') });

  // Inspeksi modal salin ke kelas lain
  const modalContent = await page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]') || document.body;
    return {
      text: dialog.innerText.slice(0, 600),
      buttons: Array.from(dialog.querySelectorAll('button')).map(b => b.innerText.trim()).filter(Boolean),
      options: Array.from(dialog.querySelectorAll('option, label, [role="option"]')).map(o => o.innerText.trim()).filter(Boolean)
    };
  });
  console.log('Modal Salin ke Kelas Lain:\n', JSON.stringify(modalContent, null, 2));

  // Pilih kelas target: "SIMULASI QA KHUSUS TRAINER (PATCH 24 NOV)"
  const targetClassOption = page.locator('[role="dialog"]').locator('text="SIMULASI QA KHUSUS TRAINER"').first();
  if (await targetClassOption.isVisible().catch(() => false)) {
    console.log('Memilih kelas target SIMULASI QA KHUSUS TRAINER...');
    await targetClassOption.click();
    await page.waitForTimeout(500);
  } else {
    // Cek dropdown select
    const select = page.locator('[role="dialog"] select').first();
    if (await select.isVisible().catch(() => false)) {
      const opts = await select.locator('option').allInnerTexts();
      console.log('Opsi kelas di select:', opts);
      const targetIdx = opts.findIndex(t => t.includes('SIMULASI QA KHUSUS TRAINER'));
      if (targetIdx !== -1) {
        await select.selectOption({ index: targetIdx });
      }
    }
  }

  // Klik tombol konfirmasi Salin
  const confirmBtn = page.locator('[role="dialog"] button:has-text("Salin"), [role="dialog"] button:has-text("Simpan")').first();
  if (await confirmBtn.isVisible().catch(() => false)) {
    console.log('Klik tombol konfirmasi Salin...');
    await confirmBtn.click();
    await page.waitForTimeout(3000);
  }

  // Sekarang buka kelas target baru: ce705e2d-a972-40b8-9f93-3b723f9fd046
  const newClassId = 'ce705e2d-a972-40b8-9f93-3b723f9fd046';
  console.log('3. Buka kelas target baru...');
  await page.goto(`https://belajarplus.com/admin/classes/${newClassId}?tab=aktivitas`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'new_class_with_copied_exam.png'), fullPage: true });

  const newActivities = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.border, .card, [role="article"]')).map(el => el.innerText.trim()).filter(Boolean);
  });
  console.log('Aktivitas di kelas baru:', newActivities);

  await browser.close();
})();
