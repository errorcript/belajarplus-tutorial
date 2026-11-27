const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUT_DIR = path.resolve('output_pdf/LAPORAN_PENILAIAN_BPLUS');
const GDRIVE_PDF_DIR = 'G:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS\\01_DOKUMEN_PANDUAN_PDF';
const WA_MEDIA_DIR = path.resolve('scratch_wa_media');

function toDataUri(filePath) {
  const ext = path.extname(filePath).toLowerCase() === '.png' ? 'png' : 'jpeg';
  return `data:image/${ext};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

(async () => {
  const imgEditor = toDataUri(path.join(OUT_DIR, '01_editor_tipe_soal_dan_bobot.png'));
  const imgSub = toDataUri(path.join(OUT_DIR, '02_daftar_hasil_siswa.png'));
  const imgResult = toDataUri(path.join(OUT_DIR, '03_halaman_penilaian_detail.png'));
  const imgBobotTab = toDataUri(path.join(OUT_DIR, '04_tab_hasil_belajar_bobot.png'));
  const imgMcmaParsial = toDataUri(path.join(OUT_DIR, '05_tipe_mcma_parsial.png'));
  const imgMcmaAll = toDataUri(path.join(OUT_DIR, '06_tipe_mcma_all_or_nothing.png'));
  const imgPgk = toDataUri(path.join(OUT_DIR, '07_tipe_pgk_kategori.png'));
  const imgMatch = toDataUri(path.join(OUT_DIR, '08_tipe_menjodohkan.png'));
  const imgIsian = toDataUri(path.join(OUT_DIR, '09_tipe_isian.png'));
  const imgNilai01 = toDataUri(path.join(WA_MEDIA_DIR, 'IMG-20261124-WA0012.jpg'));

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <title>BEDAH SISTEM & METODE PENILAIAN BELAJARPLUS PER TIPE SOAL</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 13mm 13mm 15mm 13mm;
      @bottom-left { content: "Audit Kode & UI Penilaian BelajarPlus • SEKOLAH DUMMY TRAINER 3"; font-size: 7.5pt; color: #64748b; font-family: "Segoe UI", sans-serif; }
      @bottom-right { content: "Halaman " counter(page); font-size: 7.5pt; color: #64748b; font-family: "Segoe UI", sans-serif; }
    }
    * { box-sizing: border-box; }
    body { font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, sans-serif; color: #0f172a; font-size: 9pt; line-height: 1.45; margin: 0; }
    .hero { background: linear-gradient(135deg, #1e3a8a, #0f172a); color: #fff; padding: 14px 18px; border-radius: 8px; margin-bottom: 14px; }
    .hero h1 { font-size: 14pt; margin: 0 0 4px 0; }
    .hero p { margin: 0; font-size: 8.5pt; color: #cbd5e1; }
    h2 { background: #1e3a8a; color: #fff; padding: 6px 10px; border-radius: 5px; font-size: 10.5pt; margin: 14px 0 8px 0; page-break-after: avoid; }
    table { width: 100%; border-collapse: collapse; margin: 8px 0 12px 0; font-size: 8.2pt; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; vertical-align: top; }
    th { background: #f1f5f9; font-weight: 700; color: #1e293b; }
    .badge { display: inline-block; padding: 2px 6px; border-radius: 4px; font-size: 7pt; font-weight: 700; text-transform: uppercase; }
    .auto { background: #dcfce7; color: #166534; }
    .manual { background: #fef3c7; color: #92400e; }
    .card { border: 1px solid #e2e8f0; border-radius: 6px; padding: 9px 11px; margin-bottom: 10px; background: #fff; page-break-inside: avoid; }
    .card-title { font-weight: 700; font-size: 9.5pt; color: #0f172a; margin-bottom: 5px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #f1f5f9; padding-bottom: 4px; }
    pre { background: #0f172a; color: #e2e8f0; padding: 8px 10px; border-radius: 5px; font-family: Consolas, monospace; font-size: 7.2pt; white-space: pre-wrap; word-break: break-all; margin: 6px 0; }
    .ss-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 6px; }
    .ss-box { border: 1px solid #cbd5e1; border-radius: 5px; padding: 5px; background: #f8fafc; text-align: center; page-break-inside: avoid; }
    .ss-box img { width: 100%; max-height: 210px; object-fit: contain; border-radius: 3px; }
    .ss-cap { font-size: 7.2pt; color: #475569; margin-top: 4px; font-weight: 600; }
    code { background: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: Consolas, monospace; font-size: 8pt; color: #0f172a; }
  </style>
</head>
<body>
  <div class="hero">
    <h1>LAPORAN BEDAH SISTEM &amp; METODE PENILAIAN BELAJARPLUS</h1>
    <p>Observasi Langsung UI Akun Trainer (<code>Henrisusilo00@gmail.com</code> · SEKOLAH DUMMY TRAINER 3) &amp; Analisis Bundle JS Frontend (<code>bank-item-editor-page</code>, <code>result._submissionId</code>, <code>classes._classId</code>) &bull; 27 November 2026</p>
  </div>

  <h2>1. Ringkasan 6 Tipe Soal &amp; Metode Penilaiannya (Otomatis vs Manual)</h2>
  <table>
    <thead>
      <tr>
        <th style="width:18%;">Tipe Soal (Kode Internal)</th>
        <th style="width:16%;">Metode Penilaian</th>
        <th style="width:36%;">Mekanisme Skor &amp; Kunci Jawaban (Berdasarkan Kode Sistem)</th>
        <th style="width:30%;">Keterangan UI Resmi</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>1. PG (Pilihan Ganda)</strong><br><code>mcq</code></td>
        <td><span class="badge auto">Otomatis 100%</span></td>
        <td>Memilih 1 kunci benar dari 2–6 opsi (<code>A–F</code>). Benar = <code>1</code> (100% bobot soal), Salah = <code>0</code>.</td>
        <td>Kunci tunggal dipilih lewat tombol <em>Kunci</em> di editor soal.</td>
      </tr>
      <tr>
        <td><strong>2. MCMA Penilaian Parsial</strong><br><code>mcma</code> (<code>mcma_mode: "partial"</code>)</td>
        <td><span class="badge auto">Otomatis 100%</span></td>
        <td>Pilihan ganda kompleks (lebih dari 1 jawaban benar). Skor dihitung secara <strong>parsial/proporsional</strong> berdasarkan kecocokan opsi yang dipilih siswa terhadap himpunan kunci.</td>
        <td><code>option_count</code> 2–6 opsi, array <code>correct_answer</code> multi-pilihan.</td>
      </tr>
      <tr>
        <td><strong>3. MCMA All or Nothing</strong><br><code>mcma</code> (<code>mcma_mode: "all_or_nothing"</code>)</td>
        <td><span class="badge auto">Otomatis 100%</span></td>
        <td>Pilihan ganda kompleks mutlak. Siswa wajib memilih <strong>seluruh opsi kunci dengan tepat</strong> tanpa tambahan opsi salah. Meleset 1 opsi saja = skor <code>0</code>.</td>
        <td>Tipe internal tetap <code>mcma</code> dengan mode <code>all_or_nothing</code>.</td>
      </tr>
      <tr>
        <td><strong>4. PGK Kategori (Benar/Salah)</strong><br><code>pgk_kategori</code></td>
        <td><span class="badge auto">Otomatis 100%</span></td>
        <td>Berisi 2–6 pernyataan bernomor (<code>1, 2, ...</code>). Tiap pernyataan diberi kunci <code>true_label</code> (default <em>Benar</em>) atau <code>false_label</code> (default <em>Salah</em>). Skor dihitung otomatis dari kesesuaian tiap baris pernyataan.</td>
        <td><code>statement_count</code> 2–6 pernyataan dengan label kustom B/S.</td>
      </tr>
      <tr>
        <td><strong>5. Menjodohkan</strong><br><code>matching</code></td>
        <td><span class="badge auto">Otomatis 100%</span></td>
        <td>Memasangkan pernyataan kiri dengan jawaban kanan. Kutipan langsung kode JS: <em>"Nilai dihitung otomatis per pasangan benar."</em></td>
        <td>Minimal jumlah opsi kanan &ge; jumlah pernyataan kiri.</td>
      </tr>
      <tr>
        <td><strong>6. Isian / Unggah Berkas</strong><br><code>isian</code></td>
        <td><span class="badge manual">AI + Manual Guru</span></td>
        <td>Siswa mengetik teks, unggah foto, atau unggah PDF/Word/PPT. Dapat dinilai otomatis oleh <strong>AI</strong> (memotong <em>Kredit AI sekolah</em>) atau dinilai manual oleh guru memakai input rasio <strong><code>0–1</code></strong> (step <code>0.1</code>).</td>
        <td>Selama belum dinilai, status <em>Menunggu Koreksi Isian</em> &amp; skor total menampilkan <code>—</code> (atau <code>0%</code> di daftar sebelum dikoreksi).</td>
      </tr>
    </tbody>
  </table>

  <h2>2. Detail Skor Masing-Masing Tipe Soal, Rumus &amp; Contoh Perhitungan</h2>
  <div class="card">
    <div class="card-title">
      <span>Arsitektur Skor Universal di BelajarPlus (<code>chunk_index-D0egjUoF.js</code>)</span>
      <span class="badge auto">Rasio 0.0–1.0 &times; Bobot</span>
    </div>
    <p style="margin:0 0 6px 0;">Berdasarkan fungsi <code>BE(score, correct)</code> dan <code>KE(item)</code> pada kode sistem LJK, <strong>setiap butir soal</strong> di semua tipe memiliki dua nilai: <strong>Rasio Skor (<code>item.score</code>: <code>0.0</code> s/d <code>1.0</code>)</strong> dan <strong>Bobot Soal (<code>item.points</code>)</strong>. Status tiap butir diklasifikasikan sebagai:</p>
    <pre>function BE(score, correct) {
  return score == null || !Number.isFinite(score)
    ? (correct === true ? "correct" : "pending")
    : (score &gt;= 1 ? "correct" : score &gt; 0 ? "partial" : "wrong");
}
// Label UI: correct="Benar penuh", partial="Benar sebagian", wrong="Salah", pending="Menunggu penilaian"
// Tampilan LJK: Math.round(item.score * 10000) / 100 + "% bobot"  |  "Bobot " + item.points</pre>
    <p style="margin:4px 0 0 0; font-size:8.3pt;"><strong>Rumus Nilai Akhir Aktivitas (%):</strong> <code>Nilai Akhir = (&Sigma; (item.score &times; item.points) / &Sigma; item.points) &times; 100</code>. Di menu <em>Kelas &rarr; Hasil Belajar &rarr; Atur Bobot &amp; KKM</em> (<code>chunk_classes._classId.index-CD73uVxV.js</code>), guru juga dapat memilih <code>weighting_mode</code> (<code>equal</code> = rata-rata sama / <code>manual</code> = bobot per aktivitas) dan KKM (<code>mastery_threshold</code>, default <code>75</code>).</p>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width:17%;">Tipe Soal</th>
        <th style="width:15%;">Rentang Rasio (<code>score</code>)</th>
        <th style="width:33%;">Cara Hitung &amp; Penjelasan Skor</th>
        <th style="width:35%;">Simulasi Contoh (Misal <code>Bobot = 4</code>)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>1. PG (<code>mcq</code>)</strong></td>
        <td>Biner:<br><code>0</code> atau <code>1</code></td>
        <td>Memilih 1 opsi dari <code>A–F</code>. Jika sama persis dengan kunci &rarr; <code>score = 1</code> (<em>Benar penuh</em>). Jika salah/kosong &rarr; <code>score = 0</code> (<em>Salah</em>).</td>
        <td>Kunci <code>B</code>, Bobot <code>4</code>:<br>&bull; Jawab <code>B</code> &rarr; <code>1.0</code> (<code>100% bobot</code>) = <strong>4 poin</strong><br>&bull; Jawab <code>A</code> &rarr; <code>0</code> (<code>0% bobot</code>) = <strong>0 poin</strong></td>
      </tr>
      <tr>
        <td><strong>2. MCMA Parsial (<code>mcma</code>, <code>partial</code>)</strong></td>
        <td>Pecahan:<br><code>0.0</code> s/d <code>1.0</code></td>
        <td>Multi-jawaban benar. Jika memilih sebagian kunci benar &rarr; status <em>Benar sebagian</em> (<code>0 &lt; score &lt; 1</code>). Jika memilih semua kunci tepat &rarr; <code>1.0</code>. <em>(Catatan: formula detail penalti jika ikut memilih opsi pengecoh dihitung di server backend saat submit).</em></td>
        <td>Kunci <code>[A, C]</code>, Bobot <code>4</code>:<br>&bull; Jawab <code>[A, C]</code> &rarr; <code>1.0</code> (<code>100% bobot</code>) = <strong>4 poin</strong><br>&bull; Jawab <code>[A]</code> &rarr; <code>0.5</code> (<code>50% bobot</code>) = <strong>2 poin</strong><br>&bull; Jawab <code>[B, D]</code> &rarr; <code>0</code> = <strong>0 poin</strong></td>
      </tr>
      <tr>
        <td><strong>3. MCMA All or Nothing (<code>mcma</code>, <code>all_or_nothing</code>)</strong></td>
        <td>Biner Mutlak:<br><code>0</code> atau <code>1</code></td>
        <td>Validasi schema <code>LE</code> (<code>mode: "all_or_nothing"</code>). Himpunan jawaban siswa (di-sort unik) wajib <strong>100% sama persis</strong> dengan kunci. Kurang 1 atau salah 1 opsi &rarr; <code>0</code>.</td>
        <td>Kunci <code>[A, C]</code>, Bobot <code>4</code>:<br>&bull; Jawab <code>[A, C]</code> &rarr; <code>1.0</code> (<code>100% bobot</code>) = <strong>4 poin</strong><br>&bull; Jawab <code>[A]</code> saja &rarr; <code>0</code> (<code>0% bobot</code>) = <strong>0 poin</strong><br>&bull; Jawab <code>[A, B, C]</code> &rarr; <code>0</code> = <strong>0 poin</strong></td>
      </tr>
      <tr>
        <td><strong>4. PGK Kategori (<code>pgk_kategori</code>)</strong></td>
        <td>Pecahan:<br><code>k / N</code> (<code>0.0–1.0</code>)</td>
        <td>Memiliki <code>N</code> pernyataan (2–6 baris) dengan kunci <code>T</code> (<em>Benar</em>) / <code>F</code> (<em>Salah</em>). Skor dihitung proporsional dari jumlah baris pernyataan yang dijawab tepat (<code>k</code> dari <code>N</code>).</td>
        <td>4 pernyataan (<code>N=4</code>), Bobot <code>4</code>:<br>&bull; Benar 4/4 &rarr; <code>1.0</code> (<code>100% bobot</code>) = <strong>4 poin</strong><br>&bull; Benar 3/4 &rarr; <code>0.75</code> (<code>75% bobot</code>) = <strong>3 poin</strong><br>&bull; Benar 2/4 &rarr; <code>0.50</code> (<code>50% bobot</code>) = <strong>2 poin</strong></td>
      </tr>
      <tr>
        <td><strong>5. Menjodohkan (<code>matching</code>)</strong></td>
        <td>Pecahan:<br><code>k / N</code> (<code>0.0–1.0</code>)</td>
        <td>Memasangkan <code>N</code> pernyataan kiri ke opsi kanan. Sesuai teks resmi kode: <em>"Nilai dihitung otomatis per pasangan benar."</em> Skor = jumlah pasangan benar dibagi total pasangan (<code>k / N</code>).</td>
        <td>3 pasangan (<code>N=3</code>), Bobot <code>6</code>:<br>&bull; Benar 3/3 &rarr; <code>1.0</code> (<code>100% bobot</code>) = <strong>6 poin</strong><br>&bull; Benar 2/3 &rarr; <code>0.67</code> (<code>66.67% bobot</code>) = <strong>4 poin</strong><br>&bull; Benar 1/3 &rarr; <code>0.33</code> (<code>33.33% bobot</code>) = <strong>2 poin</strong></td>
      </tr>
      <tr>
        <td><strong>6. Isian / Berkas (<code>isian</code>)</strong></td>
        <td>Kontinu:<br><code>0.0–1.0</code> (step <code>0.1</code>)</td>
        <td>Dinilai oleh <strong>AI</strong> (jika Kredit AI &amp; paket sekolah aktif) atau manual guru pada halaman <code>#penilaian-isian</code> via input <code>Nilai (0–1)</code>. Selama belum dinilai, status <em>Menunggu penilaian</em>.</td>
        <td>Bobot soal <code>4</code>:<br>&bull; Guru/AI isi <code>1</code> &rarr; <code>100%</code> = <strong>4 poin</strong><br>&bull; Guru/AI isi <code>0.7</code> &rarr; <code>70%</code> = <strong>2.8 poin</strong><br>&bull; Guru/AI isi <code>0.5</code> &rarr; <code>50%</code> = <strong>2 poin</strong><br>&bull; Guru/AI isi <code>0</code> &rarr; <code>0%</code> = <strong>0 poin</strong></td>
      </tr>
    </tbody>
  </table>

  <h2>3. Bukti Kode Asli di Dalam Sistem (Dari JS Bundle Browser)</h2>
  <div class="card">
    <div class="card-title">
      <span>A. Definisi Tipe Soal &amp; Cara Penilaiannya</span>
      <span class="badge auto">chunk_bank-item-editor-page-CIQC1qeF.js</span>
    </div>
    <pre>&lt;option value="mcq"&gt;PG (Pilihan Ganda)&lt;/option&gt;
&lt;option value="mcma"&gt;MCMA Penilaian Parsial&lt;/option&gt;
&lt;option value="mcma_all_or_nothing"&gt;MCMA Penilaian All or Nothing&lt;/option&gt;
&lt;option value="pgk_kategori"&gt;PGK Kategori (Benar/Salah)&lt;/option&gt;
&lt;option value="matching"&gt;Menjodohkan (pasangkan kiri–kanan)&lt;/option&gt;
&lt;option value="isian"&gt;Isian / Unggah Berkas Tugas&lt;/option&gt;

// Keterangan resmi yang dirender sistem:
question_type === "matching"
  ? "Siswa memasangkan tiap pernyataan kiri dengan jawaban kanan. Nilai dihitung otomatis per pasangan benar."
: question_type === "isian"
  ? "Siswa mengetik jawaban, mengunggah foto, atau mengunggah berkas tugas (PDF/Word/PPT). Penilaian dibantu AI dan dapat diubah guru."</pre>
  </div>

  <div class="card">
    <div class="card-title">
      <span>B. Mengapa Form Nilai Isian Guru Rentangnya <code>0–1</code> (Bukan <code>0–4</code>)? &amp; Fallback AI</span>
      <span class="badge manual">chunk_result._submissionId-DKpZ7dUh.js</span>
    </div>
    <pre>// Input manual guru pada komponen H (Penilaian Isian):
&lt;label&gt;Nilai (0–1)&lt;/label&gt;
&lt;input type="number" min={0} max={1} step={0.1} value={r} ... /&gt;

// Validasi saat tombol "Simpan nilai" diklik:
let t = Math.min(1, Math.max(0, Number(r))); // Dikunci di rentang 0.0 s/d 1.0 (rasio 0% - 100%)
// Tampilan badge per butir soal:
e.graded ? \`Nilai \${Math.round((e.score ?? 0) * 100)}%\` : "Belum dinilai"

// Kondisi mengapa AI tidak menilai otomatis (harus manual):
insufficient_credit: "Kredit AI sekolah habis — silakan nilai manual."
no_entitlement:      "Paket sekolah tidak termasuk penilaian AI — silakan nilai manual."
no_billing_school:   "Latihan ini tidak terhubung ke sekolah mana pun, jadi tidak dinilai AI — silakan nilai manual."</pre>
    <p style="margin:4px 0 0 0; font-size:8.3pt;"><strong>Kesimpulan Rumus Bobot vs Nilai (0–1):</strong> Nilai <code>0–1</code> yang diinput guru adalah <strong>rasio kebenaran per butir soal</strong> (<code>0 = 0%</code>, <code>0.5 = 50%</code>, <code>1 = 100%</code>). Bobot soal (misal <code>Bobot: 4</code>) dipakai oleh server sebagai pengali proporsional saat menghitung skor akhir persen aktivitas: <code>Skor (%) = (&Sigma; (Rasio_Soal &times; Bobot_Soal) / &Sigma; Bobot_Total) &times; 100</code>. Sedangkan di menu <em>Kelas &rarr; Hasil Belajar &rarr; Atur Bobot &amp; KKM</em> (<code>chunk_classes._classId.index-CD73uVxV.js</code>), guru mengatur pembobotan antar aktivitas (<code>weighting_mode: "equal" | "weighted"</code>) dan KKM (<code>mastery_threshold</code>, default <code>75</code>).</p>
  </div>

  <h2>4. Bukti Screenshot UI Nyata dari Akun Trainer &amp; Lapangan</h2>
  <div class="ss-grid">
    <div class="ss-box">
      <img src="${imgEditor}" alt="Editor Tipe Soal" />
      <div class="ss-cap">1. Halaman Editor Soal (<code>/question/new</code>): Pilihan PG &amp; Kunci Jawaban</div>
    </div>
    <div class="ss-box">
      <img src="${imgMcmaParsial}" alt="MCMA Parsial" />
      <div class="ss-cap">2. Tipe <code>mcma</code>: MCMA Penilaian Parsial (Multi-kunci)</div>
    </div>
    <div class="ss-box">
      <img src="${imgMcmaAll}" alt="MCMA All or Nothing" />
      <div class="ss-cap">3. Tipe <code>mcma_all_or_nothing</code>: MCMA Penilaian All or Nothing</div>
    </div>
    <div class="ss-box">
      <img src="${imgPgk}" alt="PGK Kategori" />
      <div class="ss-cap">4. Tipe <code>pgk_kategori</code>: Pernyataan Benar/Salah (2–6 baris)</div>
    </div>
    <div class="ss-box">
      <img src="${imgMatch}" alt="Menjodohkan" />
      <div class="ss-cap">5. Tipe <code>matching</code>: Menjodohkan (Otomatis per pasangan benar)</div>
    </div>
    <div class="ss-box">
      <img src="${imgIsian}" alt="Isian" />
      <div class="ss-cap">6. Tipe <code>isian</code>: Isian / Unggah Berkas (AI + Manual Guru)</div>
    </div>
    <div class="ss-box">
      <img src="${imgSub}" alt="Daftar Hasil Siswa" />
      <div class="ss-cap">7. Menu <code>/admin/submissions</code>: Rekap Skor, Benar/Salah &amp; Lihat LJK</div>
    </div>
    <div class="ss-box">
      <img src="${imgResult}" alt="Halaman Result LJK" />
      <div class="ss-cap">8. Halaman <code>/result/4bfe08ae...</code>: Skor 18% (9 Benar, 41 Salah) &amp; Grafik KD</div>
    </div>
    <div class="ss-box">
      <img src="${imgNilai01}" alt="Form Nilai 0-1 vs Bobot 4" />
      <div class="ss-cap">9. Bukti Nyata <code>#penilaian-isian</code>: Bobot 4 di Soal vs Input <code>Nilai (0 - 1)</code></div>
    </div>
    <div class="ss-box">
      <img src="${imgBobotTab}" alt="Tab Hasil Belajar" />
      <div class="ss-cap">10. Tab <em>Hasil Belajar</em> Kelas: Pengaturan Bobot Aktivitas &amp; KKM</div>
    </div>
  </div>
</body>
</html>`;

  const htmlPath = path.join(OUT_DIR, 'LAPORAN_BEDAH_SISTEM_PENILAIAN_BELAJARPLUS.html');
  const pdfLocalPath = path.join(OUT_DIR, 'LAPORAN_BEDAH_SISTEM_PENILAIAN_BELAJARPLUS.pdf');
  const pdfGDrivePath = path.join(GDRIVE_PDF_DIR, '05_BEDAH_SISTEM_PENILAIAN_OTOMATIS_VS_MANUAL_BPLUS.pdf');
  const htmlGDrivePath = path.join(GDRIVE_PDF_DIR, '05_BEDAH_SISTEM_PENILAIAN_OTOMATIS_VS_MANUAL_BPLUS.html');

  fs.writeFileSync(htmlPath, html, 'utf8');

  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'load' });
  await page.waitForTimeout(800);
  await page.pdf({ path: pdfLocalPath, format: 'A4', printBackground: true });
  await browser.close();

  if (fs.existsSync(GDRIVE_PDF_DIR)) {
    fs.copyFileSync(pdfLocalPath, pdfGDrivePath);
    fs.copyFileSync(htmlPath, htmlGDrivePath);
  }

  console.log('✓ Local PDF:', pdfLocalPath, (fs.statSync(pdfLocalPath).size / 1024).toFixed(1), 'KB');
  console.log('✓ GDrive PDF:', pdfGDrivePath, (fs.statSync(pdfGDrivePath).size / 1024).toFixed(1), 'KB');
})();
