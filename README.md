# Node.js 视频流应用

这是一个简单的 Node.js 视频流应用，演示了如何通过 HTTP Range 请求实现视频的流式传输、缓存和进度跳转。

## 功能特点
- **流式传输**: 后端使用 `fs.createReadStream` 处理视频文件。
- **快进/缓存**: 支持 `Range` 头，允许浏览器请求视频的特定部分。
- **开源播放器**: 前端集成 [Plyr](https://plyr.io/)，提供现代化的 UI 和流畅的交互。

## 快速开始

1. **安装依赖**:
   ```bash
   npm install
   ```

2. **准备视频**:
   将你的视频文件放入 `videos/` 文件夹。当前代码默认寻找 `sample.mp4`。

3. **运行服务器**:
   ```bash
   npm start
   ```

4. **访问页面**:
   在浏览器中打开 [http://localhost:3000](http://localhost:3000)

## 项目结构
- `server.js`: Express 服务器逻辑，包含视频流 API。
- `public/`: 前端静态资源。
- `videos/`: 存储视频文件。
- `contexts/context.md`: 项目上下文。
