<#
  Publica paulcruz.net en AWS (S3 + CloudFront) con un solo comando.

  Uso normal (desde la carpeta PaulCruz.net):
    .\deploy.ps1

  Qué hace, en orden:
    1. Revisa tu sesión de AWS y, si expiró, abre "aws login".
    2. Actualiza el número de versión (?v=...) de styles.css y script.js en
       index.html y 404.html, para que los navegadores bajen los cambios.
    3. Regenera cv-es.pdf y cv-en.pdf desde la página (con Edge).
    4. Muestra qué archivos se subirían o borrarían (prueba sin subir nada)
       y te pide confirmar.
    5. Sube todo al bucket con el tipo y la caché correctos.
    6. Limpia la caché de CloudFront.
    7. Comprueba que el sitio en vivo responde.

  Opciones:
    -SkipPdf       no regenera los PDF
    -SkipBump      no cambia el número de versión
    -DryRun        solo muestra lo que haría, no sube nada
    -Yes           no pide confirmación
    -Profile x     usa un perfil de AWS CLI distinto al predeterminado

  Caché:
    - HTML, PDF, sitemap y robots: no-cache (los cambios se ven de inmediato).
    - CSS, JS e imágenes: 7 días (la versión ?v=... fuerza la descarga nueva).
    - Fuentes: 1 año.
  No se suben: PRODUCT.md, DESIGN.md, archivos .webp.json ni carpetas que
  empiezan con punto (.impeccable).
#>
param(
  [string]$Bucket = 'paulcruz.net',
  [string]$DistributionId = 'E21O470XDX36C9',
  [string]$SiteUrl = 'https://www.paulcruz.net',
  [string]$Profile,
  [switch]$SkipPdf,
  [switch]$SkipBump,
  [switch]$DryRun,
  [switch]$Yes
)

$ErrorActionPreference = 'Stop'
$src  = Join-Path $PSScriptRoot 'files'
$dest = "s3://$Bucket"
$profileArgs = @()
if ($Profile) { $profileArgs = @('--profile', $Profile) }

function Step($text) { Write-Host "`n== $text" -ForegroundColor Cyan }

function Invoke-Aws([string[]]$awsArgs, [switch]$Quiet) {
  $all = $awsArgs + $profileArgs
  if (-not $Quiet) { Write-Host "aws $($all -join ' ')" -ForegroundColor DarkGray }
  & aws @all
  if ($LASTEXITCODE -ne 0) { throw "aws terminó con código $LASTEXITCODE" }
}

function Sync-Site([switch]$Preview) {
  $extra = @()
  if ($Preview) { $extra = @('--dryrun') }

  # Recursos generales (CSS, JS, PNG, SVG)
  Invoke-Aws (@('s3', 'sync', $src, $dest, '--delete',
    '--exclude', '*.html', '--exclude', '*.xml', '--exclude', '*.txt', '--exclude', '*.webp',
    '--exclude', '*.woff2', '--exclude', '*.pdf', '--exclude', '*.md', '--exclude', '*.webp.json',
    '--exclude', '.*', '--exclude', '*/.*',
    '--cache-control', 'public, max-age=604800') + $extra)

  # Capturas WebP
  Invoke-Aws (@('s3', 'sync', $src, $dest, '--delete',
    '--exclude', '*', '--include', '*.webp', '--exclude', '.*',
    '--content-type', 'image/webp',
    '--cache-control', 'public, max-age=604800') + $extra)

  # Fuentes
  Invoke-Aws (@('s3', 'sync', $src, $dest, '--delete',
    '--exclude', '*', '--include', '*.woff2', '--exclude', '.*',
    '--content-type', 'font/woff2',
    '--cache-control', 'public, max-age=31536000, immutable') + $extra)

  # CV en PDF
  Invoke-Aws (@('s3', 'sync', $src, $dest, '--delete',
    '--exclude', '*', '--include', '*.pdf', '--exclude', '.*',
    '--content-type', 'application/pdf',
    '--cache-control', 'no-cache') + $extra)

  # Páginas HTML
  Invoke-Aws (@('s3', 'sync', $src, $dest, '--delete',
    '--exclude', '*', '--include', '*.html', '--exclude', '.*',
    '--content-type', 'text/html; charset=utf-8',
    '--cache-control', 'no-cache') + $extra)

  # sitemap.xml y robots.txt
  Invoke-Aws (@('s3', 'sync', $src, $dest, '--delete',
    '--exclude', '*', '--include', '*.xml', '--include', '*.txt', '--exclude', '.*',
    '--cache-control', 'no-cache') + $extra)
}

# ---------------------------------------------------------------------------
Step '1. Sesión de AWS'
& aws sts get-caller-identity --query Arn --output text @profileArgs 2>$null
if ($LASTEXITCODE -ne 0) {
  Write-Host 'La sesión expiró o no hay credenciales. Abriendo "aws login"...' -ForegroundColor Yellow
  & aws login @profileArgs
  & aws sts get-caller-identity --query Arn --output text @profileArgs
  if ($LASTEXITCODE -ne 0) { throw 'No se pudo iniciar sesión en AWS.' }
}

# ---------------------------------------------------------------------------
$utf8 = New-Object System.Text.UTF8Encoding($false)
$version = Get-Date -Format 'yyyyMMddHHmm'
if (-not $SkipBump -and -not $DryRun) {
  Step "2. Versión de CSS/JS -> $version"
  foreach ($page in @('index.html', '404.html')) {
    $path = Join-Path $src $page
    $html = [IO.File]::ReadAllText($path, $utf8)
    $new = [regex]::Replace($html, '(styles\.css|script\.js)\?v=[0-9A-Za-z]+', "`$1?v=$version")
    if ($new -ne $html) { [IO.File]::WriteAllText($path, $new, $utf8); Write-Host "  $page actualizado" }
  }
} else {
  Step '2. Versión de CSS/JS (omitido)'
}

# ---------------------------------------------------------------------------
if (-not $SkipPdf -and -not $DryRun) {
  Step '3. CV en PDF'
  $edge = @(
    "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
    "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
  ) | Where-Object { Test-Path $_ } | Select-Object -First 1
  $python = Get-Command python -ErrorAction SilentlyContinue

  if (-not $edge -or -not $python) {
    Write-Host '  No encontré Edge o Python; se suben los PDF que ya existen.' -ForegroundColor Yellow
  } else {
    $port = 8799
    $server = Start-Process -FilePath $python.Source -ArgumentList @('-m', 'http.server', "$port", '--bind', '127.0.0.1', '--directory', $src) -PassThru -WindowStyle Hidden
    $profileDir = Join-Path $env:TEMP 'paulcruz-pdf-edge'
    try {
      $ready = $false
      for ($i = 0; $i -lt 20 -and -not $ready; $i++) {
        try { Invoke-WebRequest "http://127.0.0.1:$port/" -UseBasicParsing -TimeoutSec 2 | Out-Null; $ready = $true }
        catch { Start-Sleep -Milliseconds 300 }
      }
      if (-not $ready) { throw 'El servidor local para generar los PDF no arrancó.' }

      foreach ($lang in @('es', 'en')) {
        $out = Join-Path $src "cv-$lang.pdf"
        Start-Process -FilePath $edge -Wait -WindowStyle Hidden -ArgumentList @(
          '--headless=new', "--user-data-dir=$profileDir", '--disable-gpu',
          '--virtual-time-budget=6000', '--no-pdf-header-footer',
          "--print-to-pdf=$out", "http://127.0.0.1:$port/?lang=$lang&pdf=$version"
        )
        Write-Host "  cv-$lang.pdf listo ($([math]::Round((Get-Item $out).Length / 1KB)) KB)"
      }
    } finally {
      if ($server -and -not $server.HasExited) { Stop-Process -Id $server.Id -Force }
    }
  }
} else {
  Step '3. CV en PDF (omitido)'
}

# ---------------------------------------------------------------------------
Step "4. Vista previa: cambios en $dest"
Sync-Site -Preview

if ($DryRun) {
  Write-Host "`nPrueba terminada. No se subió nada." -ForegroundColor Green
  return
}

if (-not $Yes) {
  $answer = Read-Host "`n¿Publicar estos cambios en $SiteUrl? (s/n)"
  if ($answer -notmatch '^(s|si|sí|y|yes)$') { Write-Host 'Cancelado. No se subió nada.' -ForegroundColor Yellow; return }
}

# ---------------------------------------------------------------------------
Step '5. Subiendo'
Sync-Site

# ---------------------------------------------------------------------------
if ($DistributionId) {
  Step '6. Limpiando la caché de CloudFront'
  Invoke-Aws @('cloudfront', 'create-invalidation', '--distribution-id', $DistributionId,
    '--paths', '/*', '--query', 'Invalidation.{Id:Id,Status:Status}', '--output', 'text')
}

# ---------------------------------------------------------------------------
Step '7. Comprobando el sitio en vivo'
Start-Sleep -Seconds 10
foreach ($path in @('/', '/cv-es.pdf', '/cv-en.pdf')) {
  try {
    $r = Invoke-WebRequest "$SiteUrl$path" -UseBasicParsing -TimeoutSec 20
    Write-Host ("  {0,-12} {1}  {2}" -f $path, $r.StatusCode, $r.Headers['Content-Type'])
  } catch {
    Write-Host ("  {0,-12} ERROR  {1}" -f $path, $_.Exception.Message) -ForegroundColor Red
  }
}
Write-Host "`nListo: $SiteUrl  (CloudFront puede tardar unos minutos en mostrar todo)" -ForegroundColor Green
