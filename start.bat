@echo off
echo ================================================
echo   Zombie Survival Game - Starting Local Server
echo ================================================
echo.

where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed.
    echo Please install it from: https://nodejs.org
    pause
    exit /b 1
)

echo [1/2] Installing packages... (first time only)
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm install failed.
    pause
    exit /b 1
)

echo.
echo [2/2] Starting game server...
echo.
echo  Open your browser and go to:
echo  >>  http://localhost:3000
echo.
echo  Press Ctrl+C to stop the server.
echo.
call npm run dev
pause
