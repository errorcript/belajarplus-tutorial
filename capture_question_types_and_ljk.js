const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUT_DIR = path.resolve('output_pdf/LAPORAN_PENILAIAN_BPLUS');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const ctx = await browser.newContext({
    storageState: path.resolve('auth_state_henri.json'),
    viewport: { width: 1366, height: 850 }
  });
  const page = await ctx.newPage();

  const resultChunks = new Set();
  page.on('response', res => {
    const u = res.url();
    if (u.includes('/assets/') && u.endsWith('.js')) resultChunks.add(u);
  });

  // 1. Capture form editor untuk tipe MCMA, PGK Kategori, Menjodohkan, dan Isian
  const newQUrl = 'https://belajarplus.com/admin/exercises/56f4ba32-e7ec-4140-adbc-f492656d7abb/question/new';
  await page.goto(newQUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  const typeSelect = page.locator('select').nth(2);
  for (const [val, fname] of [
    ['mcma', '05_tipe_mcma_parsial.png'],
    ['mcma_all_or_nothing', '06_tipe_mcma_all_or_nothing.png'],
    ['pgk_kategori', '07_tipe_pgk_kategori.png'],
    ['matching', '08_tipe_menjodohkan.png'],
    ['isian', '09_tipe_isian.png']
  ]) {
    await typeSelect.selectOption(val);
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT_DIR, fname), fullPage: true });
    console.log('✓ Captured:', fname);
  }

  // 2. Buka /admin/submissions dan klik "Lihat LJK" atau "Nilai sekarang"
  await page.goto('https://belajarplus.com/admin/submissions', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);

  const links = await page.evaluate(() => Array.from(document.querySelectorAll('a, button')).filter(e => /Lihat LJK|Nilai sekarang/i.test(e.innerText)).map(e => ({ text: e.innerText.trim(), href: e.getAttribute('href') })));
  console.log('Submission action links:', links);

  const ljkBtn = page.locator('a:has-text("Lihat LJK"), button:has-text("Lihat LJK"), a:has-text("Nilai sekarang"), button:has-text("Nilai sekarang")').first();
  if (await ljkBtn.isVisible().catch(() => false)) {
    await ljkBtn.click();
    await page.waitForTimeout(3500);
    console.log('Opened result URL:', page.url());
    await page.screenshot({ path: path.join(OUT_DIR, '03_halaman_penilaian_detail.png'), fullPage: true });
  }

  // Simpan chunk baru dari halaman /result/...
  for (const url of resultChunks) {
    const code = await page.evaluate(async u => { try { return await (await fetch(u)).text(); } catch { return ''; } }, url);
    if (/(penilaian|isian|mcma|pgk_kategori|matching|0\s*-\s*1|0–1|bobot|score|maxScore)/i.test(code)) {
      const name = url.split('/').pop();
      fs.writeFileSync(path.join(OUT_DIR, `chunk_${name}`), code, 'utf8');
    }
  }

  await browser.close();
  console.log('✓ Selesai capture semua tipe soal & halaman LJK!');
})();
