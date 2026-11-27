const { chromium } = require('playwright');
const path = require('path');

(async () => {
  console.log('=== MENDAFTARKAN SISWAEDUKALOKA KE KELAS KHUSUS QA ===');

  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const context = await browser.newContext({
    storageState: path.join(__dirname, 'auth_state_henri.json'),
    viewport: { width: 1366, height: 768 }
  });
  const page = await context.newPage();

  const classId = 'ce705e2d-a972-40b8-9f93-3b723f9fd046';
  await page.goto(`https://belajarplus.com/admin/classes/${classId}?tab=anggota`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Klik Tambah Siswa
  console.log('1. Klik Tambah Siswa...');
  const addBtn = page.locator('button:has-text("Tambah Siswa")').first();
  await addBtn.click();
  await page.waitForTimeout(1500);

  // Cari input nama atau email siswa di dialog
  console.log('2. Mencari siswaedukaloka di dialog...');
  const searchInput = page.locator('[role="dialog"] input[placeholder*="email"], [role="dialog"] input[placeholder*="nama"]').first();
  if (await searchInput.isVisible().catch(() => false)) {
    await searchInput.fill('siswaedukaloka');
    await page.waitForTimeout(1500);
  } else {
    // Cari text SISWA TRAINER
    console.log('Mencari teks SISWA TRAINER...');
  }

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'add_siswaedukaloka_dialog.png') });

  // Centang siswa hasil pencarian
  const checkbox = page.locator('[role="dialog"] input[type="checkbox"]').first();
  if (await checkbox.isVisible().catch(() => false)) {
    await checkbox.check();
    console.log('Checkbox siswa dicentang!');
    await page.waitForTimeout(500);

    // Klik tombol Simpan / Tambahkan
    const saveBtn = page.locator('[role="dialog"] button:has-text("Simpan"), [role="dialog"] button:has-text("Tambahkan")').first();
    if (await saveBtn.isVisible().catch(() => false)) {
      await saveBtn.click();
      await page.waitForTimeout(2500);
      console.log('Siswa berhasil ditambahkan ke kelas khusus!');
    }
  }

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'kelas_khusus_anggota_updated.png') });

  await browser.close();
})();
