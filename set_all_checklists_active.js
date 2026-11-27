const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const STATE_HENRI = path.resolve('auth_state_henri.json');
const EXERCISE_ID = '56f4ba32-e7ec-4140-adbc-f492656d7abb';
const SCREENSHOT_DIR = path.resolve('output_pdf/STRESS_TEST_300_SISWA_ASAS/screenshots');

(async () => {
  console.log('=== CENTANG SEMUA CHECKLIST (ACAK SOAL, ACAK PILIHAN, UJIAN SERENTAK) ===');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const context = await browser.newContext({
    storageState: STATE_HENRI,
    viewport: { width: 1366, height: 768 }
  });
  const page = await context.newPage();

  const url = `https://belajarplus.com/admin/exercises/${EXERCISE_ID}`;
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // 1. Acak urutan soal
  const acakSoal = page.locator('label:has-text("Acak urutan soal") input[type="checkbox"]').first();
  if (await acakSoal.isVisible() && !(await acakSoal.isChecked())) {
    await acakSoal.check({ force: true });
    console.log('✓ Acak urutan soal dicentang');
  }

  // 2. Acak urutan pilihan jawaban
  const acakOpsi = page.locator('label:has-text("Acak urutan pilihan jawaban") input[type="checkbox"]').first();
  if (await acakOpsi.isVisible() && !(await acakOpsi.isChecked())) {
    await acakOpsi.check({ force: true });
    console.log('✓ Acak urutan pilihan jawaban dicentang');
  }

  // 3. Ujian serentak (latar belakang)
  const ujianSerentak = page.locator('label:has-text("Ujian serentak") input[type="checkbox"]').first();
  if (await ujianSerentak.isVisible() && !(await ujianSerentak.isChecked())) {
    await ujianSerentak.check({ force: true });
    console.log('✓ Ujian serentak dicentang');
  }

  // Klik Simpan
  const saveBtn = page.locator('button:has-text("Simpan pengaturan"), button:has-text("Simpan")').first();
  if (await saveBtn.isVisible()) {
    await saveBtn.click({ force: true });
    console.log('✓ Simpan Pengaturan diklik');
    await page.waitForTimeout(3000);
  }

  // Capture screenshot final checklist
  const ssFile = path.join(SCREENSHOT_DIR, '01_pengaturan_mode_ujian_full_checklist.png');
  await page.screenshot({ path: ssFile, fullPage: true });
  console.log('✓ Screenshot tersimpan ke:', ssFile);

  await browser.close();
  console.log('=== SEMUA CHECKLIST AKTIF & TERSIMPAN! ===');
})();
