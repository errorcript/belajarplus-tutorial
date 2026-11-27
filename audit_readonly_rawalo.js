const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUT_DIR = path.resolve('output_pdf/AUDIT_RAWALO_27NOV');
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

(async () => {
  console.log('=== READ-ONLY AUDIT: SMAN 1 RAWALO (27 NOV 2026) ===');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const ctx = await browser.newContext({
    storageState: path.resolve('auth_state_henri.json'),
    viewport: { width: 1366, height: 850 }
  });
  const page = await ctx.newPage();

  // 1. Buka /admin dan switch ke SMAN 1 RAWALO (READ-ONLY)
  await page.goto('https://belajarplus.com/admin', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  const orgBtn = page.locator('header button').first();
  if (await orgBtn.isVisible().catch(() => false)) {
    await orgBtn.click();
    await page.waitForTimeout(1000);
    const searchIn = page.locator('input[placeholder*="Cari"], input[type="search"]').first();
    if (await searchIn.isVisible().catch(() => false)) {
      await searchIn.fill('rawalo');
      await page.waitForTimeout(1000);
    }
    const rawaloItems = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('button, [role="menuitem"], div')).filter(e => /rawalo/i.test(e.innerText)).map(e => e.innerText.trim().slice(0, 80));
    });
    console.log('Institusi Rawalo ditemukan:', rawaloItems.slice(0, 5));

    const targetOrg = page.locator('button:has-text("RAWALO"), [role="menuitem"]:has-text("RAWALO"), div:has-text("RAWALO")').last();
    if (await targetOrg.isVisible().catch(() => false)) {
      await targetOrg.click();
      await page.waitForTimeout(3500);
    }
  }

  console.log('Header aktif:', await page.evaluate(() => document.querySelector('header')?.innerText?.replace(/\n/g, ' | ') || ''));
  await page.screenshot({ path: path.join(OUT_DIR, '01_rawalo_dashboard.png') });

  // 2. Buka /admin/submissions (Hasil Siswa - READ ONLY)
  await page.goto('https://belajarplus.com/admin/submissions', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);
  await page.screenshot({ path: path.join(OUT_DIR, '02_rawalo_submissions_list.png') });

  const subSummary = await page.evaluate(() => document.body.innerText.slice(0, 2200));
  console.log('\n=== RINGKASAN /admin/submissions SMAN 1 RAWALO ===\n', subSummary);

  // Ambil daftar link /result/... yang ada di halaman
  const resultLinks = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('a[href*="/result/"]')).map(a => ({
      href: a.getAttribute('href'),
      rowText: a.closest('tr, div.rounded-2xl, div.border')?.innerText?.replace(/\s+/g, ' ').slice(0, 180) || ''
    }));
  });
  console.log('\nResult links ditemukan:', resultLinks.slice(0, 8));

  // 3. Buka maksimal 2 hasil siswa terbaru (READ-ONLY) & baca rincian LJK
  const uniqueHrefs = [...new Set(resultLinks.map(r => r.href))].slice(0, 2);
  for (let i = 0; i < uniqueHrefs.length; i++) {
    const url = 'https://belajarplus.com' + uniqueHrefs[i];
    console.log(`\n=== INSPECT RESULT #${i + 1} (READ-ONLY): ${url} ===`);
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000);
    const resText = await page.evaluate(() => document.body.innerText.slice(0, 2000));
    console.log(resText);
    await page.screenshot({ path: path.join(OUT_DIR, `03_rawalo_result_${i + 1}.png`), fullPage: true });

    // Buka modal Lihat LJK jika tombolnya ada (READ-ONLY)
    const ljkBtn = page.locator('button:has-text("Lihat LJK")').first();
    if (await ljkBtn.isVisible().catch(() => false)) {
      await ljkBtn.click();
      await page.waitForTimeout(3000);
      const ljkText = await page.evaluate(() => {
        const dlg = document.querySelector('[role="dialog"]');
        return dlg ? dlg.innerText.slice(0, 2500) : '';
      });
      console.log(`\n--- ISI MODAL LJK #${i + 1} ---\n`, ljkText);
      await page.screenshot({ path: path.join(OUT_DIR, `04_rawalo_ljk_modal_${i + 1}.png`) });
    }
  }

  await browser.close();
  console.log('\n✓ READ-ONLY AUDIT SMAN 1 RAWALO SELESAI (ZERO MUTATIONS).');
})();
