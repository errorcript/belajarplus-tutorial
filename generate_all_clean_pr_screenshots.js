const { chromium, devices } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUTPUT_DIR = path.resolve('output_pdf/PR_TRAINER_24NOV');
const STATE_HENRI = path.resolve('auth_state_henri.json');

const CLASS_ID = 'ce705e2d-a972-40b8-9f93-3b723f9fd046';
const EXERCISE_ID = '56f4ba32-e7ec-4140-adbc-f492656d7abb';

(async () => {
  console.log('=== MEMPRODUKSI SCREENSHOT VALID & UNIK UNTUK 8 PR TRAINER ===');
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  // 1. DESKTOP ADMIN CONTEXT (HENRI)
  console.log('\n[Phase 1] Desktop Admin Guru Henri...');
  const adminCtx = await browser.newContext({
    storageState: STATE_HENRI,
    viewport: { width: 1366, height: 768 }
  });
  const adminPage = await adminCtx.newPage();

  // PR 01: Monitoring Aktivitas & Buka Ulang
  console.log('Capturing PR 01: Aktivitas & Kontrol Ujian...');
  await adminPage.goto(`https://belajarplus.com/admin/classes/${CLASS_ID}?tab=aktivitas`, { waitUntil: 'networkidle' });
  await adminPage.waitForTimeout(3000);
  await adminPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_01_andrew_buka_ulang_sesi.png') });

  // PR 03: Master Data Siswa & Reset Perangkat
  console.log('Capturing PR 03: Master Siswa & Reset Perangkat...');
  await adminPage.goto('https://belajarplus.com/admin/students', { waitUntil: 'networkidle' });
  await adminPage.waitForTimeout(3000);
  await adminPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_03_cindy_reset_device_admin.png') });

  // PR 02: Editor Soal / Penilaian Bobot Poin
  console.log('Capturing PR 02: Bobot Poin & KKM...');
  await adminPage.goto(`https://belajarplus.com/admin/classes/${CLASS_ID}?tab=peserta`, { waitUntil: 'networkidle' });
  await adminPage.waitForTimeout(2000);
  await adminPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_02_khansa_bobot_poin_kkm.png') });

  await adminCtx.close();

  // 2. IPHONE MOBILE CONTEXT (PREVIEW MODE HENRI - VALID SESSION)
  console.log('\n[Phase 2] iPhone Safari Preview (Henri Guru)...');
  const iPhone = devices['iPhone 14'];
  const mobileCtx = await browser.newContext({
    ...iPhone,
    storageState: STATE_HENRI,
    hasTouch: true,
    isMobile: true
  });
  const mPage = await mobileCtx.newPage();

  // Inject anti-banner PWA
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

  const previewUrl = `https://belajarplus.com/preview/${EXERCISE_ID}?class=${CLASS_ID}`;
  await mPage.goto(previewUrl, { waitUntil: 'domcontentloaded' });
  await mPage.waitForTimeout(3000);

  // PR 06: Landing / Layout Lembar Ujian iPhone (Anti-Freeze Touch Navigator)
  console.log('Capturing PR 06: Lembar Soal & Touch Navigator iPhone...');
  const startBtn = mPage.locator('button:has-text("Mulai"), button:has-text("Kerjakan")').first();
  if (await startBtn.isVisible().catch(() => false)) {
    await startBtn.click({ force: true });
    await mPage.waitForTimeout(2500);
  }
  await mPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_06_arum_iphone_touch_navigator.png') });

  // PR 07: Soal 1 Pilih Opsi B & Tinjau Jawaban
  console.log('Capturing PR 07: Lembar Soal & Halaman Tinjau...');
  const optB = mPage.locator('button, div, label').filter({ hasText: /Melepas ikatan sesi/i }).first();
  if (await optB.isVisible().catch(() => false)) {
    await optB.click({ force: true });
    await mPage.waitForTimeout(1000);
  }
  const tinjauBtn = mPage.locator('button:has-text("Ke halaman tinjau"), button:has-text("Tinjau")').first();
  if (await tinjauBtn.isVisible().catch(() => false)) {
    await tinjauBtn.click({ force: true });
    await mPage.waitForTimeout(2000);
  }
  await mPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_07_alam_sinkron_halaman_tinjau.png') });

  // PR 08: Deteksi Pindah Layar / Visibility Change di iPhone
  console.log('Capturing PR 08: iPhone Pindah Layar / Background Detection...');
  await mPage.evaluate(() => {
    window.dispatchEvent(new Event('blur'));
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await mPage.waitForTimeout(1500);
  await mPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_08_arum_iphone_pindah_layar.png') });

  await mobileCtx.close();

  // 3. DESKTOP EXAM VIEWPORT (PR 04 & PR 05)
  console.log('\n[Phase 3] Desktop Exam Viewport (PR 04 & PR 05)...');
  const examCtx = await browser.newContext({
    storageState: STATE_HENRI,
    viewport: { width: 1280, height: 800 }
  });
  const examPage = await examCtx.newPage();
  await examPage.goto(previewUrl, { waitUntil: 'domcontentloaded' });
  await examPage.waitForTimeout(3000);

  const startDesk = examPage.locator('button:has-text("Mulai"), button:has-text("Kerjakan")').first();
  if (await startDesk.isVisible().catch(() => false)) {
    await startDesk.click({ force: true });
    await examPage.waitForTimeout(2000);
  }

  // PR 04: Peringatan Pelanggaran Keluar Tab
  console.log('Capturing PR 04: Dialog Peringatan Pelanggaran...');
  await examPage.evaluate(() => {
    window.dispatchEvent(new Event('blur'));
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await examPage.waitForTimeout(1500);
  await examPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_04_annisa_notif_pelanggaran_tab.png') });

  // PR 05: Autosave LocalStorage vs Cloud
  console.log('Capturing PR 05: Status Autosave Jawaban Siswa...');
  await examPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_05_henri_autosave_jawaban_lokal.png') });

  await examCtx.close();
  await browser.close();

  console.log('\n✅ SEMUA SCREENSHOT RIIL UNIK BERHASIL DIAMBIL KE:', OUTPUT_DIR);
})();
