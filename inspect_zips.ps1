Add-Type -AssemblyName System.IO.Compression.FileSystem

$files = @(
    'H:\My Drive\Trainer\B+\wa grup\Chat WhatsApp dengan TRAINER APLIKASI BELAJAR DIGITAL',
    'H:\My Drive\Trainer\bop\Chat WhatsApp dengan KOORDINASI TIM TRAINER & TIM PUSAT'
)

foreach ($f in $files) {
    Write-Host "=============================="
    Write-Host "Checking: $f"
    if (Test-Path $f) {
        $zip = [System.IO.Compression.ZipFile]::OpenRead($f)
        Write-Host "Total entries: $($zip.Entries.Count)"
        $txts = $zip.Entries | Where-Object { $_.Name -like '*.txt' }
        Write-Host "Text files:"
        foreach ($t in $txts) {
            Write-Host "  - $($t.Name) ($($t.Length) bytes)"
        }
        $videos = $zip.Entries | Where-Object { $_.Name -like '*.mp4' }
        Write-Host "Videos count: $($videos.Count)"
        foreach ($v in ($videos | Select-Object -First 10)) {
            Write-Host "  - $($v.Name) ($($v.Length) bytes)"
        }
        $images = $zip.Entries | Where-Object { $_.Name -like '*.jpg' -or $_.Name -like '*.png' }
        Write-Host "Images count: $($images.Count)"
        $zip.Dispose()
    } else {
        Write-Host "Not found!"
    }
}
