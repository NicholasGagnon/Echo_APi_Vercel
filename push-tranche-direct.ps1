param([Parameter(Mandatory=$true)][string]$Liste)
# Copie directe depuis le dossier Artistshot (originaux deja sur le PC),
# renomme en slug pour les URL echosai.ca/printerval/<slug>.
# Aucun depot d'images a attendre pour les tranches A, B et C (livres-horloge/public/printerval vide).
$src = "Z:\muse\printerval\Artistshot"
$dst = "C:\projetvision\horloge-vivante\public\printerval"
New-Item -ItemType Directory -Force $dst | Out-Null

$existants = @(Get-ChildItem $dst -Filter *.png -ErrorAction SilentlyContinue)
if ($existants.Count -gt 0) {
  Write-Host "STOP : $($existants.Count) PNG deja dans $dst"
  Write-Host "Retire la tranche precedente du repo avant de copier celle-ci (limite ~1 Go par push)."
  exit 1
}

$paires = @()
$manquants = @()
foreach ($ligne in Get-Content $Liste) {
  if (-not $ligne.Trim()) { continue }
  $morceaux = $ligne.Trim().Split("|")
  $paires += ,@($morceaux[0], $morceaux[1])
  if (-not (Test-Path (Join-Path $src $morceaux[0]))) { $manquants += $morceaux[0] }
}
if ($manquants.Count -gt 0) {
  Write-Host "STOP : $($manquants.Count) source(s) introuvable(s) dans $src :"
  $manquants | ForEach-Object { Write-Host "  $_" }
  exit 1
}

$n = 0
foreach ($p in $paires) {
  Copy-Item (Join-Path $src $p[0]) (Join-Path $dst $p[1]) -Force
  $n++
}
$copies = @(Get-ChildItem $dst -Filter *.png).Count
Write-Host "$n images copiees et renommees dans $dst (verification : $copies PNG presents)"
Write-Host "Ensuite : cd C:\projetvision\horloge-vivante ; git add public/printerval ; git commit -m 'printerval tranche' ; git push"
