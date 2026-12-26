param(
    [switch]$Force
)

$ErrorActionPreference = "Stop"
$SourceRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$TargetRoot = Join-Path $env:USERPROFILE ".gemini\config\skills"

$Skills = @(
    "Quby-Video",
    "Quby-SS",
    "Teacher-Video",
    "Snap-Video",
    "Slide-Video",
    "ThuyetMinh"
)

New-Item -ItemType Directory -Force -Path $TargetRoot | Out-Null

foreach ($name in $Skills) {
    $src = Join-Path $SourceRoot $name
    $dst = Join-Path $TargetRoot $name
    if (-not (Test-Path $src)) {
        Write-Warning "Skipping missing skill: $src"
        continue
    }
    if ((Test-Path $dst) -and (-not $Force)) {
        Write-Host "[SKIP] $name (already exists; pass -Force to overwrite)" -ForegroundColor Yellow
        continue
    }
    if (Test-Path $dst) {
        Remove-Item -Recurse -Force $dst
    }
    Copy-Item -Recurse -Force $src $dst
    Write-Host "[OK]   Installed /$name -> $dst" -ForegroundColor Green
}

Write-Host "`nDone. Restart Antigravity / open a new chat to use slash commands." -ForegroundColor Cyan
