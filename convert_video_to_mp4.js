const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ffmpegPath = 'C:\\Users\\errorscript\\AppData\\Local\\ms-playwright\\ffmpeg-1011\\ffmpeg-win64.exe';
const inputWebm = path.resolve('output_pdf/STRESS_TEST_300_SISWA_ASAS/recordings/REKAMAN_PENGERJAAN_SISWA_ASAS_MODE_STANDAR.webm');
const outputMp4 = path.resolve('output_pdf/STRESS_TEST_300_SISWA_ASAS/recordings/REKAMAN_PENGERJAAN_SISWA_ASAS_MODE_STANDAR.mp4');
const gDriveMp4 = 'G:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS\\05_STRESS_TEST_300_SISWA_ASAS\\recordings\\REKAMAN_PENGERJAAN_SISWA_ASAS_MODE_STANDAR.mp4';

console.log('ffmpeg path exists:', fs.existsSync(ffmpegPath));
console.log('inputWebm exists:', fs.existsSync(inputWebm));

if (fs.existsSync(ffmpegPath) && fs.existsSync(inputWebm)) {
  console.log('Converting WEBM to MP4...');
  execSync(`"${ffmpegPath}" -y -i "${inputWebm}" -c:v libx264 -pix_fmt yuv420p "${outputMp4}"`, { stdio: 'inherit' });
  console.log('✓ Local MP4 created successfully! Size:', fs.statSync(outputMp4).size, 'bytes');

  if (fs.existsSync(path.dirname(gDriveMp4))) {
    fs.copyFileSync(outputMp4, gDriveMp4);
    console.log('✓ Synced MP4 to GDrive:', gDriveMp4);
  }
} else {
  console.error('Missing ffmpeg or input file');
}
