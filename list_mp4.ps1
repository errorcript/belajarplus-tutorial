Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead('H:\My Drive\Trainer\B+\wa grup\Chat WhatsApp dengan TRAINER APLIKASI BELAJAR DIGITAL')
$vids = $zip.Entries | Where-Object { $_.Name -like '*.mp4' }
foreach ($v in $vids) {
    Write-Host "$($v.Name) : $($v.Length) bytes"
}
$zip.Dispose()
