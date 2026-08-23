const ffmpeg = require("fluent-ffmpeg");
const ffmpegInstaller = require("@ffmpeg-installer/ffmpeg");
const fs = require("fs");
const path = require("path");

ffmpeg.setFfmpegPath(ffmpegInstaller.path);

const videoPath = path.join(__dirname, "..", "public", "hero-video.mp4");
const outputDir = path.join(__dirname, "..", "public", "frames");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
} else {
  // Clean existing frames
  const files = fs.readdirSync(outputDir);
  for (const file of files) {
    fs.unlinkSync(path.join(outputDir, file));
  }
}

console.log("⚡ Cutting first 2 seconds & extracting frames...");

ffmpeg(videoPath)
  .inputOptions(["-ss 2"]) // Skip/cut first 2 seconds
  .outputOptions([
    "-vf fps=12,scale=600:-1",
    "-q:v 82"
  ])
  .output(path.join(outputDir, "frame_%04d.webp"))
  .on("start", (cmd) => {
    console.log("Spawned FFmpeg: " + cmd);
  })
  .on("end", () => {
    const totalFrames = fs.readdirSync(outputDir).filter(f => f.endsWith(".webp")).length;
    console.log(`✅ Extracted ${totalFrames} frames starting from 2s onwards!`);
    fs.writeFileSync(
      path.join(outputDir, "meta.json"),
      JSON.stringify({ frameCount: totalFrames }, null, 2)
    );
  })
  .on("error", (err) => {
    console.error("FFmpeg error:", err.message);
  })
  .run();
