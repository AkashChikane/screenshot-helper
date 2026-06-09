import { useEffect } from "react";
import { Camera, Sparkles, Upload, RotateCcw } from "lucide-react";
import { useStore } from "./store/useStore";
import { checkHealth } from "./lib/api";
import { ImportZone } from "./components/ImportZone";
import { VideoCapture } from "./components/VideoCapture";
import { PolishEditor } from "./components/PolishEditor";
import type { AppStep } from "./types";

const STEPS: { id: AppStep; label: string; icon: React.ReactNode }[] = [
  { id: "import", label: "Import", icon: <Upload className="h-4 w-4" /> },
  { id: "capture", label: "Capture", icon: <Camera className="h-4 w-4" /> },
  { id: "polish", label: "Polish", icon: <Sparkles className="h-4 w-4" /> },
];

export default function App() {
  const { step, setStep, video, screenshots, setFfmpegStatus, reset } =
    useStore();

  useEffect(() => {
    checkHealth()
      .then((res) =>
        setFfmpegStatus(res.ffmpeg.available, res.ffmpeg.error)
      )
      .catch(() =>
        setFfmpegStatus(false, "Server not running. Start with: npm run dev")
      );
  }, [setFfmpegStatus]);

  const visibleSteps = STEPS.filter(
    (s) => s.id !== "capture" || video !== null
  );

  const canNavigateTo = (target: AppStep): boolean => {
    if (target === "import") return true;
    if (target === "capture") return video !== null;
    if (target === "polish") return screenshots.length > 0;
    return false;
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-white/5 bg-zinc-900/50 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-zinc-100">
                Screenshot Helper
              </h1>
              <p className="text-xs text-zinc-500">
                Capture, frame & export beautiful screenshots
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Step nav */}
            <nav className="flex items-center gap-1 rounded-xl bg-zinc-800/80 p-1">
              {visibleSteps.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => canNavigateTo(s.id) && setStep(s.id)}
                  disabled={!canNavigateTo(s.id)}
                  className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition ${
                    step === s.id
                      ? "bg-indigo-600 text-white"
                      : canNavigateTo(s.id)
                        ? "text-zinc-400 hover:text-zinc-200"
                        : "cursor-not-allowed text-zinc-600"
                  }`}
                >
                  {s.icon}
                  {s.label}
                  {i < visibleSteps.length - 1 && step !== s.id && (
                    <span className="ml-2 text-zinc-600">›</span>
                  )}
                </button>
              ))}
            </nav>

            <button
              onClick={reset}
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-zinc-500 transition hover:bg-zinc-800 hover:text-zinc-300"
              title="Start over"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-6 py-8">
        {step === "import" && (
          <div>
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-zinc-100">
                Import your media
              </h2>
              <p className="mt-2 text-zinc-400">
                Upload a video to capture frames, or drop images directly
              </p>
            </div>
            <ImportZone />
          </div>
        )}

        {step === "capture" && <VideoCapture />}

        {step === "polish" && <PolishEditor />}
      </main>
    </div>
  );
}