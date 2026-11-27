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

  console.log('1. Buka Master Data Siswa di SEKOLAH DUMMY TRAINER 3...');
  await page.goto('https://belajarplus.com/master-data/siswa', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);

  // Ambil tabel siswa
  const students = await page.evaluate(() => {
    const rows = Array.from(document.querySelectorAll('table tbody tr'));
    return rows.map(r => {
      const cols = Array.from(r.querySelectorAll('td')).map(c => c.innerText.trim());
      return cols;
    }).slice(0, 10);
  });
  console.log('Daftar Siswa di Master Data:\n', students);

  // Ambil juga tombol/aksi di baris pertama
  const firstRowActions = await page.evaluate(() => {
    const firstRow = document.querySelector('table tbody tr');
    return firstRow ? firstRow.innerText : 'No row';
  });
  console.log('Baris pertama siswa:\n', firstRowActions);

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'master_data_siswa.png') });
  await browser.close();
})();
