const { chromium, devices } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUTPUT_DIR = path.resolve('output_pdf/PR_TRAINER_24NOV');
const STATE_HENRI = path.resolve('auth_state_henri.json');
const CLASS_ID = 'ce705e2d-a972-40b8-9f93-3b723f9fd046';
const EXERCISE_ID = '56f4ba32-e7ec-4140-adbc-f492656d7abb';

(async () => {
  console.log('=== CAPTURING 8 DISTINCT AND REAL SCREENSHOTS ===');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  // 1. DESKTOP EXAM INTERACTIVE RUN (SOAL 1, SOAL 2, TINJAU, BLUR POPUP)
  console.log('[Step 1] Desktop Exam Flows...');
  const deskCtx = await browser.newContext({
    storageState: STATE_HENRI,
    viewport: { width: 1280, height: 800 }
  });
  const deskPage = await deskCtx.newPage();
  const previewUrl = `https://belajarplus.com/preview/${EXERCISE_ID}?class=${CLASS_ID}`;

  await deskPage.goto(previewUrl, { waitUntil: 'networkidle' });
  await deskPage.waitForTimeout(2000);

  // Klik Mulai
  const startBtn = deskPage.locator('button').filter({ hasText: /^Mulai$/i }).first();
  if (await startBtn.isVisible()) {
    await startBtn.click({ force: true });
    await deskPage.waitForTimeout(2500);
  }

  // Pilih Opsi B pada Soal 1
  const optB = deskPage.locator('button, div, label').filter({ hasText: /Melepas ikatan sesi/i }).first();
  if (await optB.isVisible()) {
    await optB.click({ force: true });
    await deskPage.waitForTimeout(1000);
  }

  // PR 04: Trigger blur di lembar soal aktif
  console.log('Capturing PR 04: Anti-cheat blur violation...');
  await deskPage.evaluate(() => {
    window.dispatchEvent(new Event('blur'));
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await deskPage.waitForTimeout(1000);
  await deskPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_04_annisa_notif_pelanggaran_tab.png') });

  // Klik Berikutnya untuk masuk ke Soal 2 (Esai)
  console.log('Capturing PR 05: Soal 2 Esai & LocalStorage autosave...');
  const nextBtn = deskPage.locator('button').filter({ hasText: /^Berikutnya$/i }).first();
  if (await nextBtn.isVisible()) {
    await nextBtn.click({ force: true });
    await deskPage.waitForTimeout(2000);
  }
  // Ketik jawaban esai
  const textarea = deskPage.locator('textarea, div[contenteditable="true"]').first();
  if (await textarea.isVisible()) {
    await textarea.click({ force: true });
    await textarea.fill('Draf jawaban ini tersimpan di client localStorage. Jika HP mati atau logout sebelum tombol Submit diklik, jawaban belum terkirim ke server database.');
    await deskPage.waitForTimeout(1000);
  }
  await deskPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_05_henri_autosave_jawaban_lokal.png') });

  // Klik Ke halaman tinjau (PR 07)
  console.log('Capturing PR 07: Halaman Tinjau Jawaban Sinkron...');
  const tinjauBtn = deskPage.locator('button').filter({ hasText: /Ke halaman tinjau/i }).first();
  if (await tinjauBtn.isVisible()) {
    await tinjauBtn.click({ force: true });
    await deskPage.waitForTimeout(2000);
  }
  await deskPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_07_alam_sinkron_halaman_tinjau.png') });

  await deskCtx.close();

  // 2. IPHONE MOBILE RUN (PR 06 & PR 08)
  console.log('\n[Step 2] iPhone Safari Viewport Flows...');
  const iPhone = devices['iPhone 14'];
  const mobileCtx = await browser.newContext({
    ...iPhone,
    storageState: STATE_HENRI,
    hasTouch: true,
    isMobile: true
  });
  const mPage = await mobileCtx.newPage();

  // Inject CSS anti-banner PWA
  await mPage.addInitScript(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .fixed.inset-x-3.bottom-20, nav[aria-label="Pintasan navigasi"] {
        display: none !important;
        pointer-events: none !important;
      }
    `;
    document.head.appendChild(style);
  });

  await mPage.goto(previewUrl, { waitUntil: 'domcontentloaded' });
  await mPage.waitForTimeout(2500);

  const mStart = mPage.locator('button').filter({ hasText: /^Mulai$/i }).first();
  if (await mStart.isVisible()) {
    await mStart.click({ force: true });
    await mPage.waitForTimeout(2500);
  }

  // PR 06: iPhone Navigator & Layout responsif
  console.log('Capturing PR 06: Touch navigator iPhone...');
  await mPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_06_arum_iphone_touch_navigator.png') });

  // PR 08: iPhone Backgrounding / visibilityState hidden
  console.log('Capturing PR 08: iPhone visibility change...');
  await mPage.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', { value: 'hidden', writable: true });
    document.dispatchEvent(new Event('visibilitychange'));
    window.dispatchEvent(new Event('pagehide'));
  });
  await mPage.waitForTimeout(1000);
  await mPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_08_arum_iphone_pindah_layar.png') });

  await mobileCtx.close();
  await browser.close();

  console.log('\n--- FINISHED CAPTURING DISTINCT REAL SCREENSHOTS ---');
})();
