const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const PDF_DIR = 'G:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS\\01_DOKUMEN_PANDUAN_PDF';
const SS_ARCHIVE_DIR = 'G:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS\\03_LAMPIRAN_GAMBAR_SCREENSHOT';
const WA_MEDIA_DIR = path.resolve('scratch_wa_media');
const PR_SS_DIR = path.resolve('output_pdf/PR_TRAINER_24NOV');
const STRESS_SS_DIR = path.resolve('output_pdf/STRESS_TEST_300_SISWA_ASAS/screenshots');

function toDataUri(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error('Missing image file: ' + filePath);
  }
  const ext = path.extname(filePath).toLowerCase() === '.png' ? 'png' : 'jpeg';
  const b64 = fs.readFileSync(filePath).toString('base64');
  return `data:image/${ext};base64,${b64}`;
}

function archivePhotos() {
  const copies = [
    [path.join(WA_MEDIA_DIR, 'IMG-20261124-WA0012.jpg'), 'IMG_12_Khansa_Bobot_4_vs_Skor_0_1.jpg'],
    [path.join(WA_MEDIA_DIR, 'IMG-20261124-WA0028.jpg'), 'IMG_13_Konteks_Sesi_Berbeda_iPhone.jpg'],
    [path.join(WA_MEDIA_DIR, 'IMG-20261124-WA0031.jpg'), 'IMG_14_BEP_Layar_Merah_Autofill_Esai.jpg'],
    [path.join(WA_MEDIA_DIR, 'IMG-20261124-WA0059.jpg'), 'IMG_15_Hasil_Siswa_Skor_0_Buka_Ulang.jpg'],
    [path.join(WA_MEDIA_DIR, 'IMG-20261124-WA0066.jpg'), 'IMG_16_BEP_Layar_Blank_Putih.jpg'],
    [path.join(WA_MEDIA_DIR, 'IMG-20261124-WA0036.jpg'), 'IMG_17_Latihan_Belum_Bisa_Dibuka_Draf.jpg'],
    [path.join(WA_MEDIA_DIR, 'IMG-20261126-WA0000.jpg'), 'IMG_18_Fitur_Baru_Simpan_Sementara_Unduh_LJK.jpg'],
    [path.join(WA_MEDIA_DIR, 'IMG-20261126-WA0009.jpg'), 'IMG_19_BEP_Memuat_Antrian_Pagi.jpg'],
    [path.join(WA_MEDIA_DIR, 'IMG-20261126-WA0026.jpg'), 'IMG_20_iOS_SEB_Bukan_Link_WA.jpg'],
    [path.join(WA_MEDIA_DIR, 'IMG-20261126-WA0038.jpg'), 'IMG_21_Menu_Belum_Berhasil_Dimuat.jpg']
  ];
  if (fs.existsSync(SS_ARCHIVE_DIR)) {
    for (const [src, destName] of copies) {
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, path.join(SS_ARCHIVE_DIR, destName));
      }
    }
    console.log('✓ Foto WA 24–26 Nov diarsipkan ke 03_LAMPIRAN_GAMBAR_SCREENSHOT');
  }
}

function injectSectionBeforeBodyEnd(html, markerId, sectionHtml) {
  const startMarker = `<!-- ${markerId}_START -->`;
  const endMarker = `<!-- ${markerId}_END -->`;
  const wrapped = `\n${startMarker}\n${sectionHtml}\n${endMarker}\n`;
  const regex = new RegExp(`${startMarker}[\\s\\S]*?${endMarker}`, 'g');
  if (regex.test(html)) {
    return html.replace(regex, wrapped.trim());
  }
  return html.replace(/<\/body>/i, `${wrapped}</body>`);
}

(async () => {
  archivePhotos();

  const imgBobot = toDataUri(path.join(WA_MEDIA_DIR, 'IMG-20261124-WA0012.jpg'));
  const imgKonteks = toDataUri(path.join(WA_MEDIA_DIR, 'IMG-20261124-WA0028.jpg'));
  const imgAutofill = toDataUri(path.join(WA_MEDIA_DIR, 'IMG-20261124-WA0031.jpg'));
  const imgSkor0 = toDataUri(path.join(WA_MEDIA_DIR, 'IMG-20261124-WA0059.jpg'));
  const imgBlank = toDataUri(path.join(WA_MEDIA_DIR, 'IMG-20261124-WA0066.jpg'));
  const imgDraf = toDataUri(path.join(WA_MEDIA_DIR, 'IMG-20261124-WA0036.jpg'));
  const imgSimpanUnduh = toDataUri(path.join(WA_MEDIA_DIR, 'IMG-20261126-WA0000.jpg'));
  const imgMemuat = toDataUri(path.join(WA_MEDIA_DIR, 'IMG-20261126-WA0009.jpg'));
  const imgSebIosWa = toDataUri(path.join(WA_MEDIA_DIR, 'IMG-20261126-WA0026.jpg'));
  const imgMenuError = toDataUri(path.join(WA_MEDIA_DIR, 'IMG-20261126-WA0038.jpg'));
  const imgPopupStandar = toDataUri(path.join(PR_SS_DIR, 'pr_04_annisa_notif_pelanggaran_tab.png'));
  const imgRealExam = toDataUri(path.join(STRESS_SS_DIR, 'real_student_02_started.png'));
  const imgChecklist = toDataUri(path.join(STRESS_SS_DIR, '01_pengaturan_mode_ujian_full_checklist.png'));

  // =========================================================================
  // 1. UPDATE 01_TROUBLESHOOTING_ASAS_MODE_STANDAR.html
  // =========================================================================
  const updateStandar = `
  <h2 style="background:#0f172a; color:#fff; padding:6px 10px; border-radius:5px; font-size:10.5pt; margin-top:16px;">
    UPDATE LAPANGAN TERBARU (24–26 NOVEMBER 2026) &mdash; MODE STANDAR
  </h2>

  <div class="case-container">
    <div class="case-header">
      <span class="case-title">A. FITUR BARU: Simpan Jawaban Sementara &amp; Unduh Lembar Jawab Terenkripsi</span>
      <span class="badge badge-success">Rilis 26 Nov</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgSimpanUnduh}" alt="Fitur Simpan Sementara dan Unduh Lembar Jawab" />
        <div style="font-size:7pt; color:#64748b; margin-top:3px;">Halaman Tinjau terbaru: tombol <em>Simpan Jawaban Sementara</em> &amp; <em>Unduh Lembar Jawab</em>.</div>
      </div>
      <div style="flex:1;">
        <ul class="step-list" style="margin:0;">
          <li><strong>Simpan Jawaban Sementara (Pindah Perangkat):</strong> Jika HP bermasalah dan ingin ganti perangkat, siswa <strong>wajib klik tombol "Simpan Jawaban Sementara"</strong> di halaman tinjau sebelum pindah HP. Saat login di HP baru, jawaban yang disimpan akan muncul kembali.</li>
          <li><strong>Unduh Lembar Jawab (Gagal Kirim ke Server):</strong> Jika jaringan/server error saat kirim jawaban, klik <strong>"Unduh Lembar Jawab"</strong> (file terenkripsi, tidak boleh diubah nama/isinya), serahkan ke pengawas/guru untuk di-upload di menu <strong>Hasil Siswa</strong>.</li>
        </ul>
      </div>
    </div>
  </div>

  <div class="case-container">
    <div class="case-header">
      <span class="case-title">B. Antrian Login Pagi / "Menu Belum Berhasil Dimuat" &amp; SOP Gelombang</span>
      <span class="badge badge-warning">SOP 26 Nov</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgMenuError}" alt="Menu Belum Berhasil Dimuat" />
        <div style="font-size:7pt; color:#64748b; margin-top:3px;">SMAN 1 Kebumen (07.51 WIB): Antrian akses serentak memicu <em>Menu belum berhasil dimuat</em>.</div>
      </div>
      <div style="flex:1;">
        <ul class="step-list" style="margin:0;">
          <li><strong>SOP Resmi Login Bertahap:</strong> Pastikan seluruh siswa sudah login dan masuk ke kelas ASAS <strong>sebelum pukul 07.15 WIB</strong>, lalu tombol <em>Mulai</em> ditekan bertahap sesuai jadwal jenjang.</li>
          <li><strong>Jangan Refresh Massal:</strong> Jika halaman lambat atau muncul <em>Menu belum berhasil dimuat</em>, tunggu antrian atau tekan <em>Coba lagi</em> secara individual—jangan menyuruh satu ruangan refresh bersamaan.</li>
        </ul>
      </div>
    </div>
  </div>

  <div class="case-container">
    <div class="case-header">
      <span class="case-title">C. Ghost Click Opsi E, Konteks Sesi Berbeda &amp; Status Masih Draf</span>
      <span class="badge badge-danger">Navigasi &amp; Sesi</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgKonteks}" alt="Konteks Sesi Berbeda" />
        <img src="${imgRealExam}" alt="Lembar Soal Siswa" style="margin-top:5px;" />
      </div>
      <div style="flex:1;">
        <div class="video-chip">📹 Rujukan Video: VID-20261125-WA0032.mp4, VID-20261125-WA0041.mp4, VID-20261126-WA0028.mp4</div>
        <ul class="step-list" style="margin:4px 0 0 0;">
          <li><strong>Ghost Click Opsi E:</strong> Jangan tap navigasi cepat-cepat (atau scroll menyamping di iOS Safari); jika tombol kirim macet, tunggu waktu habis agar sistem auto-submit.</li>
          <li><strong>Konteks Sesi Berbeda &amp; Pop-up Provider:</strong> Matikan auto-submit batas pelanggaran pada ujian Mode Standar (cukup catat log) agar siswa tidak terlempar karena pop-up operator.</li>
          <li><strong>"Latihan Belum Bisa Dibuka":</strong> Setelah memilih radio <em>Terbit</em> di Admin Kelas, guru wajib klik tombol <strong>Simpan status</strong> agar status tidak tertinggal di <em>Draf</em>.</li>
        </ul>
      </div>
    </div>
  </div>`;

  // =========================================================================
  // 2. UPDATE 02_TROUBLESHOOTING_ASAS_MODE_TERKUNCI.html
  // =========================================================================
  const updateTerkunci = `
  <h2 style="background:#0f172a; color:#fff; padding:6px 10px; border-radius:5px; font-size:10.5pt; margin-top:16px;">
    UPDATE LAPANGAN TERBARU (24–26 NOVEMBER 2026) &mdash; MODE TERKUNCI (BEP / SEB)
  </h2>

  <div class="case-container">
    <div class="case-header">
      <span class="case-title">A. iOS SEB Gagal "Konfigurasi Ujian Belum Dapat Digunakan" dari Link WhatsApp</span>
      <span class="badge badge-danger">iOS SEB (26 Nov)</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgSebIosWa}" alt="Panduan iOS SEB Safari Bukan Link WA" />
        <div style="font-size:7pt; color:#64748b; margin-top:3px;">Panduan resmi SMAN 1 Kebumen: jangan buka link ujian dari in-app browser WhatsApp.</div>
      </div>
      <div style="flex:1;">
        <div class="video-chip">📹 Rujukan Video: VID-20261126-WA0018.mp4</div>
        <ul class="step-list" style="margin:4px 0 0 0;">
          <li><strong>Akar Masalah:</strong> Siswa iPhone/iPad menekan link ujian langsung dari WhatsApp sehingga terbuka di <em>In-App Browser WhatsApp</em> tanpa token sesi Safari dan parameter <code>?class=...</code>.</li>
          <li><strong>Solusi Wajib:</strong> Minta siswa membuka aplikasi <strong>Safari utama</strong>, login ke subdomain sekolah (misal <code>https://smanegeri1kebumen.belajarplus.com</code>), buka menu <strong>Kelas</strong>, lalu klik aktivitas ujian dari dalam kelas.</li>
        </ul>
      </div>
    </div>
  </div>

  <div class="case-container">
    <div class="case-header">
      <span class="case-title">B. Kepencet Tombol Power 1x Tercatat 2x Pelanggaran &amp; Keyboard Freeze</span>
      <span class="badge badge-warning">Hardware / Keyboard</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgAutofill}" alt="Ujian Terkunci Autofill Keyboard" />
        <div style="font-size:7pt; color:#64748b; margin-top:3px;">Layar merah BEP + pop-up Kelola Sandi Google saat keyboard muncul.</div>
      </div>
      <div style="flex:1;">
        <div class="video-chip">📹 Rujukan Video: VID-20261126-WA0028.mp4 &amp; VID-20261126-WA0029.mp4</div>
        <ul class="step-list" style="margin:4px 0 0 0;">
          <li><strong>Tombol Power / Screen Off:</strong> Menekan tombol power mengunci layar (<em>sleep</em>) dan membangunkan layar kembali memicu 2 event transisi fokus (tercatat 2x pelanggaran). Setelan <em>Screen Timeout</em> HP wajib 10–30 menit.</li>
          <li><strong>Autofill &amp; Keyboard Freeze:</strong> Matikan fitur <em>Isi Otomatis Google (Autofill)</em> di setelan HP dan hindari <em>floating keyboard</em>. Update BEP di Play Store atau alihkan HP bermasalah ke <strong>Mode Standar</strong>.</li>
        </ul>
      </div>
    </div>
  </div>

  <div class="case-container">
    <div class="case-header">
      <span class="case-title">C. Layar Blank Putih / Stuck "Memuat..." di Aplikasi BEP</span>
      <span class="badge badge-info">WebView &amp; Antrian</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgBlank}" alt="Layar Blank Putih BEP" />
        <img src="${imgMemuat}" alt="BEP Stuck Memuat" style="margin-top:5px;" />
      </div>
      <div style="flex:1;">
        <ul class="step-list" style="margin:0;">
          <li><strong>Stuck "Memuat..." Pagi Hari:</strong> Terjadi akibat lonjakan antrian login serentak; tunggu antrian masuk tanpa menutup/refresh berulang.</li>
          <li><strong>Blank Putih Total:</strong> Keluar lewat tombol <em>KELUAR (PENGAWAS)</em>, cek <strong>Tanggal &amp; Waktu HP</strong> wajib set <em>Otomatis</em>, lalu update <em>Android System WebView</em> di Play Store.</li>
        </ul>
      </div>
    </div>
  </div>`;

  // =========================================================================
  // 3. UPDATE 03_PANDUAN_LENGKAP_TROUBLESHOOTING_ASAS_BELAJARPLUS.html
  // =========================================================================
  const updateLengkap = `
  <h2 style="background:#1e3a8a; color:#fff; padding:7px 11px; border-radius:5px; font-size:11pt; margin-top:18px;">
    BAB VIII: UPDATE TEMUAN LAPANGAN, FITUR BARU &amp; SOP RESMI (24–26 NOVEMBER 2026)
  </h2>

  <div class="case-container">
    <div class="case-header">
      <span class="case-title">1. FITUR BARU (26 Nov): Simpan Sementara &amp; Unduh Lembar Jawab Terenkripsi</span>
      <span class="badge badge-success">Solusi Anti-Hilang Jawaban</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgSimpanUnduh}" alt="Fitur Simpan Sementara dan Unduh Lembar Jawab" />
        <div style="font-size:7pt; color:#64748b; margin-top:3px;">Halaman Tinjau 26 Nov: tombol <em>Simpan Jawaban Sementara</em> &amp; <em>Unduh Lembar Jawab</em>.</div>
      </div>
      <div style="flex:1;">
        <ul class="step-list" style="margin:0;">
          <li><strong>Simpan Jawaban Sementara (Wajib Sebelum Ganti HP):</strong> Jika perangkat bermasalah dan siswa harus pindah HP, klik <strong>Simpan Jawaban Sementara</strong> terlebih dahulu sebelum ganti perangkat. Jawaban akan tersinkronisasi dan muncul kembali di HP baru.</li>
          <li><strong>Unduh Lembar Jawab + Upload Pemulihan:</strong> Jika pengiriman gagal karena gangguan server/jaringan, klik <strong>Unduh Lembar Jawab</strong> (file terenkripsi, jangan diubah nama/isinya). Serahkan file ke guru/proktor untuk di-upload lewat menu <strong>Hasil Siswa</strong> agar nilai tetap masuk.</li>
        </ul>
      </div>
    </div>
  </div>

  <div class="case-container">
    <div class="case-header">
      <span class="case-title">2. SOP Gelombang ASAS Serentak &amp; Penanganan Antrian Login Pagi</span>
      <span class="badge badge-info">SOP 26 Nov</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgMenuError}" alt="Menu Belum Berhasil Dimuat" />
        <img src="${imgMemuat}" alt="BEP Stuck Memuat" style="margin-top:5px;" />
      </div>
      <div style="flex:1;">
        <ul class="step-list" style="margin:0;">
          <li><strong>Login Sebelum 07.15 WIB:</strong> Siswa wajib login dan masuk ke kelas ASAS lebih awal (misal sebelum 07.15), lalu mulai mengerjakan secara bergelombang sesuai jenjang agar server tidak terkena lonjakan serentak.</li>
          <li><strong>Jangan Refresh Massal:</strong> Saat muncul layar <em>"Memuat..."</em> atau <em>"Menu belum berhasil dimuat"</em>, tunggu antrian masuk—jangan instruksikan refresh/login ulang bersamaan.</li>
        </ul>
      </div>
    </div>
  </div>

  <div class="case-container">
    <div class="case-header">
      <span class="case-title">3. iOS SEB "Konfigurasi Belum Dapat Digunakan", Power 1x = 2x Pelanggaran &amp; BEP</span>
      <span class="badge badge-danger">Mobile &amp; iOS</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgSebIosWa}" alt="Panduan iOS SEB Safari" />
        <img src="${imgAutofill}" alt="BEP Autofill Keyboard" style="margin-top:5px;" />
      </div>
      <div style="flex:1;">
        <div class="video-chip">📹 Rujukan Video: VID-20261126-WA0018.mp4, VID-20261126-WA0028.mp4, VID-20261126-WA0029.mp4</div>
        <ul class="step-list" style="margin:4px 0 0 0;">
          <li><strong>iOS SEB dari Link WA:</strong> Jangan buka ujian dari link mentah WhatsApp. Buka <strong>Safari utama</strong> &gt; masuk ke subdomain sekolah &gt; buka menu Kelas &gt; klik aktivitas ujian.</li>
          <li><strong>Tombol Power 1x = 2x Pelanggaran &amp; Keyboard Freeze:</strong> Kepencet tombol power memicu 2 event lock-unlock. Matikan Autofill Google (<em>Kelola Sandi</em>) dan set <em>Screen Timeout</em> 10–30 menit.</li>
          <li><strong>Blank Putih BEP (<code>IMG_16</code>):</strong> Set Jam/Tanggal HP otomatis &amp; update <em>Android System WebView</em>.</li>
        </ul>
      </div>
    </div>
  </div>

  <div class="case-container">
    <div class="case-header">
      <span class="case-title">4. Reset Perangkat Skor 0, Bobot 4 vs Nilai 0–1, &amp; Trap "Simpan Status"</span>
      <span class="badge badge-warning">Proktor &amp; Guru</span>
    </div>
    <div class="case-body">
      <div class="case-media">
        <img src="${imgSkor0}" alt="Daftar Hasil Siswa Skor 0" />
        <img src="${imgBobot}" alt="Bobot 4 vs Nilai 0-1" style="margin-top:5px;" />
      </div>
      <div style="flex:1;">
        <ul class="step-list" style="margin:0;">
          <li><strong>Reset Perangkat &amp; Buka Ulang:</strong> Reset Perangkat tanpa klik <em>Simpan Jawaban Sementara</em> membuat HP baru kosong (skor 0 jika ter-submit). Gunakan <strong>Buka Ulang</strong> (per 24 Nov sudah bisa <em>recover</em> nilai lama jika kepencet).</li>
          <li><strong>Bobot 4 vs Skor 0–1:</strong> Form nilai esai <code>0–1</code> adalah rasio kebenaran (<code>1 &times; 4 = 4</code> poin penuh).</li>
          <li><strong>Trap "Simpan status" &amp; Uji 300 Siswa:</strong> Setelah klik radio <em>Terbit</em>, wajib klik <strong>Simpan status</strong> agar tidak nyangkut di Draf (<code>IMG_17</code>). Uji 300 siswa full checklist Dummy 3 mencatat <strong>100% sukses, 0% error</strong>.</li>
        </ul>
      </div>
    </div>
  </div>`;

  // =========================================================================
  // 4. UPDATE 04_KARTU_SAKU_DARURAT_PENGAWAS_1_LEMBAR.html
  // =========================================================================
  const updateKartu = `
  <div style="margin-top:6px; border:1px solid #cbd5e1; border-radius:4px; padding:4px 6px; background:#fffbeb;">
    <div style="font-weight:700; color:#92400e; font-size:7.5pt; margin-bottom:3px; text-transform:uppercase;">
      Update Lapangan 24–26 Nov (Fitur Baru &amp; Cek Cepat Pengawas)
    </div>
    <table style="width:100%; border-collapse:collapse; font-size:6.7pt;">
      <tr>
        <td style="width:25%; padding:2px 4px; border-top:1px solid #fde68a;"><strong>Ganti HP / Gagal Kirim Server (FITUR BARU 26 Nov)</strong></td>
        <td style="width:55%; padding:2px 4px; border-top:1px solid #fde68a;">Sebelum ganti HP: wajib klik <strong>Simpan Jawaban Sementara</strong>. Jika gagal kirim: klik <strong>Unduh Lembar Jawab</strong> (file terenkripsi) &gt; upload guru di menu <em>Hasil Siswa</em>.</td>
        <td style="width:20%; padding:2px 4px; border-top:1px solid #fde68a; text-align:center;"><img src="${imgSimpanUnduh}" style="height:28px; border-radius:2px; border:1px solid #cbd5e1;" /></td>
      </tr>
      <tr>
        <td style="padding:2px 4px; border-top:1px solid #fde68a;"><strong>iOS SEB Gagal / Stuck Memuat Pagi</strong></td>
        <td style="padding:2px 4px; border-top:1px solid #fde68a;">iPhone/iPad wajib buka dari <strong>Safari utama &gt; menu Kelas</strong> (bukan link WA). Saat antrian pagi lambat, tunggu—jangan refresh massal.</td>
        <td style="padding:2px 4px; border-top:1px solid #fde68a; text-align:center;"><img src="${imgSebIosWa}" style="height:28px; border-radius:2px; border:1px solid #cbd5e1;" /> <img src="${imgMenuError}" style="height:28px; border-radius:2px; border:1px solid #cbd5e1;" /></td>
      </tr>
      <tr>
        <td style="padding:2px 4px; border-top:1px solid #fde68a;"><strong>BEP Bunyi Esai / Power 1x = 2x / Blank Putih</strong></td>
        <td style="padding:2px 4px; border-top:1px solid #fde68a;">Matikan Autofill Google (Kelola Sandi), set Jam/Tanggal HP Otomatis, update BEP/WebView atau alihkan ke Mode Standar.</td>
        <td style="padding:2px 4px; border-top:1px solid #fde68a; text-align:center;"><img src="${imgAutofill}" style="height:28px; border-radius:2px; border:1px solid #cbd5e1;" /> <img src="${imgBlank}" style="height:28px; border-radius:2px; border:1px solid #cbd5e1;" /></td>
      </tr>
      <tr>
        <td style="padding:2px 4px; border-top:1px solid #fde68a;"><strong>Latihan Belum Bisa Dibuka / Skor 0</strong></td>
        <td style="padding:2px 4px; border-top:1px solid #fde68a;">Guru wajib klik <strong>Simpan status</strong> setelah pilih <em>Terbit</em>. Reset Perangkat skor 0 ditangani dengan <strong>Buka Ulang</strong>.</td>
        <td style="padding:2px 4px; border-top:1px solid #fde68a; text-align:center;"><img src="${imgDraf}" style="height:28px; border-radius:2px; border:1px solid #cbd5e1;" /> <img src="${imgSkor0}" style="height:28px; border-radius:2px; border:1px solid #cbd5e1;" /></td>
      </tr>
    </table>
  </div>`;

  const targets = [
    { name: '01_TROUBLESHOOTING_ASAS_MODE_STANDAR', block: updateStandar },
    { name: '02_TROUBLESHOOTING_ASAS_MODE_TERKUNCI', block: updateTerkunci },
    { name: '03_PANDUAN_LENGKAP_TROUBLESHOOTING_ASAS_BELAJARPLUS', block: updateLengkap },
    { name: '04_KARTU_SAKU_DARURAT_PENGAWAS_1_LEMBAR', block: updateKartu }
  ];

  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  for (const t of targets) {
    const htmlPath = path.join(PDF_DIR, `${t.name}.html`);
    const pdfPath = path.join(PDF_DIR, `${t.name}.pdf`);

    let html = fs.readFileSync(htmlPath, 'utf8');
    html = injectSectionBeforeBodyEnd(html, 'UPDATE_26NOV', t.block);
    fs.writeFileSync(htmlPath, html, 'utf8');

    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    await page.waitForTimeout(800);
    await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true
    });
    await page.close();

    console.log(`✓ Updated & Rendered: ${t.name}.pdf (${(fs.statSync(pdfPath).size / 1024).toFixed(1)} KB)`);
  }

  await browser.close();
  console.log('\n✅ SEMUA 4 DOKUMEN TROUBLESHOOTING PDF BERHASIL DI-UPDATE DENGAN DATA 25-26 NOV!');
})();
