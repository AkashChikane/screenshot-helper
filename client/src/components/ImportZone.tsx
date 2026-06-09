import { useCallback, useRef, useState } from "react";
import { Upload, Image, Film, AlertCircle } from "lucide-react";
import { useStore } from "../store/useStore";
import { uploadVideo } from "../lib/api";
import { readFileAsDataUrl } from "../lib/export";

const IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"];
const VIDEO_TYPES = ["video/mp4", "video/quicktime", "video/webm", "video/x-m4v"];

export function ImportZone() {
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { addScreenshots, setVideo, setStep, ffmpegAvailable, ffmpegError } =
    useStore();

  const processFiles = useCallback(
    async (files: FileList | File[]) => {
      setError(null);
      const fileArray = Array.from(files);
      if (fileArray.length === 0) return;

      const videoFile = fileArray.find((f) => VIDEO_TYPES.includes(f.type));
      const imageFiles = fileArray.filter((f) => IMAGE_TYPES.includes(f.type));

      if (videoFile && imageFiles.length > 0) {
        setError("Please upload either a video OR images, not both at once.");
        return;
      }

      setLoading(true);
      try {
        if (videoFile) {
          if (ffmpegAvailable === false) {
            setError(ffmpegError || "ffmpeg is required for video processing.");
            return;
          }
          const result = await uploadVideo(videoFile);
          setVideo(result);
          setStep("capture");
        } else if (imageFiles.length > 0) {
          const screenshots = await Promise.all(
            imageFiles.map(async (file) => ({
              dataUrl: await readFileAsDataUrl(file),
              source: "image" as const,
              name: file.name.replace(/\.[^.]+$/, ""),
            }))
          );
          addScreenshots(screenshots);
          setStep("polish");
        } else {
          setError("Unsupported file type. Use PNG, JPG, WebP, MP4, MOV, or WebM.");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Import failed");
      } finally {
        setLoading(false);
      }
    },
    [addScreenshots, setVideo, setStep, ffmpegAvailable, ffmpegError]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      processFiles(e.dataTransfer.files);
    },
    [processFiles]
  );

  return (
    <div className="mx-auto max-w-2xl">
      {ffmpegAvailable === false && (
        <div className="mb-4 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p className="font-medium">ffmpeg not detected</p>
            <p className="mt-1 text-amber-200/70">
              Video capture requires ffmpeg. Install with{" "}
              <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs">
                brew install ffmpeg
              </code>
              . Image import still works.
            </p>
          </div>
        </div>
      )}

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={`cursor-pointer rounded-2xl border-2 border-dashed p-16 text-center transition-all ${
          dragging
            ? "border-indigo-400 bg-indigo-500/10"
            : "border-zinc-700 bg-zinc-900/50 hover:border-zinc-500 hover:bg-zinc-900"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={[...IMAGE_TYPES, ...VIDEO_TYPES].join(",")}
          className="hidden"
          onChange={(e) => e.target.files && processFiles(e.target.files)}
        />

        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/20">
          <Upload className="h-8 w-8 text-indigo-400" />
        </div>

        <h2 className="text-xl font-semibold text-zinc-100">
          {loading ? "Processing..." : "Drop files here"}
        </h2>
        <p className="mt-2 text-sm text-zinc-400">
          or click to browse your files
        </p>

        <div className="mt-6 flex items-center justify-center gap-6 text-sm text-zinc-500">
          <span className="flex items-center gap-1.5">
            <Film className="h-4 w-4" /> Video (MP4, MOV)
          </span>
          <span className="flex items-center gap-1.5">
            <Image className="h-4 w-4" /> Images (PNG, JPG, WebP)
          </span>
        </div>
      </div>

      {error && (
        <p className="mt-4 text-center text-sm text-red-400">{error}</p>
      )}
    </div>
  );
}