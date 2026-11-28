@echo off
setlocal EnableDelayedExpansion
title Acumen Academy (dev)
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install the LTS version from https://nodejs.org and run this again.
  pause & exit /b 1
)

rem --- Pick a free port, starting at 4100 (skips anything already in use, e.g. other apps on 3000) ---
set PORT=4100
:checkport
netstat -ano | findstr /R /C:":%PORT% .*LISTENING" >nul
if not errorlevel 1 (
  echo Port %PORT% is in use, trying the next one...
  set /a PORT+=1
  goto checkport
)

if not exist ".env" (
  echo Creating .env from .env.example ...
  copy ".env.example" ".env" >nul
)

if not exist "node_modules" (
  echo Installing dependencies (first run only, takes a minute^)...
  call npm install || (pause & exit /b 1)
)

echo Preparing database...
call npx prisma db push --skip-generate >nul || call npx prisma db push || (pause & exit /b 1)
call npx prisma generate >nul
call npx tsx prisma/seed.ts

set APP_URL=http://localhost:%PORT%
echo.
echo ============================================================
echo   Acumen Academy is starting on http://localhost:%PORT%
echo   Admin login: see ADMIN_EMAIL / ADMIN_PASSWORD in .env
echo   Press Ctrl+C to stop.
echo ============================================================
echo.
start "" "http://localhost:%PORT%"
call npx next dev -p %PORT%
