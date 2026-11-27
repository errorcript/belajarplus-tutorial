const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const context = await browser.newContext({
    storageState: path.join(__dirname, 'auth_state_henri.json'),
    viewport: { width: 1366, height: 768 }
  });
  const page = await context.newPage();

  await page.goto('https://belajarplus.com/admin/classes', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  await page.locator('button:has-text("Buat Kelas Sekolah")').first().click();
  await page.waitForTimeout(1000);

  // Ambil semua elemen teks dan isi form di dalam dialog
  const dialogHtml = await page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]');
    return dialog ? dialog.innerText : 'No dialog found';
  });
  console.log('Dialog content:\n', dialogHtml);

  // Coba pilih opsi "Pilih Siswa"
  await page.locator('text="Pilih Siswa"').click();
  await page.waitForTimeout(1000);

  const afterClick = await page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]');
    return dialog ? dialog.innerText : '';
  });
  console.log('Dialog content after Pilih Siswa:\n', afterClick);

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'modal_buat_kelas_step2.png') });
  await browser.close();
})();
