@echo off
rem GDRFA booth kiosk: offline backup. Double-click to start, close this window to stop.
cd /d "%~dp0.."
where node >nul 2>nul || (echo Node.js is not installed. See offline\README.md. & pause & exit /b 1)
rem npm install puts the packages in the repository's top folder (an npm workspace), or here if run in this folder
if not exist node_modules if not exist ..\node_modules (echo First-time setup is missing: run "npm install" once while online. See offline\README.md. & pause & exit /b 1)
set OFFLINE_MODE=true
rem passport QR codes open the course list on the live site, over the visitor's own mobile data
set PUBLIC_BASE_URL=https://gitexdemos.com/
set PORT=3001
echo Starting the GDRFA kiosk in offline mode on http://localhost:3001 ...
start "" cmd /c "timeout /t 3 >nul & start http://localhost:3001/"
node server\index.js
pause
