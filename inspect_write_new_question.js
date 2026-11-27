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

  const exerciseUrl = 'https://belajarplus.com/admin/exercises/56f4ba32-e7ec-4140-adbc-f492656d7abb?from=&fromClass=';
  await page.goto(exerciseUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Klik Tulis Soal Baru
  console.log('1. Klik Tulis Soal Baru...');
  const newQuestionBtn = page.locator('button:has-text("Tulis Soal Baru")').first();
  await newQuestionBtn.click();
  await page.waitForTimeout(2000);

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'tulis_soal_baru_form.png') });

  const formState = await page.evaluate(() => {
    return {
      text: document.body.innerText.slice(0, 700),
      buttons: Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim()).filter(Boolean),
      inputs: Array.from(document.querySelectorAll('input, textarea, [contenteditable="true"]')).map(el => ({
        tag: el.tagName,
        type: el.getAttribute('type'),
        placeholder: el.getAttribute('placeholder'),
        className: el.className
      }))
    };
  });
  console.log('Form Tulis Soal Baru:\n', JSON.stringify(formState, null, 2));

  await browser.close();
})();
