const { exec } = require('child_process');
const path = require('path');
const util = require('util');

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

    const outputTemplate = path.join(__dirname, '%(title)s.%(ext)s');

    console.log(`\nDownloading audio from: ${url}`);
    console.log('Output directory:', __dirname);

    // Use yt-dlp to download audio only (no re-encoding, downloads as-is in m4a/mp4 container)
    const command = `"${ytdlpCommand}" -f "bestaudio[ext=m4a]/bestaudio" -o "${outputTemplate}" "${url}"`;

    console.log('\nDownloading...\n');

    const { stdout, stderr } = await execPromise(command, {
      maxBuffer: 10 * 1024 * 1024 // 10MB buffer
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
  console.log('Usage: node download.js <YouTube URL>');
  console.log('Example: node download.js "https://www.youtube.com/watch?v=dQw4w9WgXcQ"');
  process.exit(1);
}

downloadAudio(url);
