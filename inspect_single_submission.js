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

  await page.goto('https://belajarplus.com/admin/submissions', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Ambil detail baris tabel
  const tableData = await page.evaluate(() => {
    const rows = Array.from(document.querySelectorAll('tbody tr, [role="row"]'));
    return rows.map(r => ({
      text: r.innerText.replace(/\n+/g, ' | '),
      buttons: Array.from(r.querySelectorAll('a, button')).map(b => ({ text: b.innerText, href: b.getAttribute('href') }))
    }));
  });
  console.log('Submission Table Data:\n', JSON.stringify(tableData, null, 2));

  // Klik tombol aksi pertama jika ada
  if (tableData.length > 0 && tableData[0].buttons.length > 0) {
    const firstHref = tableData[0].buttons[0].href;
    console.log('Navigating to first action href:', firstHref);
    if (firstHref) {
      await page.goto('https://belajarplus.com' + firstHref, { waitUntil: 'networkidle' });
    } else {
      await page.locator('tbody tr button, tbody tr a').first().click();
    }
    await page.waitForTimeout(2500);
    await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'uji_khansa_henri', 'khansa_05_detail_koreksi_jawaban.png'), fullPage: true });

    const detailText = await page.evaluate(() => document.body.innerText);
    console.log('Detail Koreksi Jawaban Text:\n', detailText.substring(0, 1500));
  }

  await browser.close();
})();
