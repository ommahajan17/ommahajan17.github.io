@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  echo Starting Om Mahajan Portfolio at http://localhost:5173
  py -m http.server 5173 --bind 127.0.0.1
  goto :eof
)
where python >nul 2>nul
if %errorlevel%==0 (
  echo Starting Om Mahajan Portfolio at http://localhost:5173
  python -m http.server 5173 --bind 127.0.0.1
  goto :eof
)
echo Python was not found. Install Python 3 or use the VS Code Live Server extension.
pause
