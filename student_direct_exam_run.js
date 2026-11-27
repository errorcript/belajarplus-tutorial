const { chromium, devices } = require('playwright');
const path = require('path');
const fs = require('fs');

const screenshotDir = path.join(__dirname, 'simulasi_screenshots');
const statePath = path.join(__dirname, 'auth_state_student.json');

(async () => {
  console.log('=== SISWA MENGERJAKAN UJIAN LANGSUNG DENGAN AUTH STATE ===');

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

  // Blokir popup banner PWA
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

  // Buka langsung link ujian di kelas khusus
  const examUrl = 'https://belajarplus.com/e/56f4ba32-e7ec-4140-adbc-f492656d7abb?class=ce705e2d-a972-40b8-9f93-3b723f9fd046';
  console.log('Membuka URL ujian siswa:', examUrl);
  await page.goto(examUrl, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3500);

  await page.screenshot({ path: path.join(screenshotDir, '65_student_direct_landing.png') });
  console.log('URL saat ini:', page.url());

  const pageText = await page.evaluate(() => document.body.innerText.slice(0, 600));
  console.log('Konten Layar Ujian Siswa:\n', pageText);

  // Jika ada tombol Mulai / Kerjakan
  const startBtn = page.locator('button:has-text("Mulai"), button:has-text("Kerjakan")').first();
  if (await startBtn.isVisible().catch(() => false)) {
    console.log('Siswa menekan tombol Mulai Ujian...');
    await startBtn.click({ force: true });
    await page.waitForTimeout(3000);

    await page.screenshot({ path: path.join(screenshotDir, '66_student_soal1_active.png'), fullPage: true });

    // SOAL 1: Pilih Opsi B (Reset Perangkat)
    console.log('Mengerjakan Soal 1 (Pilih Opsi B)...');
    const optB = page.locator('button, div, label').filter({ hasText: /Melepas ikatan sesi/i }).first();
    if (await optB.isVisible().catch(() => false)) {
      await optB.click({ force: true });
    } else {
      const radios = await page.locator('[role="radio"], button:has-text("B")').all();
      if (radios.length > 1) await radios[1].click({ force: true });
    }
    await page.waitForTimeout(1000);

    // Tekan Berikutnya
    console.log('Tekan Berikutnya...');
    const nextBtn = page.locator('button:has-text("Berikutnya")').first();
    if (await nextBtn.isVisible().catch(() => false)) {
      await nextBtn.click({ force: true });
      await page.waitForTimeout(2000);
      await page.screenshot({ path: path.join(screenshotDir, '67_student_soal2_active.png'), fullPage: true });
    }

    // SOAL 2: Isi Jawaban Esai
    console.log('Mengerjakan Soal 2 (Esai)...');
    const textarea = page.locator('textarea, div[contenteditable="true"]').first();
    if (await textarea.isVisible().catch(() => false)) {
      await textarea.click({ force: true });
      await textarea.fill('Penyebabnya adalah client-side timer di browser HP siswa dibekukan OS saat HP mati. Prosedur pemulihan proktor: 1. Tambah Waktu, 2. Buka Ulang (Reopen), 3. Reset Perangkat, 4. Siswa buka dari HP lama dan kirim ulang.');
      await page.waitForTimeout(1000);
    }

    // Buka Halaman Tinjau
    console.log('Buka halaman tinjau...');
    const reviewBtn = page.locator('button:has-text("Ke halaman tinjau"), button:has-text("Tinjau")').first();
    if (await reviewBtn.isVisible().catch(() => false)) {
      await reviewBtn.click({ force: true });
      await page.waitForTimeout(2000);
      await page.screenshot({ path: path.join(screenshotDir, '68_student_tinjau_active.png'), fullPage: true });
    }

    // Kumpulkan Ujian
    console.log('Kumpulkan lembar jawaban...');
    const submitBtn = page.locator('button:has-text("Kumpulkan"), button:has-text("Kirim"), button:has-text("Selesai")').last();
    if (await submitBtn.isVisible().catch(() => false)) {
      await submitBtn.click({ force: true });
      await page.waitForTimeout(3000);
      await page.screenshot({ path: path.join(screenshotDir, '69_student_submitted_done.png'), fullPage: true });
      console.log('Ujian berhasil dikumpulkan 100%!');
    }
  }

  await browser.close();
})();
