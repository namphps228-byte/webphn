param(
  [string]$Version = "1.5.0"
)

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$src = Join-Path $root "webphn-agency"
$dst = Join-Path $root "WEBPHN-WordPress-Theme-v$Version.zip"

if (-not (Test-Path $src)) {
  throw "Khong tim thay thu muc theme: $src"
}
if (Test-Path $dst) {
  Remove-Item $dst -Force
}

$fs = [System.IO.File]::Open($dst, [System.IO.FileMode]::Create)
$archive = New-Object System.IO.Compression.ZipArchive($fs, [System.IO.Compression.ZipArchiveMode]::Create)
try {
  $baseLen = $root.Length + 1
  Get-ChildItem -Path $src -Recurse -File | ForEach-Object {
    $rel = $_.FullName.Substring($baseLen).Replace('\', '/')
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
      $archive,
      $_.FullName,
      $rel,
      [System.IO.Compression.CompressionLevel]::Optimal
    ) | Out-Null
  }
} finally {
  $archive.Dispose()
  $fs.Dispose()
}

Write-Host "Da dong goi thanh cong:" $dst
