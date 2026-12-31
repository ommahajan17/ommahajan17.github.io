Set-Location $PSScriptRoot
Write-Host "Starting Om Mahajan Portfolio at http://localhost:5173" -ForegroundColor Green
if (Get-Command py -ErrorAction SilentlyContinue) {
  py -m http.server 5173 --bind 127.0.0.1
} elseif (Get-Command python -ErrorAction SilentlyContinue) {
  python -m http.server 5173 --bind 127.0.0.1
} else {
  Write-Error "Python 3 was not found. Install Python or use the VS Code Live Server extension."
}
