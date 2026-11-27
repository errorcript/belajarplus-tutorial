const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const localAssetDir = path.join(__dirname, 'extracted_assets');
const outputDir = 'H:\\My Drive\\Trainer\\B+\\TROUBLESHOOTING_ASAS_BELAJARPLUS\\01_DOKUMEN_PANDUAN_PDF';

// Helper to get base64 image
function getBase64Img(filename) {
  const p = path.join(localAssetDir, filename);
  if (fs.existsSync(p)) {
    const ext = path.extname(filename).replace('.', '');
    const data = fs.readFileSync(p).toString('base64');
    return `data:image/${ext};base64,${data}`;
  }
  return '';
}

const img1 = getBase64Img('IMG_01_Android_Layar_Merah_Terkunci.jpg');
const img2 = getBase64Img('IMG_02_CSS_Rusak_Candimulyo.jpg');
const img3 = getBase64Img('IMG_03_Di_Luar_Area_Sekolah_Radius.jpg');
const img4 = getBase64Img('IMG_04_Status_Expired_No_Receipt.jpg');
const img5 = getBase64Img('IMG_05_Bobot_KKM_Nilai_0.jpg');
const img6 = getBase64Img('IMG_06_Kelas_Muncul_Kembali.jpg');

// Shared CSS
const baseCss = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
  
  @page {
    size: A4;
    margin: 18mm 15mm 20mm 15mm;
    @bottom-right {
      content: counter(page);
    }
  }

  * { box-sizing: border-box; }
  body {
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #1e293b;
    line-height: 1.55;
    font-size: 10.5pt;
    margin: 0;
    padding: 0;
    background: #ffffff;
  }

  h1, h2, h3, h4 { color: #0f172a; font-weight: 700; margin-top: 1.2em; margin-bottom: 0.5em; page-break-after: avoid; }
  h1 { font-size: 20pt; line-height: 1.25; color: #1e3a8a; border-bottom: 3px solid #3b82f6; padding-bottom: 6px; }
  h2 { font-size: 14pt; color: #1e40af; border-left: 4px solid #3b82f6; padding-left: 10px; margin-top: 1.4em; }
  h3 { font-size: 11.5pt; color: #0369a1; }
  p { margin-top: 0; margin-bottom: 0.8em; }

  .header-cover {
    background: linear-gradient(135deg, #1e3a8a 0%, #0284c7 100%);
    color: white;
    padding: 24px;
    border-radius: 12px;
    margin-bottom: 24px;
    box-shadow: 0 4px 12px rgba(30, 58, 138, 0.15);
  }
  .header-cover h1 { color: white; border: none; margin: 0 0 8px 0; font-size: 18pt; }
  .header-cover .subtitle { font-size: 11pt; opacity: 0.95; font-weight: 500; }
  .header-cover .meta { font-size: 8.5pt; opacity: 0.8; margin-top: 12px; display: flex; gap: 16px; border-top: 1px solid rgba(255,255,255,0.25); padding-top: 8px; }

  .card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 14px 18px;
    margin-bottom: 16px;
    page-break-inside: avoid;
  }
  .card-danger {
    background: #fef2f2;
    border: 1px solid #fecaca;
    border-left: 5px solid #ef4444;
  }
  .card-warning {
    background: #fffbeb;
    border: 1px solid #fde68a;
    border-left: 5px solid #f59e0b;
  }
  .card-success {
    background: #f0fdf4;
    border: 1px solid #bbf7d0;
    border-left: 5px solid #10b981;
  }
  .card-info {
    background: #f0f9ff;
    border: 1px solid #bae6fd;
    border-left: 5px solid #0284c7;
  }

  .badge {
    display: inline-block;
    padding: 2px 8px;
    font-size: 8pt;
    font-weight: 700;
    border-radius: 4px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  .badge-danger { background: #fee2e2; color: #991b1b; }
  .badge-warning { background: #fef3c7; color: #92400e; }
  .badge-success { background: #dcfce7; color: #166534; }
  .badge-info { background: #e0f2fe; color: #075985; }

  .video-ref {
    display: flex;
    align-items: center;
    background: #eff6ff;
    border: 1.5px dashed #3b82f6;
    border-radius: 6px;
    padding: 10px 14px;
    margin: 10px 0;
    font-size: 9.5pt;
    page-break-inside: avoid;
  }
  .video-ref .icon { font-size: 18pt; margin-right: 12px; }
  .video-ref .text strong { color: #1d4ed8; }

  .screenshot-box {
    text-align: center;
    margin: 14px 0;
    page-break-inside: avoid;
  }
  .screenshot-box img {
    max-width: 82%;
    max-height: 260px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  }
  .screenshot-box .caption {
    font-size: 8.5pt;
    color: #64748b;
    margin-top: 6px;
    font-style: italic;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin: 14px 0;
    font-size: 9.5pt;
    page-break-inside: avoid;
  }
  th, td {
    padding: 8px 10px;
    border: 1px solid #cbd5e1;
    text-align: left;
    vertical-align: top;
  }
  th {
    background: #f1f5f9;
    color: #0f172a;
    font-weight: 700;
  }
  tr:nth-child(even) td { background: #f8fafc; }

  code {
    font-family: 'JetBrains Mono', monospace;
    background: #e2e8f0;
    padding: 1px 5px;
    border-radius: 3px;
    font-size: 9pt;
    color: #b91c1c;
  }

  .step-list {
    padding-left: 20px;
    margin-bottom: 0;
  }
  .step-list li {
    margin-bottom: 6px;
  }

  .page-break { page-break-before: always; }
`;

console.log('Base CSS ready, images loaded.');
