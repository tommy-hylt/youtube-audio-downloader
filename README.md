# YouTube Audio Downloader

## Quick Start

Run the automated setup script (downloads yt-dlp, installs dependencies, and runs a demo):

```cmd
setup-and-run.cmd
```

## Manual Installation

### Option 1: Install yt-dlp manually (Recommended)

Download yt-dlp from: https://github.com/yt-dlp/yt-dlp/releases/latest

1. Download `yt-dlp.exe` from the releases page
2. Place it in this folder or add it to your system PATH
3. Run `npm install`
4. Run the script

### Option 2: Install via winget

Run PowerShell as Administrator and execute:
```powershell
winget install yt-dlp
```
Then restart your terminal and run `npm install`.

## Usage

The script supports both single videos and entire playlists.

### Single Video
```bash
node download.js "https://www.youtube.com/watch?v=VIDEO_ID"
```

Example:
```bash
node download.js "https://www.youtube.com/watch?v=o1sUaVJUeB0"
```

### Playlist
```bash
node download.js "https://www.youtube.com/playlist?list=PLAYLIST_ID"
```

Example:
```bash
node download.js "https://www.youtube.com/playlist?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf"
```

### Output

- Files are saved as `videos/[Video Title].m4a`

All audio files are in M4A format (audio-only MP4 container) and saved in the `videos` directory. The directory is created automatically if it doesn't exist.
