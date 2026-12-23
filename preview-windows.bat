@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (
  echo Python launcher unavailable. Install Python 3 or use VS Code Live Server as described in README.md.
  pause
  exit /b 1
)
echo Starting local preview. Keep this window open. Press Ctrl+C to stop.
echo Open http://127.0.0.1:8000/ in your browser.
py -m http.server 8000 --bind 127.0.0.1
pause
