export interface HealthResponse {
  ok: boolean;
  ffmpeg: {
    available: boolean;
    version?: string;
    error?: string;
  };
}

export interface UploadResponse {
  videoId: string;
  duration: number;
  originalName: string;
  previewUrl: string;
}

export interface ExtractFrameResponse {
  image: string;
  timestamp: number;
}

export async function checkHealth(): Promise<HealthResponse> {
  const res = await fetch("/api/health");
  if (!res.ok) throw new Error("Server unavailable");
  return res.json();
}

export async function uploadVideo(file: File): Promise<UploadResponse> {
  const form = new FormData();
  form.append("video", file);

  const res = await fetch("/api/upload", { method: "POST", body: form });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Upload failed");
  }
  return res.json();
}

export async function extractFrame(
  videoId: string,
  timestamp: number
): Promise<ExtractFrameResponse> {
  const res = await fetch("/api/extract-frame", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ videoId, timestamp }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Frame extraction failed");
  }
  return res.json();
}