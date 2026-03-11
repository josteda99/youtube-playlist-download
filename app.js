const youtubedl = require("youtube-dl-exec");
const path = require("path");

async function downloadPlaylist(playlistUrl) {
  console.log("🚀 Starting download...");

  try {
    await youtubedl(playlistUrl, {
      extractAudio: true,
      audioFormat: "mp3",
      audioQuality: 0,
      output: path.join(__dirname, "downloads", "%(title)s.%(ext)s"),
      yesPlaylist: true,
      noKeepVideo: true,
    });

    console.log("✅ All songs downloaded to /downloads");
  } catch (error) {
    console.error("❌ Error downloading playlist:", error);
  }
}

// Replace with your actual playlist URL
const targetUrl = "";
downloadPlaylist(targetUrl);
