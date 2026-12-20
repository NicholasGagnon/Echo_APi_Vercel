param([Parameter(Mandatory=$true)][string]$Liste)
$src = "$env:USERPROFILE\Downloads\muse\livres-horloge\public\printerval"
$dst = "C:\projetvision\horloge-vivante\public\printerval"
New-Item -ItemType Directory -Force $dst | Out-Null
$n = 0
foreach ($f in Get-Content $Liste) {
  if ($f.Trim()) { Copy-Item (Join-Path $src $f.Trim()) $dst -Force; $n++ }
}
Write-Host "$n images copiees dans $dst"
Write-Host "Ensuite : cd C:\projetvision\horloge-vivante ; git add public/printerval ; git commit -m 'printerval tranche' ; git push"
