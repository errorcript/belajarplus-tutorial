const { chromium } = require('playwright');
const path = require('path');

(async () => {
  console.log('=== MEMULAI PENULISAN SOAL DI KELAS KHUSUS QA TRAINER ===');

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

  // ==========================================
  // SOAL 1: PILIHAN GANDA (SINGLE DEVICE RESET)
  // ==========================================
  console.log('1. Menulis Soal 1 (Pilihan Ganda - Reset Perangkat)...');
  await page.goto(newQuestionUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);

  // Pilih mapel
  const mapelSelect = page.locator('select').nth(1);
  await mapelSelect.selectOption({ index: 1 });
  await page.waitForTimeout(500);

  // Ambil semua editor contenteditable
  const editors = page.locator('div[contenteditable="true"]');
  console.log('Total contenteditable editors:', await editors.count());

  // Editor 0: Pertanyaan
  await editors.nth(0).click();
  await editors.nth(0).fill('Apa fungsi utama fitur "Reset Perangkat" pada mode ujian satu perangkat per siswa di BelajarPlus?');
  await page.waitForTimeout(300);

  // Editor 1: Opsi A
  await editors.nth(1).click();
  await editors.nth(1).fill('Mereset timer dan hitungan mundur ujian siswa ke awal');
  await page.waitForTimeout(300);

  // Editor 2: Opsi B (KUNCI BENAR)
  await editors.nth(2).click();
  await editors.nth(2).fill('Melepas ikatan sesi perangkat lama agar siswa diizinkan berpindah ke perangkat/HP baru');
  await page.waitForTimeout(300);

  // Editor 3: Opsi C
  await editors.nth(3).click();
  await editors.nth(3).fill('Membuka lembar jawaban baru dan menghapus draf lokal siswa');
  await page.waitForTimeout(300);

  // Editor 4: Opsi D
  await editors.nth(4).click();
  await editors.nth(4).fill('Mengubah bobot KKM nilai siswa menjadi nilai sempurna');
  await page.waitForTimeout(300);

  // Klik tombol Kunci pada Opsi B (tombol kunci kedua)
  const kunciButtons = page.locator('button:has-text("Kunci")');
  console.log('Total tombol Kunci:', await kunciButtons.count());
  if (await kunciButtons.count() >= 2) {
    await kunciButtons.nth(1).click(); // Pilih Opsi B
    console.log('Kunci jawaban Opsi B berhasil dipilih!');
  }

  await page.waitForTimeout(500);

  // Klik Simpan Soal 1
  console.log('Menyimpan Soal 1...');
  const saveBtn = page.locator('button:has-text("Simpan")').last();
  await saveBtn.click();
  await page.waitForTimeout(3000);

  console.log('URL setelah simpan Soal 1:', page.url());

  // ==========================================
  // SOAL 2: ESAI / URAIAN (AUTO-SUBMIT CLIENT TIMER)
  // ==========================================
  console.log('\n2. Menulis Soal 2 (Esai / Uraian)...');
  await page.goto(newQuestionUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);

  // Pilih mapel
  const mapelSelect2 = page.locator('select').nth(1);
  await mapelSelect2.selectOption({ index: 1 });
  await page.waitForTimeout(500);

  // Ubah tipe soal ke Isian / Tugas (Esai)
  const typeSelect = page.locator('select').nth(2);
  const typeOptions = await typeSelect.locator('option').allInnerTexts();
  console.log('Pilihan Tipe Soal:', typeOptions);
  
  // Cari index Isian / Tugas
  const isianIdx = typeOptions.findIndex(t => t.includes('Isian') || t.includes('Tugas') || t.includes('Uraian'));
  if (isianIdx !== -1) {
    await typeSelect.selectOption({ index: isianIdx });
    await page.waitForTimeout(1000);
  }

  // Isi Pertanyaan Esai
  const editors2 = page.locator('div[contenteditable="true"]');
  await editors2.nth(0).click();
  await editors2.nth(0).fill('Jelaskan mengapa lembar ujian siswa tidak tersubmit otomatis jika HP mati atau aplikasi diminimalkan sebelum waktu ujian berakhir, dan bagaimana 4 langkah proktor untuk memulihkannya jika jawaban belum terkirim?');
  await page.waitForTimeout(500);

  // Klik Simpan Soal 2
  console.log('Menyimpan Soal 2...');
  const saveBtn2 = page.locator('button:has-text("Simpan")').last();
  await saveBtn2.click();
  await page.waitForTimeout(3000);

  console.log('URL setelah simpan Soal 2:', page.url());

  // ==========================================
  // SETEL PENGATURAN MODE UJIAN & TERBITKAN
  // ==========================================
  const exerciseUrl = 'https://belajarplus.com/admin/exercises/56f4ba32-e7ec-4140-adbc-f492656d7abb?from=&fromClass=';
  await page.goto(exerciseUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Aktifkan Mode Ujian
  const modeUjianCheck = page.locator('label, div').filter({ hasText: /Mode Ujian/i }).locator('input[type="checkbox"]').first();
  if (await modeUjianCheck.isVisible().catch(() => false)) {
    const isChecked = await modeUjianCheck.isChecked();
    if (!isChecked) {
      await modeUjianCheck.check();
      console.log('Mode Ujian dicentang!');
    }
  }

  // Simpan pengaturan
  const saveSettingBtn = page.locator('button:has-text("Simpan pengaturan")').first();
  if (await saveSettingBtn.isVisible().catch(() => false)) {
    await saveSettingBtn.click();
    await page.waitForTimeout(1000);
  }

  // Simpan semua
  const saveAllBtn = page.locator('button:has-text("Simpan semua")').first();
  if (await saveAllBtn.isVisible().catch(() => false)) {
    await saveAllBtn.click();
    await page.waitForTimeout(2000);
  }

  // Ambil link pratinjau
  const previewLink = await page.locator('a:has-text("Pratinjau")').getAttribute('href');
  const fullPreviewUrl = previewLink.startsWith('http') ? previewLink : 'https://belajarplus.com' + previewLink;
  console.log('URL Pratinjau Ujian Baru:', fullPreviewUrl);

  // Ambil screenshot final exercise
  await page.screenshot({ path: path.join(__dirname, 'simulasi_screenshots', 'final_custom_exercise_ready.png'), fullPage: true });

  await browser.close();
})();
