const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// 静态资源目录
app.use(express.static(path.join(__dirname, "public")));

// 获取视频列表
app.get("/api/videos", (req, res) => {
  const videosPath = path.join(__dirname, "videos");
  const supportedExtensions = [".mp4", ".webm", ".ogg", ".mov"];

  fs.readdir(videosPath, (err, files) => {
    if (err) return res.status(500).send("无法读取视频目录");

    const videoFiles = files.filter((file) =>
      supportedExtensions.includes(path.extname(file).toLowerCase()),
    );
    res.json(videoFiles);
  });
});

// 获取 MIME 类型工具
const getMimeType = (filePath) => {
  const ext = path.extname(filePath).toLowerCase();
  const map = {
    ".mp4": "video/mp4",
    ".webm": "video/webm",
    ".ogg": "video/ogg",
    ".mov": "video/quicktime",
  };
  return map[ext] || "video/mp4";
};

// 视频流接口
app.get("/api/video/:filename", (req, res) => {
  const videoPath = path.join(__dirname, "videos", req.params.filename);
  // 检查文件是否存在
  if (!fs.existsSync(videoPath)) {
    return res.status(404).send("视频文件不存在");
  }

  const stat = fs.statSync(videoPath);
  const fileSize = stat.size;
  const range = req.headers.range;
  const mimeType = getMimeType(videoPath);

  if (range) {
    const parts = range.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

    if (start >= fileSize) {
      res.status(416).send("Requested range not satisfiable");
      return;
    }

    const chunksize = end - start + 1;
    const file = fs.createReadStream(videoPath, { start, end });
    const head = {
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": chunksize,
      "Content-Type": mimeType,
    };

    res.writeHead(206, head);
    file.pipe(res);
  } else {
    const head = {
      "Content-Length": fileSize,
      "Content-Type": mimeType,
    };
    res.writeHead(200, head);
    fs.createReadStream(videoPath).pipe(res);
  }
});

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});
