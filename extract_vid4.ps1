Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead('H:\My Drive\Trainer\B+\wa grup\Chat WhatsApp dengan TRAINER APLIKASI BELAJAR DIGITAL')
$entry = $zip.GetEntry('VID-20261116-WA0034.mp4')
$dest = 'H:\My Drive\Trainer\B+\TROUBLESHOOTING_ASAS_BELAJARPLUS\02_LAMPIRAN_VIDEO_BUKTI\VID_04_Jawaban_Tertahan_Coba_Kirim_Lagi.mp4'
[System.IO.Compression.ZipFileExtensions]::ExtractToFile($entry, $dest, $true)
$zip.Dispose()
Write-Host "VID_04 extracted successfully!"
