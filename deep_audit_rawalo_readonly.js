const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUT_DIR = path.resolve('output_pdf/AUDIT_RAWALO_27NOV');
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

(async () => {
  console.log('=== DEEP READ-ONLY AUDIT: SMAN 1 RAWALO ===');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const ctx = await browser.newContext({
    storageState: path.resolve('auth_state_henri.json'),
    viewport: { width: 1366, height: 850 }
  });
  const page = await ctx.newPage();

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

  // Screenshot overview stats & filter
  await page.screenshot({ path: path.join(OUT_DIR, '02_rawalo_submissions_list.png') });

  const rows = page.locator('tbody tr');
  const rowCount = await rows.count();
  const auditResults = [];

  // Audit 10 baris terbaru (26-27 Nov)
  for (let i = 0; i < Math.min(10, rowCount); i++) {
    const row = rows.nth(i);
    const cells = await row.locator('td').allInnerTexts();
    const student = (cells[0] || '').trim();
    const kelas = (cells[1] || '').replace(/\s+/g, ' ').trim();
    const aktivitas = (cells[2] || '').trim();
    const guru = (cells[3] || '').trim();
    const status = (cells[4] || '').replace(/\s+/g, ' ').trim();
    const skorCell = (cells[6] || '').replace(/\s+/g, ' ').trim();
    const waktu = (cells[7] || '').trim();

    const ljkBtn = row.locator('button:has-text("Lihat LJK")').first();
    let calcPct = null;
    let sumEarned = 0;
    let sumPoints = 0;
    let totalItems = 0;
    let counts = { correct: 0, partial: 0, wrong: 0, pending: 0 };

    if (await ljkBtn.isVisible().catch(() => false)) {
      await ljkBtn.click();
      await page.waitForTimeout(2200);

      const ljkData = await page.evaluate(() => {
        const dlg = document.querySelector('[role="dialog"]');
        if (!dlg) return null;
        const trs = Array.from(dlg.querySelectorAll('tbody tr')).map(tr =>
          Array.from(tr.querySelectorAll('td')).map(td => td.innerText.trim().replace(/\n+/g, ' | '))
        );
        return { trs };
      });

      if (ljkData) {
        totalItems = ljkData.trs.length;
        for (const it of ljkData.trs) {
          const nilaiCol = it[3] || '';
          if (nilaiCol.includes('Benar penuh')) counts.correct++;
          else if (nilaiCol.includes('Benar sebagian')) counts.partial++;
          else if (nilaiCol.includes('Salah')) counts.wrong++;
          else counts.pending++;

          const pctMatch = nilaiCol.match(/([\d.]+)%\s*bobot/i);
          const bobotMatch = nilaiCol.match(/Bobot\s*([\d.]+)/i);
          if (bobotMatch) {
            const pts = parseFloat(bobotMatch[1]);
            const ratio = pctMatch ? parseFloat(pctMatch[1]) / 100 : 0;
            sumEarned += ratio * pts;
            sumPoints += pts;
          }
        }
        if (sumPoints > 0) calcPct = Math.round((sumEarned / sumPoints) * 10000) / 100;
      }

      // Khusus Siswa #2 (Riski Anggraeni) & #3 (AYU NUR FADILA), klik tab "Lembar soal lengkap" & cek Soal 6 dan 18
      if (i === 1 || i === 2) {
        const detailTab = page.locator('[role="dialog"] button:has-text("Lembar soal lengkap")').first();
        if (await detailTab.isVisible().catch(() => false)) {
          await detailTab.click();
          await page.waitForTimeout(1800);
          // Scroll ke Soal 6 di dalam dialog
          const soal6Info = await page.evaluate(() => {
            const dlg = document.querySelector('[role="dialog"]');
            if (!dlg) return '';
            const secs = Array.from(dlg.querySelectorAll('section'));
            const s6 = secs[5];
            const s18 = secs[17];
            if (s6) s6.scrollIntoView();
            return `SOAL 6:\n${s6 ? s6.innerText : 'N/A'}\n\nSOAL 18:\n${s18 ? s18.innerText : 'N/A'}`;
          });
          console.log(`\n--- DETAIL MCMA (${student}) ---\n${soal6Info}`);
          await page.waitForTimeout(500);
          await page.screenshot({ path: path.join(OUT_DIR, `05_rawalo_mcma_detail_${i + 1}.png`) });
        }
      }

      await page.keyboard.press('Escape');
      await page.waitForTimeout(600);
    }

    const rec = { no: i + 1, student, kelas, aktivitas, guru, status, skorCell, waktu, totalItems, counts, sumEarned: Number(sumEarned.toFixed(2)), sumPoints, calcPct };
    auditResults.push(rec);
    console.log(`[${i + 1}] ${student} | ${aktivitas} | Platform: ${skorCell} | Hitung LJK: ${calcPct}% (${sumEarned.toFixed(2)}/${sumPoints}) | Status:`, counts);
  }

  fs.writeFileSync(path.join(OUT_DIR, 'audit_rawalo_10_rows.json'), JSON.stringify(auditResults, null, 2), 'utf8');
  await browser.close();
  console.log('\n✓ Audit menyeluruh 10 submission selesai (ZERO MUTATIONS).');
})();
