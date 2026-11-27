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

  const exerciseUrl = 'https://belajarplus.com/admin/exercises/56f4ba32-e7ec-4140-adbc-f492656d7abb?from=&fromClass=';
  await page.goto(exerciseUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Klik Ambil dari Bank Soal
  console.log('1. Klik Ambil dari Bank Soal...');
  await page.locator('button:has-text("Ambil dari Bank Soal")').first().click();
  await page.waitForTimeout(2000);

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'modal_bank_soal.png') });

  // Cek isi modal bank soal
  const bankInfo = await page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]') || document.body;
    return {
      text: dialog.innerText.slice(0, 600),
      checkboxes: Array.from(dialog.querySelectorAll('input[type="checkbox"]')).length,
      buttons: Array.from(dialog.querySelectorAll('button')).map(b => b.innerText.trim()).filter(Boolean)
    };
  });
  console.log('Bank Soal Info:\n', JSON.stringify(bankInfo, null, 2));

  // Jika ada checkbox soal, centang 5-8 butir
  const checkboxes = await page.locator('[role="dialog"] input[type="checkbox"]').all();
  console.log(`Ditemukan ${checkboxes.length} checkbox di Bank Soal`);
  for (let i = 0; i < Math.min(checkboxes.length, 6); i++) {
    await checkboxes[i].check().catch(() => null);
  }
  await page.waitForTimeout(500);

  // Klik tombol Tambahkan / Simpan di modal bank soal
  const addBtn = page.locator('[role="dialog"] button:has-text("Tambahkan"), [role="dialog"] button:has-text("Pilih"), [role="dialog"] button:has-text("Gunakan")').first();
  if (await addBtn.isVisible().catch(() => false)) {
    console.log('Klik tombol konfirmasi tambah soal...');
    await addBtn.click();
    await page.waitForTimeout(3000);
  }

  // Klik Simpan semua
  console.log('Klik Simpan semua...');
  const saveAllBtn = page.locator('button:has-text("Simpan semua")').first();
  if (await saveAllBtn.isVisible().catch(() => false)) {
    await saveAllBtn.click();
    await page.waitForTimeout(2000);
  }

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'after_add_questions.png') });

  await browser.close();
})();
