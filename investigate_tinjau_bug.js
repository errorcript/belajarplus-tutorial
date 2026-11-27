const { chromium, devices } = require('playwright');
const path = require('path');
const fs = require('fs');

const screenshotDir = path.join(__dirname, 'simulasi_screenshots');
const statePath = path.join(__dirname, 'auth_state_henri.json');

(async () => {
  console.log('=== INVESTIGASI MIKRO BUG HALAMAN TINJAU (TASK-136) ===');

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
  
  // Tangkap console log browser untuk melihat capture shield
  page.on('console', msg => {
    console.log('[Browser Console]:', msg.type(), msg.text());
  });

  const targetPreviewUrl = 'https://belajarplus.com/preview/a6f2f900-91c2-43e5-bb5e-5c7313cf22a5?class=b0af7119-15a1-434d-bac5-17ebf77f0459';
  
  console.log('1. Buka Ujian & Hard Reload...');
  await page.goto(targetPreviewUrl, { waitUntil: 'networkidle' });
  await page.reload({ waitUntil: 'networkidle' }); // Paksa muat bundle JS terbaru
  await page.waitForTimeout(2000);

  // Klik Mulai
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Mulai'));
    if (btn) btn.click();
  });
  await page.waitForTimeout(2500);

  // Bersihkan overlay
  await page.evaluate(() => {
    const overlays = document.querySelectorAll('.fixed.inset-x-3.bottom-20, nav[aria-label="Pintasan navigasi"], .fixed.bottom-0');
    overlays.forEach(el => el.remove());
  });
  await page.waitForTimeout(1000);

  // Ambil posisi persis tombol "Ke halaman tinjau"
  const btn = page.locator('button:has-text("Ke halaman tinjau")').first();
  await btn.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);

  const box = await btn.boundingBox();
  console.log('Posisi tombol tinjau di layar:', box);

  // Ambil screenshot tepat sebelum tap
  await page.screenshot({ path: path.join(screenshotDir, 'tinjau_01_sebelum_tap.png') });

  // Lakukan Touch Tap sungguhan via Touchscreen API
  console.log('2. Melakukan touch tap koordinat:', box.x + box.width / 2, box.y + box.height / 2);
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);

  // Pantau frame per frame setiap 100ms selama 1.5 detik
  console.log('3. Memantau transisi halaman setiap 200ms...');
  for (let t = 200; t <= 1400; t += 200) {
    await page.waitForTimeout(200);
    const state = await page.evaluate(() => {
      const text = document.body.innerText;
      return {
        hasReview: text.includes('Halaman Tinjau') || text.includes('Tinjau Jawaban') || text.includes('Daftar Soal') || text.includes('Kembali ke Soal'),
        hasQuestion: text.includes('Soal (Pilihan Ganda)'),
        activeElement: document.activeElement ? document.activeElement.tagName + '.' + document.activeElement.className : null
      };
    });
    console.log(`[+${t}ms] hasReview: ${state.hasReview}, hasQuestion: ${state.hasQuestion}, focus: ${state.activeElement}`);
  }

  await page.screenshot({ path: path.join(screenshotDir, 'tinjau_02_setelah_tap_1400ms.png'), fullPage: true });

  await browser.close();
})();
