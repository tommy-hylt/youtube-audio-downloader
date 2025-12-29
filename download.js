const { exec } = require('child_process');
const path = require('path');
const util = require('util');
const fs = require('fs');

const execPromise = util.promisify(exec);

async function downloadAudio(url) {
  try {
    console.log('Checking for yt-dlp...');

    // Check if yt-dlp is available (local or system)
    let ytdlpCommand = path.join(__dirname, 'yt-dlp.exe');

    try {
      await execPromise(`"${ytdlpCommand}" --version`);
      console.log('Using local yt-dlp.exe');
    } catch (error) {
      // Try system yt-dlp
      try {
        await execPromise('yt-dlp --version');
        ytdlpCommand = 'yt-dlp';
        console.log('Using system yt-dlp');
      } catch (error2) {
        console.error('✗ yt-dlp is not installed.');
        console.log('\nPlease install yt-dlp:');
        console.log('  Windows: winget install yt-dlp');
        console.log('  Or download from: https://github.com/yt-dlp/yt-dlp/releases');
        process.exit(1);
      }
    }

    // Check for local ffmpeg
    const ffmpegDir = path.join(__dirname, 'ffmpeg');
    const ffmpegExe = path.join(ffmpegDir, 'bin', 'ffmpeg.exe');
    let ffmpegLocation = '';
    let useConversion = false;

    if (fs.existsSync(ffmpegExe)) {
      ffmpegLocation = `--ffmpeg-location "${ffmpegDir}\\bin"`;
      useConversion = true;
      console.log('Using local ffmpeg');
    } else {
      // Try system ffmpeg
      try {
        await execPromise('ffmpeg -version');
        useConversion = true;
        console.log('Using system ffmpeg');
      } catch (error) {
        console.log('FFmpeg not found - downloading without conversion (webm/opus format)');
        console.log('Run setup-and-run.cmd to download ffmpeg for M4A conversion\n');
      }
    }

    // Create audios directory if it doesn't exist
    const audiosDir = path.join(__dirname, 'audios');
    if (!fs.existsSync(audiosDir)) {
      fs.mkdirSync(audiosDir);
      console.log('Created "audios" directory');
    }

    // Output template
    const outputTemplate = path.join(audiosDir, '%(title)s.%(ext)s');

    console.log(`\nDownloading audio from: ${url}`);
    console.log('Output directory:', audiosDir);
    console.log('Note: Supports both single audios and playlists\n');

    // Use yt-dlp to download audio only (best quality available)
    // --yes-playlist ensures playlists are downloaded fully
    // If ffmpeg is available, convert to m4a for better compatibility
    let command;
    if (useConversion) {
      command = `"${ytdlpCommand}" -f "bestaudio" --extract-audio --audio-format m4a --audio-quality 0 ${ffmpegLocation} --yes-playlist -o "${outputTemplate}" "${url}"`;
      console.log('Downloading and converting to M4A (best quality)...\n');
    } else {
      command = `"${ytdlpCommand}" -f "bestaudio*" --yes-playlist -o "${outputTemplate}" "${url}"`;
      console.log('Downloading in original format (best quality)...\n');
    }

    const { stdout, stderr } = await execPromise(command, {
      maxBuffer: 50 * 1024 * 1024 // 50MB buffer for playlist output
    });

    if (stdout) console.log(stdout);
    if (stderr) console.error(stderr);

    console.log('\n✓ Download completed successfully!');

  } catch (error) {
    console.error('✗ Error:', error.message);
    if (error.stderr) {
      console.error(error.stderr);
    }
    process.exit(1);
  }
}

// Get URL from command line argument
const url = process.argv[2];

if (!url) {
  console.log('Usage: node download.js <YouTube URL or Playlist URL>');
  console.log('\nExamples:');
  console.log('  Single video:  node download.js "https://www.youtube.com/watch?v=dQw4w9WgXcQ"');
  console.log('  Playlist:      node download.js "https://www.youtube.com/playlist?list=PLxxxxxx"');
  process.exit(1);
}

downloadAudio(url);
