const { chromium } = require('playwright');
const path = require('path');

(async () => {
  console.log('=== MEMBUAT KELAS KHUSUS QA TRAINER ===');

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
  console.log('1. Membuka modal Buat Kelas Sekolah...');
  await page.locator('button:has-text("Buat Kelas Sekolah")').first().click();
  await page.waitForTimeout(1500);

  // Klik opsi "Pilih Siswa"
  console.log('2. Memilih mode "Pilih Siswa"...');
  await page.locator('text="Pilih Siswa"').click();
  await page.waitForTimeout(1000);

  // Isi Nama Kelas
  const className = 'SIMULASI QA KHUSUS TRAINER (PATCH 24 NOV)';
  console.log(`3. Mengisi Nama Kelas: ${className}`);
  
  // Cari input nama kelas
  const nameInput = page.locator('input[placeholder*="nama"], input[type="text"]').first();
  await nameInput.fill(className);
  await page.waitForTimeout(500);

  // Pilih Guru Pengampu jika ada dropdown
  const guruSelect = page.locator('select').filter({ hasText: /Guru/i }).first();
  if (await guruSelect.isVisible().catch(() => false)) {
    const options = await guruSelect.locator('option').allInnerTexts();
    console.log('Opsi Guru Pengampu:', options);
    if (options.length > 1) {
      await guruSelect.selectOption({ index: 1 });
    }
  } else {
    // Mungkin combobox / select styled
    console.log('Mencari dropdown guru pengampu styled...');
    const guruBtn = page.locator('button:has-text("Pilih guru")').first();
    if (await guruBtn.isVisible().catch(() => false)) {
      await guruBtn.click();
      await page.waitForTimeout(500);
      const firstGuru = page.locator('[role="option"], li').first();
      if (await firstGuru.isVisible().catch(() => false)) {
        await firstGuru.click();
      }
    }
  }

  // Ambil screenshot form sebelum submit
  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'create_class_filled.png') });

  // Klik Buat Kelas
  console.log('4. Klik tombol Buat Kelas...');
  await page.locator('button:has-text("Buat Kelas")').last().click();
  await page.waitForTimeout(4000);

  console.log('URL setelah submit:', page.url());
  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'after_create_class.png') });

  await browser.close();
})();
