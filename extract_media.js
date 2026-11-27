const fs = require('fs');
const path = require('path');
const AdmZip = require('adm-zip');

const targetDir = 'H:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS';
const pdfDir = path.join(targetDir, '01_DOKUMEN_PANDUAN_PDF');
const vidDir = path.join(targetDir, '02_LAMPIRAN_VIDEO_BUKTI');
const imgDir = path.join(targetDir, '03_LAMPIRAN_GAMBAR_SCREENSHOT');

[targetDir, pdfDir, vidDir, imgDir].forEach(d => {
  if (!fs.existsSync(d)) {
    fs.mkdirSync(d, { recursive: true });
    console.log(`Created dir: ${d}`);
  }
});

const zipPath = 'H:\\My Drive\\Trainer\\B+\\wa grup\\Chat WhatsApp dengan TRAINER APLIKASI BELAJAR DIGITAL';
console.log(`Loading zip: ${zipPath}...`);
const zip = new AdmZip(zipPath);
const entries = zip.getEntries();
console.log(`Total entries: ${entries.length}`);

// Mapping Video
const videoMapping = {
  'VID-20261120-WA0096.mp4': 'VID_01_iPhone_SEB_Gagal_Assessment_Mode.mp4',
  'VID-20261120-WA0095.mp4': 'VID_02_Tampilan_CSS_Rusak_HTML_Mentah.mp4',
  'VID-20261120-WA0094.mp4': 'VID_03_iPhone_Terjebak_SEB_Wrong_Password.mp4',
  'VID-20261120-WA0093.mp4': 'VID_04_Jawaban_Tertahan_Coba_Kirim_Lagi.mp4',
  'VID-20261120-WA0085.mp4': 'VID_05_Bug_Simpan_Soal_Menjodohkan.mp4'
};

// Mapping Image
const imageMapping = {
  'IMG-20261116-WA0010.jpg': 'IMG_01_Android_Layar_Merah_Terkunci.jpg',
  'IMG-20261116-WA0021.jpg': 'IMG_02_CSS_Rusak_Candimulyo.jpg',
  'IMG-20261117-WA0010.jpg': 'IMG_03_Di_Luar_Area_Sekolah_Radius.jpg',
  'IMG-20261120-WA0079.jpg': 'IMG_04_Status_Expired_No_Receipt.jpg',
  'IMG-20261117-WA0021.jpg': 'IMG_05_Bobot_KKM_Nilai_0.jpg',
  'IMG-20261120-WA0080.jpg': 'IMG_06_Kelas_Muncul_Kembali.jpg'
};

// Also copy to local scratch for easy embedding in HTML/PDF
const localImgDir = path.join(__dirname, 'extracted_assets');
if (!fs.existsSync(localImgDir)) fs.mkdirSync(localImgDir, { recursive: true });

for (const entry of entries) {
  if (videoMapping[entry.entryName]) {
    const destName = videoMapping[entry.entryName];
    const destPath = path.join(vidDir, destName);
    console.log(`Extracting video: ${entry.entryName} -> ${destName}`);
    fs.writeFileSync(destPath, entry.getData());
  }
  if (imageMapping[entry.entryName]) {
    const destName = imageMapping[entry.entryName];
    const destPath = path.join(imgDir, destName);
    const localPath = path.join(localImgDir, destName);
    console.log(`Extracting image: ${entry.entryName} -> ${destName}`);
    const data = entry.getData();
    fs.writeFileSync(destPath, data);
    fs.writeFileSync(localPath, data);
  }
}

console.log('Extraction completed successfully!');
