const { chromium } = require('playwright');
const path = require('path');

(async () => {
  console.log('=== SALIN PAKET UJIAN KE KELAS KHUSUS QA TRAINER V2 ===');

  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const context = await browser.newContext({
    storageState: path.join(__dirname, 'auth_state_henri.json'),
    viewport: { width: 1366, height: 768 }
  });
  const page = await context.newPage();

  // Buka kelas sumber SIMULASI ASAS SE JATENG
  const sourceClassId = 'b0af7119-15a1-434d-bac5-17ebf77f0459';
  console.log('1. Buka kelas sumber...');
  await page.goto(`https://belajarplus.com/admin/classes/${sourceClassId}?tab=aktivitas`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Klik tombol "Salin ke Kelas Lain"
  console.log('2. Klik tombol Salin ke Kelas Lain...');
  await page.locator('button:has-text("Salin ke Kelas Lain")').first().click();
  await page.waitForTimeout(2000);

  // Cari input pencarian kelas
  console.log('3. Mencari input "Cari kelas..."');
  const searchClassInput = page.locator('[role="dialog"] input[placeholder*="Cari kelas"]');
  await searchClassInput.fill('SIMULASI QA KHUSUS');
  await page.waitForTimeout(2500);

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'modal_salin_searched.png') });

  // Cari dan centang kelas tujuan
  console.log('4. Memilih kelas tujuan...');
  const targetCheck = page.locator('[role="dialog"]').locator('label, div').filter({ hasText: /SIMULASI QA KHUSUS/i }).locator('input[type="checkbox"]').first();
  if (await targetCheck.isVisible().catch(() => false)) {
    await targetCheck.check();
    console.log('Kelas tujuan berhasil dicentang!');
  } else {
    // Coba klik teksnya langsung
    const targetText = page.locator('[role="dialog"]').locator('text="SIMULASI QA KHUSUS"').first();
    if (await targetText.isVisible().catch(() => false)) {
      await targetText.click();
      console.log('Teks kelas tujuan berhasil diklik!');
    }
  }
  await page.waitForTimeout(1000);

  // Uncheck "Simpan sebagai draf" agar langsung terbit
  const drafCheckbox = page.locator('[role="dialog"] input[type="checkbox"]').filter({ hasText: /draf/i }).first();
  if (await drafCheckbox.isVisible().catch(() => false)) {
    const isChecked = await drafCheckbox.isChecked();
    if (isChecked) await drafCheckbox.uncheck();
  }

  // Klik tombol "Salin 1 aktivitas"
  console.log('5. Klik tombol Salin 1 aktivitas...');
  const submitBtn = page.locator('[role="dialog"] button:has-text("Salin")').first();
  await submitBtn.click();
  await page.waitForTimeout(4000);

  // Buka kelas baru: ce705e2d-a972-40b8-9f93-3b723f9fd046
  const newClassId = 'ce705e2d-a972-40b8-9f93-3b723f9fd046';
  console.log('6. Buka kelas khusus baru...');
  await page.goto(`https://belajarplus.com/admin/classes/${newClassId}?tab=aktivitas`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'kelas_khusus_berhasil_ada_soal.png'), fullPage: true });

  const finalCards = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.border, .card, [role="article"]')).map(el => el.innerText.trim()).filter(Boolean);
  });
  console.log('Aktivitas di Kelas Khusus QA:\n', finalCards);

  // Ambil tombol aksi di aktivitas baru
  const actions = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('a, button')).map(el => ({
      text: el.innerText.trim(),
      href: el.getAttribute('href')
    })).filter(x => x.text.includes('Pratinjau') || x.text.includes('Buka') || x.text.includes('Salin Tautan'));
  });
  console.log('Action links di kelas khusus:\n', actions);

  await browser.close();
})();
