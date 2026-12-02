#Requires -Version 7.0
param(
    [string] $ReleaseTag,
    [string] $OutputDirectory = (Join-Path $PSScriptRoot 'dist')
)

$ErrorActionPreference = 'Stop'

$manifestPath = Join-Path $PSScriptRoot 'manifest.json'
$manifest = Get-Content -LiteralPath $manifestPath -Raw -Encoding UTF8 | ConvertFrom-Json
$version = $manifest.version

if ($version -isnot [string] -or $version -notmatch '\A(?:0|[1-9][0-9]{0,4})(?:\.(?:0|[1-9][0-9]{0,4})){0,3}\z') {
    throw 'manifest.json must contain a Chrome extension version with one to four numeric components.'
}
if ($version -notmatch '[1-9]' -or ($version.Split('.') | Where-Object { [int] $_ -gt 65535 })) {
    throw 'Chrome extension version components must be between 0 and 65535, with at least one nonzero component.'
}
if ($ReleaseTag -and $ReleaseTag -cne "v$version") {
    throw "Release tag '$ReleaseTag' does not match manifest version '$version'. Expected 'v$version'."
}

$files = @('manifest.json', 'README.md')
foreach ($contentScript in $manifest.content_scripts) {
    $files += $contentScript.js
    $files += $contentScript.css
}
$files = $files | Where-Object { $null -ne $_ } | Sort-Object -CaseSensitive -Unique

$outputPath = [System.IO.Directory]::CreateDirectory([System.IO.Path]::GetFullPath($OutputDirectory)).FullName
$archivePath = Join-Path $outputPath "komplett-dark-theme-$version.zip"
$temporaryPath = Join-Path $outputPath ([System.IO.Path]::GetRandomFileName())

try {
    $archive = [System.IO.Compression.ZipFile]::Open($temporaryPath, 'Create')
    try {
        foreach ($file in $files) {
            if ([string]::IsNullOrWhiteSpace($file) -or $file -match '\A/|[\\:]|(?:\A|/)\.{1,2}(?:/|\z)') {
                throw "Invalid relative extension path '$file'."
            }
            $source = Join-Path $PSScriptRoot $file
            if (-not (Test-Path -LiteralPath $source -PathType Leaf)) {
                throw "Missing extension file '$file'."
            }
            $null = [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $source, $file)
        }
    } finally {
        $archive.Dispose()
    }
    [System.IO.File]::Move($temporaryPath, $archivePath, $true)
} finally {
    [System.IO.File]::Delete($temporaryPath)
}

$archivePath
