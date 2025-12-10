@echo off
REM YouTube Audio Downloader - Setup and Run Script
REM This script downloads yt-dlp, installs dependencies, and runs a demo download

echo.
echo =========================================
echo YouTube Audio Downloader - Setup Script
echo =========================================
echo.

REM Step 1: Download yt-dlp.exe if not present
if exist "yt-dlp.exe" (
    echo [1/3] yt-dlp.exe already exists - skipping download
    echo.
) else (
    echo [1/3] Downloading yt-dlp.exe...
    powershell -Command "Invoke-WebRequest -Uri 'https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp.exe' -OutFile 'yt-dlp.exe'"
    if errorlevel 1 (
        echo Error downloading yt-dlp.exe
        pause
        exit /b 1
    )
    echo       yt-dlp.exe downloaded successfully!
    echo.
)

REM Step 2: Run npm install
echo [2/3] Running npm install...
call npm install
if errorlevel 1 (
    echo Error running npm install
    pause
    exit /b 1
)
echo       Dependencies installed successfully!
echo.

echo.
echo =========================================
echo Setup completed successfully!
echo =========================================
echo.
echo Check the 'videos' folder for downloaded files.
echo.
echo Usage: node download.js "YOUR_YOUTUBE_URL"
echo.
pause
