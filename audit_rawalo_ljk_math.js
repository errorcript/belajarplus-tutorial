const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUT_DIR = path.resolve('output_pdf/AUDIT_RAWALO_27NOV');

(async () => {
  console.log('=== READ-ONLY LJK AUDIT: 3 SISWA SMAN 1 RAWALO (27 NOV 2026) ===');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const ctx = await browser.newContext({
    storageState: path.resolve('auth_state_henri.json'),
    viewport: { width: 1366, height: 850 }
  });
  const page = await ctx.newPage();

  // Pastikan di SMAN 1 RAWALO
  await page.goto('https://belajarplus.com/admin/submissions', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  const hdr = await page.evaluate(() => document.querySelector('header')?.innerText || '');
  if (!hdr.includes('RAWALO')) {
    await page.locator('header button').first().click();
    await page.waitForTimeout(800);
    const searchIn = page.locator('input[placeholder*="Cari"], input[type="search"]').first();
    if (await searchIn.isVisible().catch(() => false)) {
      await searchIn.fill('rawalo');
      await page.waitForTimeout(800);
    }
    await page.locator('button:has-text("RAWALO"), [role="menuitem"]:has-text("RAWALO"), div:has-text("RAWALO")').last().click();
    await page.waitForTimeout(3000);
    await page.goto('https://belajarplus.com/admin/submissions', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2500);
  }

  // Ambil 3 baris pertama (tanggal 27/11/2026: Melly, Riski, Ayu) di tabel desktop
  const rows = page.locator('tbody tr');
  const rowCount = await rows.count();
  console.log('Total rows in desktop table:', rowCount);

  for (let i = 0; i < Math.min(3, rowCount); i++) {
    const row = rows.nth(i);
    const rowSummary = await row.innerText();
    console.log(`\n==============================`);
    console.log(`SISWA #${i + 1}: ${rowSummary.replace(/\s+/g, ' ').slice(0, 150)}`);

    const ljkBtn = row.locator('button:has-text("Lihat LJK")').first();
    if (await ljkBtn.isVisible().catch(() => false)) {
      await ljkBtn.click();
      await page.waitForTimeout(2500);

      // Parse seluruh baris LJK dari dialog modal
      const ljkData = await page.evaluate(() => {
        const dlg = document.querySelector('[role="dialog"]');
        if (!dlg) return null;
        const header = dlg.innerText.split('\n').slice(0, 12).join(' | ');
        const trs = Array.from(dlg.querySelectorAll('tbody tr')).map(tr => {
          const tds = Array.from(tr.querySelectorAll('td')).map(td => td.innerText.trim().replace(/\n+/g, ' | '));
          return tds;
        });
        return { header, totalItems: trs.length, items: trs };
      });

      if (ljkData) {
        console.log('Modal Header:', ljkData.header);
        console.log(`Total soal di LJK: ${ljkData.totalItems}`);
        ljkData.items.forEach(it => console.log('  ', it.join('  ||  ')));

        // Hitung ulang matematika skor dari kolom Nilai (% bobot & Bobot X)
        let sumEarned = 0;
        let sumPoints = 0;
        let parsedCount = 0;
        for (const it of ljkData.items) {
          const nilaiCol = it[3] || '';
          const pctMatch = nilaiCol.match(/([\d.]+)%\s*bobot/i);
          const bobotMatch = nilaiCol.match(/Bobot\s*([\d.]+)/i);
          if (bobotMatch) {
            const pts = parseFloat(bobotMatch[1]);
            const ratio = pctMatch ? parseFloat(pctMatch[1]) / 100 : 0;
            sumEarned += ratio * pts;
            sumPoints += pts;
            parsedCount++;
          }
        }
        if (sumPoints > 0) {
          const calcPct = (sumEarned / sumPoints) * 100;
          console.log(`>>> HITUNG MANUAL RUMUS: sumEarned=${sumEarned.toFixed(4)}, sumPoints=${sumPoints}, Skor = ${calcPct.toFixed(2)}% (dari ${parsedCount} soal)`);
        }
      }

      await page.screenshot({ path: path.join(OUT_DIR, `04_rawalo_ljk_${i + 1}.png`) });
      // Tutup modal (Escape)
      await page.keyboard.press('Escape');
      await page.waitForTimeout(800);
    }
  }

  await browser.close();
  console.log('\n✓ Selesai audit LJK 3 siswa SMAN 1 Rawalo (100% READ-ONLY).');
})();
