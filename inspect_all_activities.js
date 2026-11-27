const { chromium } = require('playwright');
const path = require('path');

const statePath = path.join(__dirname, 'auth_state_henri.json');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  const context = await browser.newContext({
    storageState: statePath,
    viewport: { width: 1366, height: 768 }
  });

  const page = await context.newPage();

  console.log('1. Buka daftar kelas di SEKOLAH DUMMY TRAINER 3...');
  await page.goto('https://belajarplus.com/admin/classes', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  const classes = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('a[href*="/admin/classes/"]')).map(a => ({
      name: a.innerText.trim(),
      href: a.getAttribute('href')
    }));
  });

  console.log('Daftar kelas ditemukan:', classes);

  // Periksa aktivitas di setiap kelas untuk mencari ujian yang memiliki banyak soal
  for (let c of classes.slice(0, 5)) {
    const classId = c.href.split('/').pop().split('?')[0];
    await page.goto(`https://belajarplus.com/admin/classes/${classId}?tab=aktivitas`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500);

    const activities = await page.evaluate(() => {
      const cards = Array.from(document.querySelectorAll('.border, .card, [role="article"]'));
      return cards.map(el => el.innerText.trim()).filter(t => t.includes('ulangan') || t.includes('Ujian') || t.includes('ASAS') || t.includes('Aktivitas'));
    });
    console.log(`Kelas [${c.name}]:`, activities);
  }

  await browser.close();
})();
