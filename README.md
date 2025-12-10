# YouTube Audio Downloader

## Installation

### Option 1: Install yt-dlp manually (Recommended)

Download yt-dlp from: https://github.com/yt-dlp/yt-dlp/releases/latest

1. Download `yt-dlp.exe` from the releases page
2. Place it in this folder or add it to your system PATH
3. Run the script

### Option 2: Install via winget

Run PowerShell as Administrator and execute:
```powershell
winget install yt-dlp
```
Then restart your terminal.

## Usage

```bash
node download.js "https://www.youtube.com/watch?v=VIDEO_ID"
```

Example:
```bash
node download.js "https://www.youtube.com/watch?v=o1sUaVJUeB0"
```

The audio file will be saved in the current directory as an MP4 file (audio only).
