const { chromium } = require('playwright');
const path = require('path');

(async () => {
  console.log('=== INSPECT TEACHER SUBMISSIONS & PENILAIAN ===');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const context = await browser.newContext({
    storageState: path.join(__dirname, 'auth_state_henri.json'),
    viewport: { width: 1366, height: 768 }
  });
  const page = await context.newPage();

  // Buka detail latihan / asesmen
  const exerciseUrl = 'https://belajarplus.com/admin/exercises/56f4ba32-e7ec-4140-adbc-f492656d7abb?from=&fromClass=';
  await page.goto(exerciseUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Ambil screenshot latihan
  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'uji_khansa_henri', '01_guru_exercise_detail.png'), fullPage: true });

  // Cari link Hasil Siswa / Penilaian / Submissions
  const links = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('a, button')).map(el => ({
      text: el.innerText.trim(),
      href: el.getAttribute('href')
    })).filter(x => /hasil|nilai|siswa|submission|penilaian/i.test(x.text) || /submissions/i.test(x.href || ''));
  });
  console.log('Links hasil siswa di exercise:\n', JSON.stringify(links, null, 2));

  // Buka menu Hasil Siswa di sidebar: /admin/student-results
  await page.goto('https://belajarplus.com/admin/student-results', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'uji_khansa_henri', '02_guru_student_results.png'), fullPage: true });

  const resultsText = await page.evaluate(() => document.body.innerText.substring(0, 1500));
  console.log('Student Results page text:\n', resultsText);

  await browser.close();
})();
