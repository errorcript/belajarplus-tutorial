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

  const classId = 'ce705e2d-a972-40b8-9f93-3b723f9fd046';
  console.log('1. Buka kelas khusus baru di tab ringkasan & anggota...');
  await page.goto(`https://belajarplus.com/admin/classes/${classId}?tab=ringkasan`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Ambil info kode kelas
  const classSummary = await page.evaluate(() => {
    return {
      text: document.body.innerText.slice(0, 500)
    };
  });
  console.log('Ringkasan Kelas Baru:\n', classSummary.text);

  // Buka tab anggota
  console.log('2. Buka tab anggota...');
  await page.goto(`https://belajarplus.com/admin/classes/${classId}?tab=anggota`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  const memberButtons = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('button, a')).map(b => b.innerText.trim()).filter(Boolean);
  });
  console.log('Tombol di tab anggota:', memberButtons);

  // Klik Tambah Siswa / Anggota jika ada
  const addMemberBtn = page.locator('button:has-text("Tambah"), button:has-text("Undang"), button:has-text("Kelola")').first();
  if (await addMemberBtn.isVisible().catch(() => false)) {
    console.log('Klik Tambah Siswa...');
    await addMemberBtn.click();
    await page.waitForTimeout(2000);

    // Ambil dialog
    const modalText = await page.evaluate(() => {
      const d = document.querySelector('[role="dialog"]') || document.body;
      return d.innerText.slice(0, 500);
    });
    console.log('Modal Tambah Siswa:', modalText);

    // Jika ada tombol Pilih Semua atau centang siswa, tambahkan beberapa siswa dummy
    const checkAllBtn = page.locator('[role="dialog"] button:has-text("Pilih semua"), [role="dialog"] input[type="checkbox"]').first();
    if (await checkAllBtn.isVisible().catch(() => false)) {
      await checkAllBtn.click();
      await page.waitForTimeout(1000);
      const saveMember = page.locator('[role="dialog"] button:has-text("Simpan"), [role="dialog"] button:has-text("Tambahkan")').first();
      if (await saveMember.isVisible().catch(() => false)) {
        await saveMember.click();
        await page.waitForTimeout(2000);
        console.log('Siswa berhasil ditambahkan ke kelas!');
      }
    }
  }

  // Cek daftar siswa yang ada di kelas sekarang
  const studentList = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('table tr, .member-card, td')).map(e => e.innerText.trim()).filter(Boolean).slice(0, 20);
  });
  console.log('Daftar Anggota Kelas Sekarang:', studentList);

  await browser.close();
})();
