const { chromium, devices } = require('playwright');
const path = require('path');
const fs = require('fs');

const screenshotDir = path.join(__dirname, 'simulasi_screenshots');
const statePath = path.join(__dirname, 'auth_state_henri.json');

(async () => {
  console.log('=== MENGERJAKAN SOAL UJIAN DI KELAS BARU QA TRAINER (PREVIEW MODE) ===');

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

  // Inject anti-banner PWA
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
  console.log('1. Membuka URL Pratinjau Ujian Baru:', previewUrl);
  await page.goto(previewUrl, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000);

  await page.screenshot({ path: path.join(screenshotDir, '70_custom_exam_preview_landing.png') });

  const landingInfo = await page.evaluate(() => document.body.innerText.slice(0, 500));
  console.log('Landing Info:\n', landingInfo);

  // Klik tombol Mulai
  const startBtn = page.locator('button:has-text("Mulai"), button:has-text("Kerjakan")').first();
  if (await startBtn.isVisible().catch(() => false)) {
    console.log('2. Klik tombol Mulai...');
    await startBtn.click({ force: true });
    await page.waitForTimeout(2500);

    await page.screenshot({ path: path.join(screenshotDir, '71_custom_soal_1_pg.png'), fullPage: true });

    // SOAL 1: Pilih Opsi B (Reset Perangkat)
    console.log('3. Mengerjakan Soal 1 (Pilihan Ganda)...');
    const optB = page.locator('button, div, label').filter({ hasText: /Melepas ikatan sesi/i }).first();
    if (await optB.isVisible().catch(() => false)) {
      await optB.click({ force: true });
      console.log('Opsi B (Kunci Benar) dipilih!');
    }
    await page.waitForTimeout(1000);

    // Klik Berikutnya
    console.log('4. Klik tombol Berikutnya...');
    const nextBtn = page.locator('button:has-text("Berikutnya")').first();
    if (await nextBtn.isVisible().catch(() => false)) {
      await nextBtn.click({ force: true });
      await page.waitForTimeout(2000);
      await page.screenshot({ path: path.join(screenshotDir, '72_custom_soal_2_uraian.png'), fullPage: true });
    }

    // SOAL 2: Tulis Jawaban
    console.log('5. Mengerjakan Soal 2 (Uraian/Studi Kasus)...');
    const textarea = page.locator('textarea, div[contenteditable="true"]').first();
    if (await textarea.isVisible().catch(() => false)) {
      await textarea.click({ force: true });
      await textarea.fill('Sistem arsitektur BelajarPlus menggunakan client-side countdown timer di browser. Jika HP mati atau aplikasi diminimalkan, OS membekukan timer JS. Solusi pemulihan 4 langkah: 1. Tambah Waktu Ujian, 2. Buka Ulang (Reopen), 3. Reset Perangkat, 4. Siswa buka dari HP lama dan kirim ulang.');
      await page.waitForTimeout(1000);
    }

    // Buka Halaman Tinjau
    console.log('6. Buka Halaman Tinjau...');
    const reviewBtn = page.locator('button:has-text("Ke halaman tinjau"), button:has-text("Tinjau")').first();
    if (await reviewBtn.isVisible().catch(() => false)) {
      await reviewBtn.click({ force: true });
      await page.waitForTimeout(2000);
      await page.screenshot({ path: path.join(screenshotDir, '73_custom_halaman_tinjau.png'), fullPage: true });

      const reviewState = await page.evaluate(() => {
        return {
          text: document.body.innerText.slice(0, 400)
        };
      });
      console.log('Hasil Halaman Tinjau:\n', reviewState.text);
    }
  }

  await browser.close();
})();
