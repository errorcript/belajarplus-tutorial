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

  const url = 'https://belajarplus.com/admin/exercises/56f4ba32-e7ec-4140-adbc-f492656d7abb?from=&fromClass=';
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Scroll ke paling bawah
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1000);

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'exercise_bottom_full.png'), fullPage: true });

  const allClickables = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('a, button, [role="button"]')).map(el => ({
      tag: el.tagName,
      text: el.innerText.trim(),
      href: el.getAttribute('href'),
      className: el.className
    })).filter(x => x.text.length > 0 && x.text.length < 50);
  });
  console.log('All Clickables at bottom:\n', JSON.stringify(allClickables, null, 2));

  await browser.close();
})();
