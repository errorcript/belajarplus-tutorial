const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const ctx = await browser.newContext({
    storageState: path.resolve('auth_state_henri.json'),
    viewport: { width: 1366, height: 768 }
  });
  const page = await ctx.newPage();

  page.on('response', async res => {
    if (res.url().includes('_serverFn') || res.url().includes('/api/')) {
      if (res.request().method() === 'POST') {
        let body = '';
        try { body = (await res.text()).slice(0, 300); } catch {}
        console.log(`[POST ${res.status()}] ${res.url().split('?')[0]} => ${body}`);
      }
    }
  });

  await page.goto('https://belajarplus.com/admin/classes/ce705e2d-a972-40b8-9f93-3b723f9fd046?tab=aktivitas', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // List semua elemen yang teksnya persis "Terbit"
  const terbitEls = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('button, [role="radio"], label, span')).filter(el => el.innerText.trim() === 'Terbit').map((el, i) => ({
      index: i,
      tag: el.tagName,
      role: el.getAttribute('role'),
      disabled: el.disabled,
      ariaChecked: el.getAttribute('aria-checked'),
      className: el.className,
      parentText: el.parentElement ? el.parentElement.innerText.trim().slice(0, 80) : ''
    }));
  });
  console.log('Elemen "Terbit" ditemukan:', JSON.stringify(terbitEls, null, 2));

  // Klik elemen button "Terbit" yang persis
  const exactTerbit = page.locator('button:text-is("Terbit")').first();
  if (await exactTerbit.isVisible()) {
    console.log('Klik button:text-is("Terbit")...');
    await exactTerbit.click();
    await page.waitForTimeout(3000);
  }

  // Cek toast / alert
  const alerts = await page.evaluate(() => Array.from(document.querySelectorAll('[role="alert"], [role="status"], [data-sonner-toast]')).map(e => e.innerText));
  console.log('Alerts/Toasts:', alerts);

  // Reload & cek ulang
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  const statusAfter = await page.evaluate(() => {
    const idx = document.body.innerText.indexOf('AKTIVITAS SOAL');
    return idx >= 0 ? document.body.innerText.slice(idx, idx + 350) : '';
  });
  console.log('Status setelah klik exactTerbit + reload:\n', statusAfter);

  await browser.close();
})();
