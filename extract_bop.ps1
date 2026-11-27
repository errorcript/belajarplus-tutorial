$zipSrc = 'G:\My Drive\Trainer\bop\Chat WhatsApp dengan KOORDINASI TIM TRAINER & TIM PUSAT'
$dest = 'bop_extracted'
if (!(Test-Path $dest)) {
    New-Item -ItemType Directory -Path $dest | Out-Null
}
Copy-Item -Path $zipSrc -Destination 'bop_chat.zip' -Force
Expand-Archive -Path 'bop_chat.zip' -DestinationPath $dest -Force
$count = (Get-ChildItem -Path $dest).Count
Write-Host "Extraction complete. Total files: $count"
