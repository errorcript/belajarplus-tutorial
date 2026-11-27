const { chromium, devices } = require('playwright');
const path = require('path');
const fs = require('fs');

const screenshotDir = path.join(__dirname, 'simulasi_screenshots');
const statePath = path.join(__dirname, 'auth_state_henri.json');

(async () => {
  console.log('=== EKSEKUSI PENUH PENGERJAAN UJIAN KELAS BARU (IPHONE VIEWPORT) ===');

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

  // Inject anti-banner PWA & bottom bar pengganggu
  await page.addInitScript(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .fixed.inset-x-3.bottom-20, 
      nav[aria-label="Pintasan navigasi"] {
        display: none !important;
        pointer-events: none !important;
      }
    `;
    document.head.appendChild(style);
  });

  const previewUrl = 'https://belajarplus.com/preview/56f4ba32-e7ec-4140-adbc-f492656d7abb?class=ce705e2d-a972-40b8-9f93-3b723f9fd046';
  console.log('1. Membuka URL Ujian:', previewUrl);
  await page.goto(previewUrl, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000);

  await page.screenshot({ path: path.join(screenshotDir, '80_exam_ready_unlocked.png') });

  // Scroll & Klik tombol Mulai
  console.log('2. Menekan tombol Mulai...');
  const startBtn = page.locator('button:has-text("Mulai")').first();
  await startBtn.click({ force: true });
  await page.waitForTimeout(3000);

  await page.screenshot({ path: path.join(screenshotDir, '81_soal_1_pilihan_ganda.png'), fullPage: true });

  // Jawab Soal 1: Klik Opsi B
  console.log('3. Memilih Opsi B pada Soal 1...');
  const optB = page.locator('button, div, label').filter({ hasText: /Melepas ikatan sesi/i }).first();
  if (await optB.isVisible().catch(() => false)) {
    await optB.click({ force: true });
  } else {
    const radios = await page.locator('[role="radio"], button:has-text("B")').all();
    if (radios.length > 1) await radios[1].click({ force: true });
  }
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(screenshotDir, '82_soal_1_opsi_b_terpilih.png') });

  // Klik Berikutnya
  console.log('4. Mengetuk tombol Berikutnya...');
  const nextBtn = page.locator('button:has-text("Berikutnya")').first();
  await nextBtn.click({ force: true });
  await page.waitForTimeout(2000);

  await page.screenshot({ path: path.join(screenshotDir, '83_soal_2_uraian.png'), fullPage: true });

  // Jawab Soal 2: Esai / Uraian
  console.log('5. Mengisi jawaban Soal 2 (Esai)...');
  const textarea = page.locator('textarea, div[contenteditable="true"]').first();
  if (await textarea.isVisible().catch(() => false)) {
    await textarea.click({ force: true });
    await textarea.fill('Arsitektur client-side timer BelajarPlus berjalan di browser HP siswa. Jika HP mati atau aplikasi diminimalkan, OS membekukan timer JS. Prosedur pemulihan 4 langkah: 1. Tambah Waktu Ujian, 2. Buka Ulang (Reopen), 3. Reset Perangkat, 4. Siswa buka dari HP lama dan kirim ulang.');
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(screenshotDir, '84_soal_2_esai_terisi.png') });
  }

  // Klik Ke halaman tinjau
  console.log('6. Mengetuk tombol Ke halaman tinjau...');
  const reviewBtn = page.locator('button:has-text("Ke halaman tinjau"), button:has-text("Tinjau")').first();
  await reviewBtn.click({ force: true });
  await page.waitForTimeout(2000);

  await page.screenshot({ path: path.join(screenshotDir, '85_halaman_tinjau_sukses.png'), fullPage: true });

  const finalReviewText = await page.evaluate(() => document.body.innerText.slice(0, 400));
  console.log('Teks Halaman Tinjau:\n', finalReviewText);

  // Klik Selesai Pratinjau
  console.log('7. Klik Selesai Pratinjau...');
  const finishBtn = page.locator('button:has-text("Selesai")').last();
  if (await finishBtn.isVisible().catch(() => false)) {
    await finishBtn.click({ force: true });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: path.join(screenshotDir, '86_selesai_pratinjau.png'), fullPage: true });
  }

  console.log('=== PENGERJAAN UJIAN BERHASIL 100% ===');
  await browser.close();
})();
