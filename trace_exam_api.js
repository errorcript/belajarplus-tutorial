const { chromium, devices } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  console.log('=== TRACING EXACT EXAM APIS & SERVERFNS ===');

  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  const iPhone = devices['iPhone 14'];
  const mobileContext = await browser.newContext({
    storageState: path.join(__dirname, 'auth_state_student.json'),
    ...iPhone,
    hasTouch: true,
    isMobile: true
  });
  const page = await mobileContext.newPage();

  const apiLogs = [];

  page.on('request', req => {
    const url = req.url();
    if (url.includes('_serverFn') || url.includes('/api/') || url.includes('supabase.co')) {
      apiLogs.push({
        time: new Date().toISOString(),
        type: 'REQ',
        method: req.method(),
        url: url,
        headers: req.headers(),
        postData: req.postData()
      });
    }
  });

  page.on('response', async res => {
    const url = res.url();
    if (url.includes('_serverFn') || url.includes('/api/')) {
      let body = '';
      try {
        body = await res.text();
      } catch (e) {}
      apiLogs.push({
        time: new Date().toISOString(),
        type: 'RES',
        status: res.status(),
        url: url,
        bodySnippet: body.slice(0, 300)
      });
    }
  });

  const examUrl = 'https://belajarplus.com/preview/56f4ba32-e7ec-4140-adbc-f492656d7abb?class=ce705e2d-a972-40b8-9f93-3b723f9fd046';
  await page.goto(examUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Simpan opsi jawaban Soal 1
  const optB = page.locator('button, div, label').filter({ hasText: /Melepas ikatan sesi/i }).first();
  if (await optB.isVisible().catch(() => false)) {
    await optB.click({ force: true });
    await page.waitForTimeout(1000);
  }

  // Klik Berikutnya
  const nextBtn = page.locator('button:has-text("Berikutnya")').first();
  if (await nextBtn.isVisible().catch(() => false)) {
    await nextBtn.click({ force: true });
    await page.waitForTimeout(1000);
  }

  // Tulis esai
  const textarea = page.locator('textarea').first();
  if (await textarea.isVisible().catch(() => false)) {
    await textarea.fill('Testing stress load socket API autosave.');
    await page.waitForTimeout(1500);
  }

  // Buka Halaman Tinjau
  const reviewBtn = page.locator('button:has-text("Ke halaman tinjau"), button:has-text("Tinjau")').first();
  if (await reviewBtn.isVisible().catch(() => false)) {
    await reviewBtn.click({ force: true });
    await page.waitForTimeout(1500);
  }

  fs.writeFileSync(path.join(__dirname, 'exam_api_trace.json'), JSON.stringify(apiLogs, null, 2), 'utf8');
  console.log(`Trace selesai! Berhasil merekam ${apiLogs.length} events ke exam_api_trace.json`);

  await browser.close();
})();
