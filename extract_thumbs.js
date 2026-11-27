const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function extractVideoThumbnails() {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage();
  
  const videos = [
    { file: 'VID-20261120-WA0096.mp4', out: 'thumb_seb_aac_error.jpg' },
    { file: 'VID-20261120-WA0094.mp4', out: 'thumb_seb_wrong_pwd.jpg' },
    { file: 'VID-20261116-WA0034.mp4', out: 'thumb_uraian_submit_stuck.jpg' },
    { file: 'VID-20261120-WA0029.mp4', out: 'thumb_alarm_autofill.jpg' },
    { file: 'VID-20261120-WA0095.mp4', out: 'thumb_browser_fouc.jpg' },
  ];

  for (const v of videos) {
    const videoPath = path.resolve('wa_grup_extracted', v.file);
    if (!fs.existsSync(videoPath)) {
      console.log('Video not found:', v.file);
      continue;
    }
    const html = `
      <!DOCTYPE html>
      <html>
      <body style="margin:0; background:black;">
        <video id="v" src="file:///${videoPath.replace(/\\/g, '/')}" muted preload="auto" playsinline></video>
        <canvas id="c"></canvas>
      </body>
      </html>
    `;
    await page.setContent(html);
    try {
      await page.waitForFunction(() => {
        const vid = document.getElementById('v');
        return vid && vid.readyState >= 1;
      }, { timeout: 10000 });

      await page.evaluate(() => {
        const vid = document.getElementById('v');
        vid.currentTime = 1.0;
      });
      await page.waitForTimeout(1000);

      const dataUrl = await page.evaluate(() => {
        const vid = document.getElementById('v');
        const canvas = document.getElementById('c');
        canvas.width = vid.videoWidth || 720;
        canvas.height = vid.videoHeight || 1280;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/jpeg', 0.85);
      });

      const base64Data = dataUrl.replace(/^data:image\/jpeg;base64,/, '');
      fs.writeFileSync(path.resolve('wa_grup_extracted', v.out), base64Data, 'base64');
      console.log('Saved thumbnail:', v.out);
    } catch (e) {
      console.error('Error on', v.file, e.message);
    }
  }

  await browser.close();
}

extractVideoThumbnails();
