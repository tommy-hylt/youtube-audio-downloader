@echo off
REM YouTube Audio Downloader - Setup Script
REM This script downloads yt-dlp, ffmpeg, and installs dependencies

echo.
echo =========================================
echo YouTube Audio Downloader - Setup Script
echo =========================================
echo.

REM Step 1: Download yt-dlp.exe if not present
if exist "yt-dlp.exe" (
    echo [1/4] yt-dlp.exe already exists - skipping download
    echo.
) else (
    echo [1/4] Downloading yt-dlp.exe...
    powershell -Command "Invoke-WebRequest -Uri 'https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp.exe' -OutFile 'yt-dlp.exe'"
    if errorlevel 1 (
        echo Error downloading yt-dlp.exe
        pause
        exit /b 1
    )
    echo       yt-dlp.exe downloaded successfully!
    echo.
)

REM Step 2: Download and extract ffmpeg if not present
if exist "ffmpeg\bin\ffmpeg.exe" (
    echo [2/4] ffmpeg already exists - skipping download
    echo.
) else (
    echo [2/4] Downloading ffmpeg...
    powershell -Command "Invoke-WebRequest -Uri 'https://github.com/yt-dlp/FFmpeg-Builds/releases/download/latest/ffmpeg-master-latest-win64-gpl.zip' -OutFile 'ffmpeg.zip'"
    if errorlevel 1 (
        echo Error downloading ffmpeg
        pause
        exit /b 1
    )
    echo       Extracting ffmpeg...
    powershell -Command "Expand-Archive -Path 'ffmpeg.zip' -DestinationPath '.' -Force"
    if errorlevel 1 (
        echo Error extracting ffmpeg
        pause
        exit /b 1
    )
    echo       Renaming ffmpeg directory...
    for /d %%i in (ffmpeg-master-latest-win64-gpl*) do rename "%%i" ffmpeg
    del ffmpeg.zip
    echo       ffmpeg downloaded and extracted successfully!
    echo.
)

REM Step 3: Run npm install
echo [3/4] Running npm install...
call npm install
if errorlevel 1 (
    echo Error running npm install
    pause
    exit /b 1
)
echo       Dependencies installed successfully!
echo.

echo [4/4] Setup complete!
echo.
echo =========================================
echo Setup completed successfully!
echo =========================================
echo.
echo With ffmpeg installed, downloads will be converted to M4A (best quality)!
echo Check the 'audios' folder for downloaded files.
echo.
echo Usage: node download.js "YOUR_YOUTUBE_URL"
echo.
pause
