@echo off
cd /d "%~dp0.."
start "" http://localhost:4310/record.html
node brahui-studio\server.mjs
pause
