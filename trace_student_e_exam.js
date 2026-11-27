const { chromium, devices } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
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
        method: req.method(),
        url: url,
        postData: req.postData()
      });
    }
  });

  page.on('response', async res => {
    const url = res.url();
    if (url.includes('_serverFn')) {
      let body = '';
      try { body = await res.text(); } catch (e) {}
      apiLogs.push({
        time: new Date().toISOString(),
        status: res.status(),
        url: url,
        bodySnippet: body.slice(0, 300)
      });
    }
  });

  const examUrl = 'https://belajarplus.com/e/56f4ba32-e7ec-4140-adbc-f492656d7abb?class=ce705e2d-a972-40b8-9f93-3b723f9fd046';
  await page.goto(examUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);

  // Ambil screenshot
  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'trace_student_e_exam.png') });

  fs.writeFileSync(path.join(__dirname, 'student_e_trace.json'), JSON.stringify(apiLogs, null, 2), 'utf8');
  console.log(`Student E Trace selesai! Ditemukan ${apiLogs.length} events`);

  await browser.close();
})();
