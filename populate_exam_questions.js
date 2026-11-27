const { chromium } = require('playwright');
const path = require('path');

(async () => {
  console.log('=== MENGISI SOAL DARI BANK SOAL & MENAMBAHKAN SOAL ESAI KUSTOM ===');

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

  // 1. Klik Ambil dari Bank Soal
  console.log('1. Buka Ambil dari Bank Soal...');
  await page.locator('button:has-text("Ambil dari Bank Soal")').first().click();
  await page.waitForTimeout(2000);

  // Pilih mata pelajaran
  console.log('2. Memilih mata pelajaran di Bank Soal...');
  const mapelSelect = page.locator('select').filter({ hasText: /Pilih mata pelajaran/i }).first();
  const options = await mapelSelect.locator('option').allInnerTexts();
  console.log('Daftar mapel:', options);
  if (options.length > 1) {
    // Pilih mapel ke-2 (misal Bahasa Indonesia atau lainnya)
    await mapelSelect.selectOption({ index: 1 });
    await page.waitForTimeout(1500);
  }

  // Set ambil acak jadi 10
  const randomInput = page.locator('input[type="number"]');
  if (await randomInput.isVisible().catch(() => false)) {
    await randomInput.fill('10');
    await page.waitForTimeout(500);
  }

  // Klik Isi acak
  console.log('3. Klik Isi acak...');
  const fillRandomBtn = page.locator('button:has-text("Isi acak")').first();
  if (await fillRandomBtn.isVisible().catch(() => false)) {
    await fillRandomBtn.click();
    await page.waitForTimeout(2500);
  }

  // Klik Gunakan
  console.log('4. Klik tombol Gunakan...');
  const useBtn = page.locator('button:has-text("Gunakan")').first();
  await useBtn.click();
  await page.waitForTimeout(3000);

  console.log('5. Mengaktifkan Mode Ujian pada Pengaturan Pengerjaan...');
  // Aktifkan checkbox Mode Ujian
  const modeUjianCheckbox = page.locator('label, div').filter({ hasText: /Mode Ujian/i }).locator('input[type="checkbox"]').first();
  if (await modeUjianCheckbox.isVisible().catch(() => false)) {
    const isChecked = await modeUjianCheckbox.isChecked();
    if (!isChecked) {
      await modeUjianCheckbox.check();
      console.log('Mode Ujian berhasil dicentang!');
    }
  }

  // Klik Simpan pengaturan
  const saveSettingBtn = page.locator('button:has-text("Simpan pengaturan")').first();
  if (await saveSettingBtn.isVisible().catch(() => false)) {
    await saveSettingBtn.click();
    await page.waitForTimeout(1500);
  }

  // Klik Simpan semua
  console.log('6. Klik Simpan semua...');
  const saveAllBtn = page.locator('button:has-text("Simpan semua")').first();
  if (await saveAllBtn.isVisible().catch(() => false)) {
    await saveAllBtn.click();
    await page.waitForTimeout(2500);
  }

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'exam_populated_success.png'), fullPage: true });

  // Ambil total soal yang tersimpan
  const finalSummary = await page.evaluate(() => {
    return {
      text: document.body.innerText.slice(0, 500)
    };
  });
  console.log('Ringkasan Asesmen Sekarang:\n', finalSummary.text);

  await browser.close();
})();
