import express from "express";
import cors from "cors";
import multer from "multer";
import { mkdir, unlink } from "node:fs/promises";
import { join } from "node:path";
import { v4 as uuidv4 } from "uuid";
import {
  checkFfmpegHealth,
  extractFrame,
  getVideoDuration,
} from "./ffmpeg.js";

const app = express();
const PORT = 3001;
const UPLOADS_DIR = join(process.cwd(), "uploads");

await mkdir(UPLOADS_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: UPLOADS_DIR,
  filename: (_req, file, cb) => {
    const ext = file.originalname.split(".").pop() || "mp4";
    cb(null, `${uuidv4()}.${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 500 * 1024 * 1024 },
});

const videos = new Map<
  string,
  { path: string; originalName: string; duration: number }
>();

app.use(cors());
app.use(express.json());

app.get("/api/health", async (_req, res) => {
  const ffmpeg = await checkFfmpegHealth();
  res.json({ ok: true, ffmpeg });
});

app.post("/api/upload", upload.single("video"), async (req, res) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: "No video file provided" });
      return;
    }

    const ffmpeg = await checkFfmpegHealth();
    if (!ffmpeg.available) {
      await unlink(req.file.path).catch(() => {});
      res.status(503).json({ error: ffmpeg.error });
      return;
    }

    const duration = await getVideoDuration(req.file.path);
    const videoId = uuidv4();

    videos.set(videoId, {
      path: req.file.path,
      originalName: req.file.originalname,
      duration,
    });

    res.json({
      videoId,
      duration,
      originalName: req.file.originalname,
      previewUrl: `/api/video/${videoId}`,
    });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ error: "Failed to process video upload" });
  }
});

app.get("/api/video/:videoId", (req, res) => {
  const video = videos.get(req.params.videoId);
  if (!video) {
    res.status(404).json({ error: "Video not found" });
    return;
  }
  res.sendFile(video.path);
});

app.post("/api/extract-frame", async (req, res) => {
  try {
    const { videoId, timestamp } = req.body as {
      videoId?: string;
      timestamp?: number;
    };

    if (!videoId || timestamp === undefined) {
      res.status(400).json({ error: "videoId and timestamp are required" });
      return;
    }

    const video = videos.get(videoId);
    if (!video) {
      res.status(404).json({ error: "Video not found" });
      return;
    }

    if (timestamp < 0 || timestamp > video.duration) {
      res.status(400).json({ error: "Timestamp out of range" });
      return;
    }

    const buffer = await extractFrame(video.path, timestamp);
    const base64 = buffer.toString("base64");

    res.json({
      image: `data:image/png;base64,${base64}`,
      timestamp,
      width: null,
      height: null,
    });
  } catch (err) {
    console.error("Extract frame error:", err);
    res.status(500).json({ error: "Failed to extract frame" });
  }
});

app.delete("/api/video/:videoId", async (req, res) => {
  const video = videos.get(req.params.videoId);
  if (video) {
    await unlink(video.path).catch(() => {});
    videos.delete(req.params.videoId);
  }
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});