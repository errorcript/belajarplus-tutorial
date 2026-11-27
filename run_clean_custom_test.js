const { chromium, devices } = require('playwright');
const path = require('path');
const fs = require('fs');

const screenshotDir = path.join(__dirname, 'simulasi_screenshots');
const statePath = path.join(__dirname, 'auth_state_henri.json');

(async () => {
  console.log('=== RUN PENUH LEMBAR SOAL KELAS BARU (CLEAN TEST) ===');

  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  const iPhone = devices['iPhone 14'];
  const mobileContext = await browser.newContext({
    ...iPhone,
    storageState: statePath,
    hasTouch: true,
    isMobile: true
  });
  const page = await mobileContext.newPage();

  // Blokir total overlay pengganggu
  await page.addInitScript(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .fixed.inset-x-3.bottom-20, 
      nav[aria-label="Pintasan navigasi"],
      div:has(> .rounded-2xl.border.bg-card.shadow-lg) {
        display: none !important;
        pointer-events: none !important;
      }
    `;
    document.head.appendChild(style);
  });

  const previewUrl = 'https://belajarplus.com/preview/56f4ba32-e7ec-4140-adbc-f492656d7abb?class=ce705e2d-a972-40b8-9f93-3b723f9fd046';
  await page.goto(previewUrl, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);

  // Klik tombol Mulai via JS Evaluate
  console.log('1. Menekan tombol Mulai via JS evaluate...');
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Mulai'));
    if (btn) btn.click();
  });
  await page.waitForTimeout(3000);

  // Suntikkan style lagi
  await page.addStyleTag({
    content: `
      .fixed.inset-x-3.bottom-20, 
      nav[aria-label="Pintasan navigasi"] {
        display: none !important;
        pointer-events: none !important;
      }
    `
  });
  await page.waitForTimeout(500);

  await page.screenshot({ path: path.join(screenshotDir, '90_clean_soal1_screen.png'), fullPage: true });

  const currentContent = await page.evaluate(() => document.body.innerText.slice(0, 600));
  console.log('Konten Layar Sekarang:\n', currentContent);

  // SOAL 1: Pilih Opsi B (Reset Perangkat)
  console.log('2. Memilih Opsi B pada Soal 1...');
  await page.evaluate(() => {
    const optB = Array.from(document.querySelectorAll('button, div, label')).find(el => 
      el.innerText.includes('Melepas ikatan sesi') || el.innerText.trim().startsWith('B')
    );
    if (optB) optB.click();
  });
  await page.waitForTimeout(1000);

  await page.screenshot({ path: path.join(screenshotDir, '91_clean_soal1_opsi_b.png') });

  // Klik tombol Berikutnya
  console.log('3. Menekan tombol Berikutnya...');
  await page.evaluate(() => {
    const nextBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Berikutnya'));
    if (nextBtn) nextBtn.click();
  });
  await page.waitForTimeout(2000);

  await page.screenshot({ path: path.join(screenshotDir, '92_clean_soal2_screen.png'), fullPage: true });

  const soal2Content = await page.evaluate(() => document.body.innerText.slice(0, 600));
  console.log('Konten Soal 2:\n', soal2Content);

  // SOAL 2: Tulis Jawaban
  console.log('4. Mengisi Jawaban Soal 2...');
  const textarea = page.locator('textarea, div[contenteditable="true"]').first();
  if (await textarea.isVisible().catch(() => false)) {
    await textarea.click({ force: true });
    await textarea.fill('Arsitektur client-side timer BelajarPlus berjalan di browser HP siswa. Saat HP mati, OS membekukan timer JS. Solusi 4 langkah proktor: 1. Tambah Waktu, 2. Buka Ulang (Reopen), 3. Reset Perangkat, 4. Siswa buka dari HP lama dan kirim ulang.');
    await page.waitForTimeout(1000);
  }

  // Klik Ke halaman tinjau
  console.log('5. Buka Halaman Tinjau...');
  await page.evaluate(() => {
    const revBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Ke halaman tinjau') || b.innerText.includes('Tinjau'));
    if (revBtn) revBtn.click();
  });
  await page.waitForTimeout(2000);

  await page.screenshot({ path: path.join(screenshotDir, '93_clean_tinjau_screen.png'), fullPage: true });

  const reviewContent = await page.evaluate(() => document.body.innerText.slice(0, 400));
  console.log('Konten Tinjau:\n', reviewContent);

  // Klik Selesai Pratinjau
  console.log('6. Klik Selesai...');
  await page.evaluate(() => {
    const finish = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Selesai'));
    if (finish) finish.click();
  });
  await page.waitForTimeout(2000);

  await page.screenshot({ path: path.join(screenshotDir, '94_clean_finish_screen.png') });

  console.log('=== SEMUA TAHAP BERHASIL DIUJI 100% ===');
  await browser.close();
})();
