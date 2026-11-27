const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const context = await browser.newContext({
    storageState: path.join(__dirname, 'auth_state_henri.json')
  });
  const page = await context.newPage();
  await page.goto('https://belajarplus.com/admin/exercises/56f4ba32-e7ec-4140-adbc-f492656d7abb?from=&fromClass=', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  const data = await page.evaluate(() => {
    const text = document.body.innerText;
    const settings = [];
    document.querySelectorAll('input, select, textarea').forEach(el => {
      let label = '';
      if (el.id) {
        const lblEl = document.querySelector(`label[for="${el.id}"]`);
        if (lblEl) label = lblEl.innerText.trim();
      }
      if (!label && el.closest('label')) {
        label = el.closest('label').innerText.trim();
      }
      if (!label && el.parentElement) {
        label = el.parentElement.innerText.trim();
      }
      settings.push({
        tag: el.tagName,
        type: el.type,
        name: el.name,
        value: el.value,
        checked: el.checked,
        label: label.substring(0, 100).replace(/\n/g, ' ')
      });
    });

    return { text, settings };
  });

  console.log('=== SETTINGS SUMMARY ===');
  data.settings.forEach(s => {
    if (s.checked || s.type === 'radio' || s.label.toLowerCase().includes('mode') || s.label.toLowerCase().includes('terkunci') || s.label.toLowerCase().includes('standar')) {
      console.log(JSON.stringify(s));
    }
  });

  console.log('=== FILTER TEXT ===');
  const lines = data.text.split('\n').filter(l => /mode|terkunci|standar|seb|keamanan|pengawasan|kunci|fullscreen|layar/i.test(l));
  console.log(lines.slice(0, 30));

  await browser.close();
})();
