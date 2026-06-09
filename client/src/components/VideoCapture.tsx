import { useCallback, useEffect, useRef, useState } from "react";
import { Camera, ChevronRight, Loader2 } from "lucide-react";
import { useStore } from "../store/useStore";
import { extractFrame } from "../lib/api";
import { formatTimestamp, parseTimestamp } from "../lib/export";
import { ScreenshotGallery } from "./ScreenshotGallery";

export function VideoCapture() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [timeInput, setTimeInput] = useState("00:00.00");
  const [capturing, setCapturing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { video, addScreenshots, screenshots, setStep } = useStore();

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const t = videoRef.current.currentTime;
      setCurrentTime(t);
      setTimeInput(formatTimestamp(t));
    }
  };

  const seekTo = useCallback((time: number) => {
    if (videoRef.current) {
      const clamped = Math.max(0, Math.min(time, videoRef.current.duration || 0));
      videoRef.current.currentTime = clamped;
      setCurrentTime(clamped);
      setTimeInput(formatTimestamp(clamped));
    }
  }, []);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    seekTo(parseFloat(e.target.value));
  };

  const handleTimeInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTimeInput(e.target.value);
    const parsed = parseTimestamp(e.target.value);
    if (parsed !== null) seekTo(parsed);
  };

  const handleCapture = useCallback(async () => {
    if (!video || capturing) return;
    setCapturing(true);
    setError(null);
    try {
      const result = await extractFrame(video.videoId, currentTime);
      addScreenshots([
        {
          dataUrl: result.image,
          source: "video",
          timestamp: currentTime,
          name: `frame-${formatTimestamp(currentTime).replace(/[:.]/g, "-")}`,
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Capture failed");
    } finally {
      setCapturing(false);
    }
  }, [video, capturing, currentTime, addScreenshots]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "c" || e.key === " ") {
        e.preventDefault();
        handleCapture();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleCapture]);

  if (!video) return null;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="overflow-hidden rounded-2xl bg-black ring-1 ring-white/10">
        <video
          ref={videoRef}
          src={video.previewUrl}
          className="aspect-video w-full"
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={() => seekTo(0)}
        />
      </div>

      {/* Timeline */}
      <div className="space-y-3 rounded-xl bg-zinc-900/80 p-4 ring-1 ring-white/5">
        <div className="flex items-center gap-4">
          <input
            type="range"
            min={0}
            max={video.duration}
            step={0.01}
            value={currentTime}
            onChange={handleSliderChange}
            className="flex-1"
          />
          <input
            type="text"
            value={timeInput}
            onChange={handleTimeInputChange}
            className="w-24 rounded-lg bg-zinc-800 px-2 py-1 text-center font-mono text-sm text-zinc-200 ring-1 ring-white/10 focus:outline-none focus:ring-indigo-500"
          />
          <span className="text-sm text-zinc-500">
            / {formatTimestamp(video.duration)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-zinc-500">
            Press <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs">C</kbd> or{" "}
            <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs">Space</kbd> to capture
          </p>
          <button
            onClick={handleCapture}
            disabled={capturing}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:opacity-50"
          >
            {capturing ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Camera className="h-4 w-4" />
            )}
            Capture Frame
          </button>
        </div>
        {error && <p className="text-sm text-red-400">{error}</p>}
      </div>

      {screenshots.length > 0 && (
        <div className="space-y-4">
          <ScreenshotGallery />
          <div className="flex justify-end">
            <button
              onClick={() => setStep("polish")}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-indigo-500"
            >
              Continue to Polish
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}