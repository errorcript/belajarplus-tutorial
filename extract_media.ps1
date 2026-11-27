Add-Type -AssemblyName System.IO.Compression.FileSystem

$targetDir = "H:\My Drive\Trainer\B+\TROUBLESHOOTING_ASAS_BELAJARPLUS"
$pdfDir = Join-Path $targetDir "01_DOKUMEN_PANDUAN_PDF"
$vidDir = Join-Path $targetDir "02_LAMPIRAN_VIDEO_BUKTI"
$imgDir = Join-Path $targetDir "03_LAMPIRAN_GAMBAR_SCREENSHOT"
$localImgDir = "c:\Users\errorscript\.gemini\antigravity-ide\scratch\belajarplus-tutorial\extracted_assets"

$dirs = @($targetDir, $pdfDir, $vidDir, $imgDir, $localImgDir)
foreach ($d in $dirs) {
    if (!(Test-Path $d)) {
        New-Item -ItemType Directory -Path $d -Force | Out-Null
        Write-Host "Created dir: $d"
    }
}

$zipPath = "H:\My Drive\Trainer\B+\wa grup\Chat WhatsApp dengan TRAINER APLIKASI BELAJAR DIGITAL"
Write-Host "Opening ZIP: $zipPath ..."
$zip = [System.IO.Compression.ZipFile]::OpenRead($zipPath)

$videoMap = @{
    "VID-20261120-WA0096.mp4" = "VID_01_iPhone_SEB_Gagal_Assessment_Mode.mp4";
    "VID-20261120-WA0095.mp4" = "VID_02_Tampilan_CSS_Rusak_HTML_Mentah.mp4";
    "VID-20261120-WA0094.mp4" = "VID_03_iPhone_Terjebak_SEB_Wrong_Password.mp4";
    "VID-20261120-WA0093.mp4" = "VID_04_Jawaban_Tertahan_Coba_Kirim_Lagi.mp4";
    "VID-20261120-WA0085.mp4" = "VID_05_Bug_Simpan_Soal_Menjodohkan.mp4"
}

$imageMap = @{
    "IMG-20261116-WA0010.jpg" = "IMG_01_Android_Layar_Merah_Terkunci.jpg";
    "IMG-20261116-WA0021.jpg" = "IMG_02_CSS_Rusak_Candimulyo.jpg";
    "IMG-20261117-WA0010.jpg" = "IMG_03_Di_Luar_Area_Sekolah_Radius.jpg";
    "IMG-20261120-WA0079.jpg" = "IMG_04_Status_Expired_No_Receipt.jpg";
    "IMG-20261117-WA0021.jpg" = "IMG_05_Bobot_KKM_Nilai_0.jpg";
    "IMG-20261120-WA0080.jpg" = "IMG_06_Kelas_Muncul_Kembali.jpg"
}

foreach ($entry in $zip.Entries) {
    if ($videoMap.ContainsKey($entry.Name)) {
        $destFile = Join-Path $vidDir $videoMap[$entry.Name]
        Write-Host "Extracting video: $($entry.Name) -> $destFile"
        [System.IO.Compression.ZipFileExtensions]::ExtractToFile($entry, $destFile, $true)
    }
    if ($imageMap.ContainsKey($entry.Name)) {
        $destFile = Join-Path $imgDir $imageMap[$entry.Name]
        $localFile = Join-Path $localImgDir $imageMap[$entry.Name]
        Write-Host "Extracting image: $($entry.Name) -> $destFile"
        [System.IO.Compression.ZipFileExtensions]::ExtractToFile($entry, $destFile, $true)
        [System.IO.Compression.ZipFileExtensions]::ExtractToFile($entry, $localFile, $true)
    }
}

$zip.Dispose()
Write-Host "Extraction completed successfully!"
