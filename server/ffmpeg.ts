import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { readFile, unlink } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";

const execFileAsync = promisify(execFile);

export interface FfmpegHealth {
  available: boolean;
  version?: string;
  error?: string;
}

export async function checkFfmpegHealth(): Promise<FfmpegHealth> {
  try {
    const { stdout } = await execFileAsync("ffmpeg", ["-version"]);
    const version = stdout.split("\n")[0]?.replace("ffmpeg version ", "").trim();
    return { available: true, version };
  } catch {
    return {
      available: false,
      error: "ffmpeg not found. Install with: brew install ffmpeg",
    };
  }
}

export async function getVideoDuration(videoPath: string): Promise<number> {
  const { stdout } = await execFileAsync("ffprobe", [
    "-v",
    "error",
    "-show_entries",
    "format=duration",
    "-of",
    "default=noprint_wrappers=1:nokey=1",
    videoPath,
  ]);
  return parseFloat(stdout.trim());
}

export async function extractFrame(
  videoPath: string,
  timestamp: number
): Promise<Buffer> {
  const outputPath = join(
    process.cwd(),
    "uploads",
    `frame-${randomUUID()}.png`
  );

  try {
    // Accurate seek: -ss after -i for frame-accurate extraction
    await execFileAsync(
      "ffmpeg",
      [
        "-i",
        videoPath,
        "-ss",
        String(timestamp),
        "-frames:v",
        "1",
        "-q:v",
        "2",
        "-pix_fmt",
        "rgb24",
        "-y",
        outputPath,
      ],
      { maxBuffer: 50 * 1024 * 1024 }
    );

    return await readFile(outputPath);
  } finally {
    await unlink(outputPath).catch(() => {});
  }
}