@echo off
rem Double-click: starts the website and opens it in the browser
title Website - is window ko band na karein
cd /d "%~dp0"
set "PATH=%ProgramFiles%\nodejs;%PATH%"
curl -s -o nul http://localhost:5173
if not errorlevel 1 (
  start "" http://localhost:5173
  exit /b
)
if not exist node_modules call npm.cmd install
echo.
echo   Website khul rahi hai. Jab tak website dekhni ho, ye window band na karein.
echo.
call npm.cmd run dev -- --port 5173 --strictPort --open
pause
