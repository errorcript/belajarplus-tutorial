const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const STATE_HENRI = path.resolve('auth_state_henri.json');
const CLASS_ID = 'ce705e2d-a972-40b8-9f93-3b723f9fd046';
const EXERCISE_ID = '56f4ba32-e7ec-4140-adbc-f492656d7abb';
const SCREENSHOT_DIR = path.resolve('output_pdf/STRESS_TEST_300_SISWA_ASAS/screenshots');

(async () => {
  console.log('=== VERIFIKASI PENGATURAN ASESMEN (FULL CHECKLIST MODE STANDAR) ===');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const context = await browser.newContext({
    storageState: STATE_HENRI,
    viewport: { width: 1366, height: 768 }
  });
  const page = await context.newPage();

  // Buka tab aktivitas kelas
  await page.goto(`https://belajarplus.com/admin/classes/${CLASS_ID}?tab=aktivitas`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Klik tombol Edit / Pengaturan pada card aktivitas
  const editBtn = page.locator('button:has-text("Edit"), button:has-text("Ubah"), a:has-text("Edit")').first();
  if (await editBtn.isVisible()) {
    console.log('Mengklik tombol Edit Aktivitas...');
    await editBtn.click();
    await page.waitForTimeout(2500);
  } else {
    // Navigasi langsung ke halaman pengaturan aktivitas
    console.log('Navigasi langsung ke editor pengaturan asesmen...');
    await page.goto(`https://belajarplus.com/admin/classes/${CLASS_ID}/exercises/${EXERCISE_ID}/edit`, { waitUntil: 'domcontentloaded' }).catch(() => {});
    await page.waitForTimeout(2500);
  }

  // Cek apakah ada switch atau checkbox untuk: Acak Soal, Acak Pilihan Ganda, Mode Ujian
  const checkboxes = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('input[type="checkbox"], [role="switch"]')).map(el => ({
      id: el.id,
      name: el.name,
      checked: el.checked || el.getAttribute('aria-checked') === 'true',
      label: el.closest('label')?.innerText?.trim() || el.parentElement?.innerText?.trim()
    }));
  });
  console.log('Pengaturan ditemukan:\n', JSON.stringify(checkboxes, null, 2));

  // Ambil screenshot pengaturan asesmen
  const ssSettings = path.join(SCREENSHOT_DIR, '01_pengaturan_mode_ujian_full_checklist.png');
  await page.screenshot({ path: ssSettings, fullPage: true });
  console.log('✓ Screenshot pengaturan disimpan:', ssSettings);

  await browser.close();
  console.log('=== VERIFIKASI PENGATURAN SELESAI ===');
})();
