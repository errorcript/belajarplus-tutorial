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

  const newQuestionUrl = 'https://belajarplus.com/admin/exercises/56f4ba32-e7ec-4140-adbc-f492656d7abb/question/new?fromClass=&from=';
  console.log('Membuka URL Tulis Soal Baru:', newQuestionUrl);
  await page.goto(newQuestionUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);

  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'form_tulis_soal_langsung.png'), fullPage: true });

  const formInputs = await page.evaluate(() => {
    return {
      title: document.title,
      h1: Array.from(document.querySelectorAll('h1, h2, h3')).map(h => h.innerText.trim()).filter(Boolean),
      buttons: Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim()).filter(Boolean),
      selects: Array.from(document.querySelectorAll('select')).map(s => s.innerText.trim()),
      inputs: Array.from(document.querySelectorAll('input, textarea, [contenteditable="true"]')).map(el => ({
        tag: el.tagName,
        type: el.getAttribute('type'),
        placeholder: el.getAttribute('placeholder'),
        name: el.getAttribute('name')
      }))
    };
  });
  console.log('Detail Form Soal Baru:\n', JSON.stringify(formInputs, null, 2));

  await browser.close();
})();
