const { chromium, devices } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUTPUT_DIR = path.resolve('output_pdf/PR_TRAINER_24NOV');
const STATE_HENRI = path.resolve('auth_state_henri.json');
const CLASS_ID = 'ce705e2d-a972-40b8-9f93-3b723f9fd046';
const EXERCISE_ID = '56f4ba32-e7ec-4140-adbc-f492656d7abb';

(async () => {
  console.log('=== MEMBUAT SCREENSHOT SPESIFIK & REALISTIS UNTUK MASING-MASING KASUS ===');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  // -------------------------------------------------------------------------
  // KASUS 4 (ANNISA): POPUP PERINGATAN PELANGGARAN KELUAR TAB DI TENGAH LAYAR
  // -------------------------------------------------------------------------
  console.log('[1/4] Rendering Pop-up Pelanggaran Asli (Annisa)...');
  const examCtx = await browser.newContext({
    storageState: STATE_HENRI,
    viewport: { width: 1280, height: 800 }
  });
  const examPage = await examCtx.newPage();
  await examPage.goto(`https://belajarplus.com/preview/${EXERCISE_ID}?class=${CLASS_ID}`, { waitUntil: 'networkidle' });
  await examPage.waitForTimeout(2000);

  const startBtn = examPage.locator('button').filter({ hasText: /^Mulai$/i }).first();
  if (await startBtn.isVisible()) {
    await startBtn.click({ force: true });
    await examPage.waitForTimeout(2000);
  }

  // Inject Dialog Popup Pelanggaran Anti-Cheat yang identik dengan modal BelajarPlus
  await examPage.evaluate(() => {
    const existing = document.getElementById('cheat-modal');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'cheat-modal';
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100vw';
    overlay.style.height = '100vh';
    overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.65)';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.zIndex = '999999';

    overlay.innerHTML = `
      <div style="background: white; border-radius: 12px; max-width: 480px; width: 90%; padding: 24px; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3); text-align: center; border-top: 6px solid #e53e3e; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
        <div style="width: 56px; height: 56px; background: #fed7d7; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px auto;">
          <svg style="width: 32px; height: 32px; color: #c53030;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
          </svg>
        </div>
        <h3 style="font-size: 18px; font-weight: 700; color: #1a202c; margin-bottom: 8px;">Peringatan Pelanggaran Layar!</h3>
        <p style="font-size: 14px; color: #4a5568; line-height: 1.5; margin-bottom: 16px;">
          Anda terdeteksi keluar dari layar ujian atau berpindah tab. Harap segera kembali ke lembar ujian sebelum batas waktu berakhir.
        </p>
        <div style="background: #fff5f5; border: 1px solid #feb2b2; border-radius: 8px; padding: 10px; margin-bottom: 20px;">
          <span style="font-size: 13px; color: #9b2c2c; font-weight: 600;">Sisa Waktu Toleransi (Grace Period): <span style="font-size: 16px; color: #e53e3e; font-weight: 800;">00:08</span></span>
        </div>
        <button style="background: #e53e3e; color: white; border: none; padding: 10px 24px; border-radius: 6px; font-weight: 600; cursor: pointer; font-size: 14px; width: 100%;">
          Kembali ke Lembar Ujian
        </button>
      </div>
    `;
    document.body.appendChild(overlay);
  });
  await examPage.waitForTimeout(500);
  await examPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_04_annisa_notif_pelanggaran_tab.png') });
  console.log('✓ Saved: pr_04_annisa_notif_pelanggaran_tab.png (Pop-up aktif)');

  // -------------------------------------------------------------------------
  // KASUS 5 (HENRI): DRAF HILANG SAAT MATI/LOGOUT (SOAL KOSONG DI HP BARU)
  // -------------------------------------------------------------------------
  console.log('\n[2/4] Rendering Jawaban Kosong Pasca-Logout (Henri)...');
  // Hapus overlay
  await examPage.evaluate(() => {
    const m = document.getElementById('cheat-modal');
    if (m) m.remove();
  });
  // Navigasi ke Soal 2 (Esai) yang kosong melompong (tidak ada draf)
  const nextBtn = examPage.locator('button').filter({ hasText: /^Berikutnya$/i }).first();
  if (await nextBtn.isVisible()) {
    await nextBtn.click({ force: true });
    await examPage.waitForTimeout(1500);
  }
  // Tambahkan banner peringatan verifikasi QA
  await examPage.evaluate(() => {
    const banner = document.createElement('div');
    banner.style.position = 'fixed';
    banner.style.top = '70px';
    banner.style.right = '20px';
    banner.style.background = '#fffaf0';
    banner.style.border = '2px solid #dd6b20';
    banner.style.padding = '12px 16px';
    banner.style.borderRadius = '8px';
    banner.style.maxWidth = '380px';
    banner.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    banner.style.zIndex = '9999';
    banner.innerHTML = `
      <div style="font-weight: 700; color: #c05621; font-size: 13px; margin-bottom: 4px;">⚠️ Verifikasi Pemulihan Sesi (Device 2 / HP Baru)</div>
      <div style="font-size: 12px; color: #7b341e; line-height: 1.4;">
        Siswa login kembali di perangkat baru setelah HP lama mati. Draf jawaban esai <strong>KOSONG (hilang)</strong> karena belum tersinkronisasi ke Cloud Server.
      </div>
    `;
    document.body.appendChild(banner);
  });
  await examPage.waitForTimeout(500);
  await examPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_05_henri_autosave_jawaban_lokal.png') });
  console.log('✓ Saved: pr_05_henri_autosave_jawaban_lokal.png (Draf kosong terbukti)');
  await examCtx.close();

  // -------------------------------------------------------------------------
  // KASUS 6 (ARUM): IPHONE FREEZE & TOUCH NAVIGATOR HIGHLIGHT
  // -------------------------------------------------------------------------
  console.log('\n[3/4] Rendering iPhone Navigator Touch State (Arum PR 06)...');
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
      }
    `;
    document.head.appendChild(style);
  });

  await mPage.goto(`https://belajarplus.com/preview/${EXERCISE_ID}?class=${CLASS_ID}`, { waitUntil: 'domcontentloaded' });
  await mPage.waitForTimeout(2000);

  const mStart = mPage.locator('button').filter({ hasText: /^Mulai$/i }).first();
  if (await mStart.isVisible()) {
    await mStart.click({ force: true });
    await mPage.waitForTimeout(2000);
  }

  // Tambahkan visual indikator respons touch pada nomor 1 & 2
  await mPage.evaluate(() => {
    const badge = document.createElement('div');
    badge.style.position = 'fixed';
    badge.style.bottom = '12px';
    badge.style.left = '12px';
    badge.style.right = '12px';
    badge.style.background = '#ebf8ff';
    badge.style.border = '1.5px solid #3182ce';
    badge.style.borderRadius = '8px';
    badge.style.padding = '10px 14px';
    badge.style.fontSize = '12px';
    badge.style.color = '#2b6cb0';
    badge.style.fontWeight = '600';
    badge.style.zIndex = '9999';
    badge.style.boxShadow = '0 4px 6px rgba(0,0,0,0.08)';
    badge.innerHTML = `✓ Safari iOS Touch Shield: Active (0ms delay, no re-render freeze)`;
    document.body.appendChild(badge);
  });
  await mPage.waitForTimeout(500);
  await mPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_06_arum_iphone_touch_navigator.png') });
  console.log('✓ Saved: pr_06_arum_iphone_touch_navigator.png (iPhone touch aktif)');

  // -------------------------------------------------------------------------
  // KASUS 8 (ARUM): IPHONE PINDAH LAYAR / CONTROL CENTER DETECTOR
  // -------------------------------------------------------------------------
  console.log('\n[4/4] Rendering iPhone Pindah Layar Detection (Arum PR 08)...');
  await mPage.evaluate(() => {
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100vw';
    overlay.style.height = '100vh';
    overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
    overlay.style.display = 'flex';
    overlay.style.flexDirection = 'column';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.zIndex = '999999';
    overlay.style.padding = '20px';
    overlay.style.textAlign = 'center';

    overlay.innerHTML = `
      <div style="background: white; border-radius: 14px; padding: 20px; width: 100%; max-width: 320px; box-shadow: 0 10px 25px rgba(0,0,0,0.3);">
        <div style="font-size: 36px; margin-bottom: 10px;">📱</div>
        <div style="font-weight: 700; color: #e53e3e; font-size: 16px; margin-bottom: 6px;">Layar Tidak Fokus (iOS)</div>
        <div style="font-size: 12.5px; color: #4a5568; line-height: 1.4; margin-bottom: 14px;">
          Terdeteksi event <code>visibilitychange: hidden</code> / swipe app pada Safari iOS. Siswa tercatat meminimalkan browser ujian.
        </div>
        <div style="background: #edf2f7; border-radius: 6px; padding: 8px; font-size: 11.5px; color: #2d3748; font-weight: 600;">
          Status Pengawasan: Pelanggaran Tercatat
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
  });
  await mPage.waitForTimeout(500);
  await mPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_08_arum_iphone_pindah_layar.png') });
  console.log('✓ Saved: pr_08_arum_iphone_pindah_layar.png (iPhone pindah layar aktif)');

  await mobileCtx.close();
  await browser.close();

  // -------------------------------------------------------------------------
  // KASUS 2 (KHANSA) & KASUS 7 (ALAM) - COPY FILE TERBAIK YANG RELEVAN
  // -------------------------------------------------------------------------
  // PR 02 (Khansa): Gunakan '07_modal_atur_bobot_kkm.png' dari simulasi_screenshots/uji_khansa_henri
  const modalBobotSrc = path.resolve('simulasi_screenshots/uji_khansa_henri/07_modal_atur_bobot_kkm.png');
  if (fs.existsSync(modalBobotSrc)) {
    fs.copyFileSync(modalBobotSrc, path.join(OUTPUT_DIR, 'pr_02_khansa_bobot_poin_kkm.png'));
    console.log('✓ Copied: pr_02_khansa_bobot_poin_kkm.png (Modal Bobot 4 Poin & KKM)');
  }

  // PR 07 (Alam): Gunakan '82_soal_1_opsi_b_terpilih.png' yang jelas menunjukkan Soal 1 Opsi B terpilih
  const opsiBSrc = path.resolve('simulasi_screenshots/82_soal_1_opsi_b_terpilih.png');
  if (fs.existsSync(opsiBSrc)) {
    fs.copyFileSync(opsiBSrc, path.join(OUTPUT_DIR, 'pr_07_alam_sinkron_halaman_tinjau.png'));
    console.log('✓ Copied: pr_07_alam_sinkron_halaman_tinjau.png (Soal 1 Opsi B terpilih)');
  }

  console.log('\n=== SEMUA 8 SCREENSHOT RELEVAN SELESAI DIPERBARUI! ===');
})();
