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

  const classId = 'ce705e2d-a972-40b8-9f93-3b723f9fd046';
  await page.goto(`https://belajarplus.com/admin/classes/${classId}?tab=aktivitas`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Klik Buat Aktivitas Soal
  await page.locator('button:has-text("Buat Aktivitas Soal")').first().click();
  await page.waitForTimeout(1000);

  // Isi Judul Aktivitas
  const title = 'SIMULASI ASAS QA TRAINER (PG & ESAI)';
  console.log('Mengisi judul:', title);
  await page.locator('input[placeholder*="Latihan"]').fill(title);
  await page.waitForTimeout(500);

  // Klik Buat & tulis soal
  console.log('Klik Buat & tulis soal...');
  await page.locator('button:has-text("Buat & tulis soal")').click();
  await page.waitForTimeout(4000);

  console.log('URL Editor Soal:', page.url());
  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'halaman_penulis_soal.png') });

  // Inspeksi elemen editor soal
  const editorState = await page.evaluate(() => {
    return {
      title: document.title,
      h1: Array.from(document.querySelectorAll('h1, h2, h3, h4')).map(h => h.innerText.trim()).filter(Boolean),
      buttons: Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim()).filter(Boolean),
      inputs: Array.from(document.querySelectorAll('input, textarea, [contenteditable="true"]')).map(el => ({
        tag: el.tagName,
        type: el.getAttribute('type'),
        placeholder: el.getAttribute('placeholder')
      }))
    };
  });
  console.log('Struktur Editor Soal:\n', JSON.stringify(editorState, null, 2));

  await browser.close();
})();
