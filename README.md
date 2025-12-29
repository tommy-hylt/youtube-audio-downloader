# YouTube Audio Downloader

Download high-quality audio from YouTube videos and playlists with ease.

## Quick Start

### Step 1: Install Dependencies

Run the installation script to download yt-dlp, ffmpeg, and install Node.js dependencies:

```cmd
install.cmd
```

This will:
- Download yt-dlp.exe (YouTube downloader)
- Download and extract ffmpeg (audio converter)
- Install npm dependencies
- Set up everything you need

### Step 2: Download Music

Use one of the provided batch files to download your music:

```cmd
download k-songs.cmd
```

Or:

```cmd
download playlist-1.cmd
```

Downloaded audio files will be saved in the `audios` folder.

## Custom Downloads

You can also download any YouTube video or playlist directly:

```cmd
node download.js "YOUR_YOUTUBE_URL"
```

### Examples

Download a single video:
```cmd
node download.js "https://www.youtube.com/watch?v=o1sUaVJUeB0"
```

Download an entire playlist:
```cmd
node download.js "https://www.youtube.com/playlist?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf"
```

## Output

- **Location**: All files are saved in the `audios` folder
- **Format**: M4A (high quality, compatible with most players)
- **Quality**: Best available audio quality (`--audio-quality 0`)
- **Naming**: Files are named after the video title

## How It Works

The script automatically:
1. Detects local ffmpeg (downloaded by `install.cmd`)
2. Downloads the best quality audio available from YouTube
3. Converts it to M4A format for maximum compatibility
4. Saves it with a clean filename in the `audios` directory

## Requirements

- Windows OS
- Node.js installed
- Internet connection

Everything else is downloaded automatically by `install.cmd`.

## Troubleshooting

**Audio quality issues?**
- Make sure you ran `install.cmd` first to download ffmpeg
- The script will automatically use the best quality available

**Downloads failing?**
- Check your internet connection
- yt-dlp may need an update (delete `yt-dlp.exe` and run `install.cmd` again)

**Files not converting to M4A?**
- Verify that `ffmpeg\bin\ffmpeg.exe` exists
- Re-run `install.cmd` to download ffmpeg again
