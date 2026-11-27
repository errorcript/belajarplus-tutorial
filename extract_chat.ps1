Add-Type -AssemblyName System.IO.Compression.FileSystem

$outputDir = "c:\Users\errorscript\.gemini\antigravity-ide\scratch\belajarplus-tutorial\chat_extracted"
if (!(Test-Path $outputDir)) { New-Item -ItemType Directory -Path $outputDir -Force }

$zips = @{
    "trainer_grup" = "H:\My Drive\Trainer\B+\wa grup\Chat WhatsApp dengan TRAINER APLIKASI BELAJAR DIGITAL";
    "tim_pusat" = "H:\My Drive\Trainer\bop\Chat WhatsApp dengan KOORDINASI TIM TRAINER & TIM PUSAT"
}

foreach ($key in $zips.Keys) {
    $path = $zips[$key]
    $zip = [System.IO.Compression.ZipFile]::OpenRead($path)
    foreach ($entry in $zip.Entries) {
        if ($entry.Name -like "*.txt") {
            $dest = Join-Path $outputDir "$key.txt"
            Write-Host "Extracting $($entry.Name) to $dest"
            [System.IO.Compression.ZipFileExtensions]::ExtractToFile($entry, $dest, $true)
        }
    }
    $zip.Dispose()
}
