@echo off
title BookBloom - Magical Digital Library
cd /d "%~dp0"

echo ==================================================
echo   BookBloom - Where Little Minds Bloom Through Stories!
echo ==================================================
echo.

REM Check if Node.js is in PATH; fallback to default Windows install folder
where node >nul 2>&1
if errorlevel 1 (
    if exist "C:\Program Files\nodejs\node.exe" (
        set "PATH=C:\Program Files\nodejs;%PATH%"
    )
)

where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js was not found on this computer.
    echo Please install Node.js LTS from https://nodejs.org/ and try again.
    echo.
    pause
    exit /b 1
)

where npm >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm was not found on this computer.
    echo Please reinstall Node.js LTS from https://nodejs.org/ and try again.
    echo.
    pause
    exit /b 1
)

if not exist "node_modules\.bin\vite.cmd" (
    echo First-time setup: Installing BookBloom dependencies...
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo [ERROR] Dependency installation failed.
        pause
        exit /b 1
    )
    echo.
)

echo Starting BookBloom and opening your browser...
echo (Keep this window open while reading. Press Ctrl+C to stop.)
echo.

call npm run dev -- --open
if errorlevel 1 (
    echo.
    echo [ERROR] BookBloom failed to start.
    pause
)
