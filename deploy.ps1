param(
    [switch]$Force
)

$ErrorActionPreference = "Stop"
$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$EnvFile = Join-Path $ProjectRoot ".env.deploy"
$CacheFile = Join-Path $ProjectRoot ".deploy-cache.json"

if (-not (Test-Path $EnvFile)) {
    throw "Arquivo .env.deploy nao encontrado em $ProjectRoot"
}

$cfg = @{}
Get-Content $EnvFile | ForEach-Object {
    if ($_ -match '^([^#=]+)=(.*)$') {
        $cfg[$matches[1].Trim()] = $matches[2]
    }
}

foreach ($key in @("FTP_HOST", "FTP_USER", "FTP_PASS")) {
    if ([string]::IsNullOrWhiteSpace($cfg[$key])) {
        throw "Variavel obrigatoria ausente em .env.deploy: $key"
    }
}

$cache = @{}
if ((-not $Force) -and (Test-Path $CacheFile)) {
    $rawCache = Get-Content $CacheFile -Raw | ConvertFrom-Json
    foreach ($prop in $rawCache.PSObject.Properties) {
        $cache[$prop.Name] = $prop.Value
    }
}

$excludeNames = @(".gitignore", ".deploy-cache.json", "deploy.ps1", "README.md")
$filesToDeploy = @()
$newCache = @{}

Get-ChildItem -Path $ProjectRoot -Recurse -File | ForEach-Object {
    $rel = $_.FullName.Substring($ProjectRoot.Length + 1).Replace('\', '/')
    if ($rel.StartsWith(".git/") -or $rel.StartsWith(".env") -or $rel.StartsWith("_legacy_pages/")) { return }
    if ($excludeNames -contains $rel) { return }

    $hash = (Get-FileHash -Path $_.FullName -Algorithm SHA256).Hash
    $newCache[$rel] = $hash

    if ($Force -or (-not $cache.ContainsKey($rel)) -or ($cache[$rel] -ne $hash)) {
        $filesToDeploy += [PSCustomObject]@{
            RelPath   = $rel
            LocalPath = $_.FullName.Replace('\', '/')
            Hash      = $hash
        }
    }
}

if ($filesToDeploy.Count -eq 0) {
    Write-Host "Nenhum arquivo modificado para enviar (tudo sincronizado)." -ForegroundColor Green
    exit 0
}

Write-Host "Enviando $($filesToDeploy.Count) arquivo(s) para ftp://$($cfg['FTP_HOST'])/ ..." -ForegroundColor Cyan

$chunkSize = 25
for ($i = 0; $i -lt $filesToDeploy.Count; $i += $chunkSize) {
    $end = [Math]::Min($i + $chunkSize - 1, $filesToDeploy.Count - 1)
    $chunk = $filesToDeploy[$i..$end]

    $lines = New-Object System.Collections.Generic.List[string]
    $lines.Add("user = `"$($cfg['FTP_USER']):$($cfg['FTP_PASS'])`"")
    foreach ($item in $chunk) {
        $lines.Add("upload-file = `"$($item.LocalPath)`"")
        $lines.Add("url = `"ftp://$($cfg['FTP_HOST'])/$($item.RelPath)`"")
    }

    $configText = ($lines -join "`n") + "`n"
    $configText | curl.exe --silent --show-error --fail --ssl-reqd --ftp-create-dirs --config -
    if ($LASTEXITCODE -ne 0) {
        throw "Falha no upload FTPS (lote iniciando no item $i, codigo $LASTEXITCODE)."
    }
    Write-Host ("  [{0}/{1}] enviados..." -f ($end + 1), $filesToDeploy.Count)
}

$newCache | ConvertTo-Json -Depth 3 | Set-Content -Path $CacheFile -Encoding UTF8
Write-Host "Deploy concluido com sucesso! ($($filesToDeploy.Count) arquivo(s) atualizados)" -ForegroundColor Green
