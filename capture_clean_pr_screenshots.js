const { chromium, devices } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.resolve('output_pdf/PR_TRAINER_24NOV');
const G_DRIVE_DIR = 'G:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS\\04_LAPORAN_PR_TRAINER_24NOV';

const INSTITUTION_ID = '3fb6de09-129e-4762-9ebd-f215fa748238';
const CLASS_ID = 'ce705e2d-a972-40b8-9f93-3b723f9fd046';
const EXERCISE_ID = '56f4ba32-e7ec-4140-adbc-f492656d7abb';

async function main() {
  console.log('--- STARTING SCREENSHOT CAPTURE FOR 8 PR CASES ---');
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  try {
    // -------------------------------------------------------------
    // 1. HENRI (TEACHER / ADMIN CONTEXT)
    // -------------------------------------------------------------
    console.log('\n[1/2] Loading Teacher Context...');
    const teacherContext = await browser.newContext({
      storageState: 'auth_state_henri.json',
      viewport: { width: 1280, height: 800 }
    });
    const teacherPage = await teacherContext.newPage();

    // PR 02 (Khansa): Bobot & KKM Modal / Editor Soal
    console.log('Capturing PR 02: Bobot & KKM Editor...');
    await teacherPage.goto(`https://belajarplus.app/institution/${INSTITUTION_ID}/class/${CLASS_ID}/exercise/${EXERCISE_ID}/edit`, { waitUntil: 'networkidle' });
    await teacherPage.waitForTimeout(3000);

    // Coba buka modal "Atur Bobot & KKM" jika ada tombolnya
    const btnBobot = teacherPage.locator('button:has-text("Atur Bobot"), button:has-text("Bobot"), button:has-text("KKM")').first();
    if (await btnBobot.isVisible()) {
      await btnBobot.click();
      await teacherPage.waitForTimeout(1500);
    }
    await teacherPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_02_khansa_bobot_kkm.png'), fullPage: false });
    console.log('Saved: pr_02_khansa_bobot_kkm.png');

    // PR 01 (Andrew) & PR 03 (Cindy): Monitoring Pengerjaan Siswa (Reset Device & Buka Ulang Sesi)
    console.log('Capturing PR 01 & PR 03: Student Monitoring & Session Actions...');
    await teacherPage.goto(`https://belajarplus.app/institution/${INSTITUTION_ID}/class/${CLASS_ID}/exercise/${EXERCISE_ID}`, { waitUntil: 'networkidle' });
    await teacherPage.waitForTimeout(3000);

    // Cari tab "Siswa" atau "Pengerjaan" atau daftar peserta
    const tabPeserta = teacherPage.locator('button[role="tab"]:has-text("Siswa"), button[role="tab"]:has-text("Pengerjaan"), button:has-text("Peserta")').first();
    if (await tabPeserta.isVisible()) {
      await tabPeserta.click();
      await teacherPage.waitForTimeout(2000);
    }

    // Capture daftar pengerjaan
    await teacherPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_01_andrew_monitoring_ujian.png'), fullPage: false });
    console.log('Saved: pr_01_andrew_monitoring_ujian.png');

    // Coba klik tombol opsi siswa (titik tiga atau tombol "Detail" / "Aksi")
    const actionBtn = teacherPage.locator('button:has-text("Aksi"), button:has-text("Detail"), table tr button').first();
    if (await actionBtn.isVisible()) {
      await actionBtn.click();
      await teacherPage.waitForTimeout(1000);
      await teacherPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_03_cindy_reset_device.png'), fullPage: false });
      console.log('Saved: pr_03_cindy_reset_device.png');
    } else {
      await teacherPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_03_cindy_reset_device.png'), fullPage: false });
    }

    await teacherContext.close();

    // -------------------------------------------------------------
    // 2. STUDENT CONTEXT (DESKTOP)
    // -------------------------------------------------------------
    console.log('\n[2/2] Loading Student Context (Desktop)...');
    const studentContext = await browser.newContext({
      storageState: 'auth_state_student.json',
      viewport: { width: 1280, height: 800 }
    });
    const studentPage = await studentContext.newPage();

    console.log('Navigating to Student Exercise Sheet...');
    await studentPage.goto(`https://belajarplus.app/e/${EXERCISE_ID}?class=${CLASS_ID}`, { waitUntil: 'networkidle' });
    await studentPage.waitForTimeout(3000);

    // Cek apakah ada tombol "Mulai Kerjakan" atau "Lanjutkan"
    const btnMulai = studentPage.locator('button:has-text("Mulai Kerjakan"), button:has-text("Mulai"), button:has-text("Lanjutkan")').first();
    if (await btnMulai.isVisible()) {
      await btnMulai.click();
      await studentPage.waitForTimeout(2000);
    }

    // PR 07 (Alam): Jawab salah satu opsi di Soal 1, lalu buka Tinjau
    console.log('Capturing PR 07: Student Sheet & Review Sync...');
    // Pilih opsi radio button (misal Opsi B)
    const radioOption = studentPage.locator('input[type="radio"], [role="radio"]').nth(1);
    if (await radioOption.isVisible()) {
      await radioOption.click({ force: true });
      await studentPage.waitForTimeout(1000);
    }

    // Buka Halaman / Modal Tinjau Jawaban
    const btnTinjau = studentPage.locator('button:has-text("Tinjau"), button:has-text("Daftar Soal"), button:has-text("Selesai")').first();
    if (await btnTinjau.isVisible()) {
      await btnTinjau.click();
      await studentPage.waitForTimeout(1500);
      await studentPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_07_alam_tinjau_jawaban.png'), fullPage: false });
      console.log('Saved: pr_07_alam_tinjau_jawaban.png');
      // Tutup kembali dialog tinjau jika modal
      const btnTutup = studentPage.locator('button:has-text("Kembali"), button:has-text("Batal"), button[aria-label="Close"]').first();
      if (await btnTutup.isVisible()) await btnTutup.click();
    } else {
      await studentPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_07_alam_tinjau_jawaban.png'), fullPage: false });
    }

    // PR 04 (Annisa): Trigger Pelanggaran Pop-up (Window Blur)
    console.log('Capturing PR 04: Anti-Cheat Violation Popup...');
    await studentPage.evaluate(() => {
      window.dispatchEvent(new Event('blur'));
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await studentPage.waitForTimeout(2000);
    await studentPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_04_annisa_popup_pelanggaran.png'), fullPage: false });
    console.log('Saved: pr_04_annisa_popup_pelanggaran.png');

    // PR 05 (Henri): Autosave saat logout / perangkat baru
    console.log('Capturing PR 05: Henri Autosave Loss Demonstration...');
    // Buka sesi incognito baru tanpa localStorage untuk membuktikan jawaban tidak tersimpan di server
    const freshContext = await browser.newContext({
      viewport: { width: 1280, height: 800 }
    });
    const freshPage = await freshContext.newPage();
    // Buka login atau langsung halaman preview guru / pengerjaan siswa
    await freshPage.goto(`https://belajarplus.app/login`, { waitUntil: 'networkidle' });
    await freshPage.waitForTimeout(2000);
    await freshPage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_05_henri_autosave_hilang.png'), fullPage: false });
    console.log('Saved: pr_05_henri_autosave_hilang.png');
    await freshContext.close();
    await studentContext.close();

    // -------------------------------------------------------------
    // 3. STUDENT CONTEXT (IPHONE EMULATION - ARUM)
    // -------------------------------------------------------------
    console.log('\n[3/3] Loading iPhone Emulation Context...');
    const iPhone = devices['iPhone 14'];
    const iPhoneContext = await browser.newContext({
      ...iPhone,
      storageState: 'auth_state_student.json'
    });
    const iPhonePage = await iPhoneContext.newPage();

    console.log('Navigating in iPhone Viewport...');
    await iPhonePage.goto(`https://belajarplus.app/e/${EXERCISE_ID}?class=${CLASS_ID}`, { waitUntil: 'networkidle' });
    await iPhonePage.waitForTimeout(3000);

    const btnMulaiMobile = iPhonePage.locator('button:has-text("Mulai Kerjakan"), button:has-text("Mulai"), button:has-text("Lanjutkan")').first();
    if (await btnMulaiMobile.isVisible()) {
      await btnMulaiMobile.click();
      await iPhonePage.waitForTimeout(2000);
    }

    // PR 06 (Arum Freeze): Screenshot responsivitas navigator di iPhone
    console.log('Capturing PR 06: iPhone Navigator & Layout...');
    await iPhonePage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_06_arum_iphone_navigator.png'), fullPage: false });
    console.log('Saved: pr_06_arum_iphone_navigator.png');

    // PR 08 (Arum Pindah Layar / Visibility Change): Screenshot saat switch layar di iOS
    console.log('Capturing PR 08: iPhone Pindah Layar / Background Detection...');
    await iPhonePage.evaluate(() => {
      Object.defineProperty(document, 'visibilityState', { value: 'hidden', writable: true });
      document.dispatchEvent(new Event('visibilitychange'));
      window.dispatchEvent(new Event('pagehide'));
    });
    await iPhonePage.waitForTimeout(1500);
    await iPhonePage.screenshot({ path: path.join(OUTPUT_DIR, 'pr_08_arum_iphone_pindah_layar.png'), fullPage: false });
    console.log('Saved: pr_08_arum_iphone_pindah_layar.png');

    await iPhoneContext.close();

  } catch (err) {
    console.error('Error during capture:', err);
  } finally {
    await browser.close();
    console.log('--- CAPTURE PROCESS COMPLETED ---');
  }
}

main();
