const { chromium } = require('playwright');
const path = require('path');

(async () => {
  console.log('=== MEMBUAT KELAS KHUSUS QA TRAINER (REVISI SELECTOR) ===');

  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const context = await browser.newContext({
    storageState: path.join(__dirname, 'auth_state_henri.json'),
    viewport: { width: 1366, height: 768 }
  });
  const page = await context.newPage();

  await page.goto('https://belajarplus.com/admin/classes', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Klik Buat Kelas Sekolah
  console.log('1. Buka modal...');
  await page.locator('button:has-text("Buat Kelas Sekolah")').first().click();
  await page.waitForTimeout(1500);

  // Klik Pilih Siswa
  console.log('2. Pilih mode Pilih Siswa...');
  await page.locator('[role="dialog"]').getByText('Pilih Siswa').click();
  await page.waitForTimeout(1000);

  // Isi Nama Kelas
  const className = 'SIMULASI QA KHUSUS TRAINER (PATCH 24 NOV)';
  console.log(`3. Isi Nama Kelas: ${className}`);
  const nameInput = page.locator('[role="dialog"]').locator('input[placeholder*="Persiapan"]');
  await nameInput.fill(className);
  await page.waitForTimeout(500);

  // Pilih Guru Pengampu
  console.log('4. Pilih Guru Pengampu...');
  const dialogSelects = await page.locator('[role="dialog"] select').all();
  console.log(`Ditemukan ${dialogSelects.length} select di dalam dialog`);
  for (let s of dialogSelects) {
    const text = await s.innerText();
    if (text.includes('Pilih guru') || text.includes('Guru Trainer')) {
      console.log('Memilih Guru Trainer...');
      await s.selectOption({ label: 'Guru Trainer' });
      break;
    }
  }
  await page.waitForTimeout(500);

  // Ambil screenshot form valid
  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'create_class_filled_v2.png') });

  // Cek apakah tombol Buat Kelas aktif
  const submitBtn = page.locator('[role="dialog"] button:has-text("Buat Kelas")');
  const isDisabled = await submitBtn.isDisabled();
  console.log('Apakah tombol Buat Kelas disabled:', isDisabled);

  if (!isDisabled) {
    console.log('5. Klik tombol Buat Kelas...');
    await submitBtn.click();
    await page.waitForTimeout(4000);
    console.log('URL setelah submit:', page.url());
    await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'after_create_class_v2.png') });
  }

  await browser.close();
})();
