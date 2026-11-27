const { chromium } = require('playwright');
const path = require('path');

const statePath = path.join(__dirname, 'auth_state_student.json');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });

  // Load auth siswa
  const context = await browser.newContext({ storageState: statePath });
  const p = await context.newPage();

  console.log('1. Buka halaman ujian yang meminta sumber belajar...');
  const examUrl = 'https://belajarplus.com/e/56f4ba32-e7ec-4140-adbc-f492656d7abb?class=ce705e2d-a972-40b8-9f93-3b723f9fd046';
  await p.goto(examUrl, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2000);

  // Klik tombol "Ke Sumber Belajar"
  console.log('2. Klik tombol Ke Sumber Belajar...');
  const keSumberBtn = p.locator('button:has-text("Ke Sumber Belajar"), a:has-text("Ke Sumber Belajar")').first();
  if (await keSumberBtn.isVisible().catch(() => false)) {
    await keSumberBtn.click();
    await p.waitForTimeout(3000);
  }

  console.log('URL Sumber Belajar:', p.url());
  await p.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'student_sumber_belajar_page.png') });

  const sumberText = await p.evaluate(() => document.body.innerText.slice(0, 600));
  console.log('Konten Sumber Belajar:\n', sumberText);

  // Cari tombol Pinjam Buku / Beli / Ambil
  const pinjamBtn = p.locator('button:has-text("Pinjam"), button:has-text("Ambil"), button:has-text("Baca"), button:has-text("Buka")').first();
  if (await pinjamBtn.isVisible().catch(() => false)) {
    console.log('Klik tombol Pinjam...');
    await pinjamBtn.click();
    await p.waitForTimeout(2500);
    console.log('Buku berhasil dipinjam!');
  }

  // Kembali ke ujian dan tekan Coba Lagi
  console.log('3. Kembali ke ujian dan Coba Lagi...');
  await p.goto(examUrl, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2500);

  await p.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'student_after_pinjam_exam.png') });
  console.log('Konten Lembar Ujian Sekarang:\n', await p.evaluate(() => document.body.innerText.slice(0, 500)));

  await browser.close();
})();
