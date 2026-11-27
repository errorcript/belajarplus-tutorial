const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const STATE_HENRI = path.resolve('auth_state_henri.json');
const EXERCISE_ID = '56f4ba32-e7ec-4140-adbc-f492656d7abb';
const SCREENSHOT_DIR = path.resolve('output_pdf/STRESS_TEST_300_SISWA_ASAS/screenshots');

(async () => {
  console.log('=== PENGATURAN EXERCISE: MODE STANDAR FULL CHECKLIST ===');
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
  console.log('Membuka:', url);
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);

  // Ambil semua opsi dan checkbox yang ada di halaman
  const options = await page.evaluate(() => {
    const labels = Array.from(document.querySelectorAll('label')).map(l => ({
      text: l.innerText.trim(),
      hasCheckbox: !!l.querySelector('input[type="checkbox"]'),
      isChecked: l.querySelector('input[type="checkbox"]')?.checked || false,
      hasRadio: !!l.querySelector('input[type="radio"]'),
      isRadioChecked: l.querySelector('input[type="radio"]')?.checked || false
    })).filter(x => x.text.length > 0 && x.text.length < 100);
    return labels;
  });
  console.log('Opsi ditemukan:\n', options);

  // 1. Pastikan Mode Ujian Aktif
  const modeUjian = page.locator('label:has-text("Mode Ujian") input[type="checkbox"]').first();
  if (await modeUjian.isVisible()) {
    if (!(await modeUjian.isChecked())) {
      await modeUjian.check({ force: true });
      console.log('✓ Mode Ujian diaktifkan');
      await page.waitForTimeout(1000);
    }
  }

  // 2. Pilih Mode Ujian "Standar" (sesuai request user)
  const radioStandar = page.locator('label:has-text("Standar") input[type="radio"], input[value="standard"], label:has-text("Standar")').first();
  if (await radioStandar.isVisible()) {
    await radioStandar.click({ force: true });
    console.log('✓ Mode Standar dipilih');
    await page.waitForTimeout(1000);
  }

  // 3. Centang Acak Soal jika ada
  const acakSoal = page.locator('label:has-text("Acak soal"), label:has-text("Acak urutan soal") input[type="checkbox"]').first();
  if (await acakSoal.isVisible()) {
    if (!(await acakSoal.isChecked())) {
      await acakSoal.check({ force: true });
      console.log('✓ Acak Soal dicentang');
    }
  }

  // 4. Centang Acak Opsi / Pilihan Ganda jika ada
  const acakOpsi = page.locator('label:has-text("Acak opsi"), label:has-text("Acak pilihan"), label:has-text("Acak jawaban") input[type="checkbox"]').first();
  if (await acakOpsi.isVisible()) {
    if (!(await acakOpsi.isChecked())) {
      await acakOpsi.check({ force: true });
      console.log('✓ Acak Opsi dicentang');
    }
  }

  // 5. Simpan pengaturan jika tombol simpan ada
  const saveBtn = page.locator('button:has-text("Simpan"), button:has-text("Simpan pengaturan")').first();
  if (await saveBtn.isVisible()) {
    await saveBtn.click({ force: true });
    console.log('✓ Mengklik Simpan Pengaturan...');
    await page.waitForTimeout(3000);
  }

  // Ambil screenshot bukti pengaturan
  const ssFile = path.join(SCREENSHOT_DIR, '01_pengaturan_mode_ujian_full_checklist.png');
  await page.screenshot({ path: ssFile, fullPage: true });
  console.log('✓ Screenshot disimpan ke:', ssFile);

  await browser.close();
  console.log('=== PENGATURAN MODE STANDAR FULL CHECKLIST SELESAI ===');
})();
