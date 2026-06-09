import { useRef, useState } from "react";
import { Download, Loader2, Layers } from "lucide-react";
import { useStore } from "../store/useStore";
import { FrameRenderer } from "./frames/FrameRenderer";
import { ScreenshotGallery } from "./ScreenshotGallery";
import { exportElementToPng } from "../lib/export";
import {
  GRADIENT_PRESETS,
  type FrameType,
  type ObjectPosition,
} from "../types";

const FRAME_OPTIONS: { id: FrameType; label: string; emoji: string }[] = [
  { id: "browser", label: "Browser", emoji: "🌐" },
  { id: "mac-window", label: "Mac Window", emoji: "🪟" },
  { id: "macbook", label: "MacBook", emoji: "💻" },
  { id: "laptop", label: "Laptop", emoji: "🖥️" },
];

const POSITION_OPTIONS: { value: ObjectPosition; label: string }[] = [
  { value: "center", label: "Center" },
  { value: "top", label: "Top" },
  { value: "bottom", label: "Bottom" },
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
  { value: "top left", label: "Top Left" },
  { value: "top right", label: "Top Right" },
  { value: "bottom left", label: "Bottom Left" },
  { value: "bottom right", label: "Bottom Right" },
];

export function PolishEditor() {
  const previewRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);
  const [batchExporting, setBatchExporting] = useState(false);

  const {
    screenshots,
    selectedScreenshotId,
    polishSettings,
    updatePolishSettings,
  } = useStore();

  const selected = screenshots.find((s) => s.id === selectedScreenshotId);

  const getBackgroundStyle = (): React.CSSProperties => {
    if (polishSettings.backgroundType === "image" && polishSettings.backgroundImage) {
      return {
        backgroundImage: `url(${polishSettings.backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      };
    }
    if (polishSettings.backgroundType === "solid") {
      return { background: polishSettings.background };
    }
    return { background: polishSettings.background };
  };

  const shadowOpacity = polishSettings.shadowIntensity / 100;

  const handleExport = async () => {
    if (!previewRef.current || !selected) return;
    setExporting(true);
    try {
      await exportElementToPng(
        previewRef.current,
        polishSettings.exportScale,
        `${selected.name}-${polishSettings.frameType}.png`
      );
    } finally {
      setExporting(false);
    }
  };

  const handleBatchExport = async () => {
    if (!previewRef.current || screenshots.length === 0) return;
    setBatchExporting(true);
    try {
      for (const shot of screenshots) {
        useStore.getState().selectScreenshot(shot.id);
        await new Promise((r) => setTimeout(r, 300));
        if (previewRef.current) {
          await exportElementToPng(
            previewRef.current,
            polishSettings.exportScale,
            `${shot.name}-${polishSettings.frameType}.png`
          );
          await new Promise((r) => setTimeout(r, 200));
        }
      }
    } finally {
      setBatchExporting(false);
    }
  };

  const handleBackgroundImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updatePolishSettings({
        backgroundType: "image",
        backgroundImage: reader.result as string,
      });
    };
    reader.readAsDataURL(file);
  };

  if (!selected) {
    return (
      <div className="py-20 text-center text-zinc-500">
        No screenshots selected. Go back and import some images or capture frames.
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-120px)] gap-6">
      {/* Preview */}
      <div className="flex flex-1 flex-col gap-4 overflow-hidden">
        <ScreenshotGallery />
        <div className="flex flex-1 items-center justify-center overflow-auto rounded-2xl checkerboard p-4">
          <div
            ref={previewRef}
            style={{
              ...getBackgroundStyle(),
              padding: polishSettings.padding,
              borderRadius: polishSettings.cornerRadius,
              boxShadow: `0 ${polishSettings.shadowIntensity / 2}px ${polishSettings.shadowIntensity}px rgba(0,0,0,${shadowOpacity})`,
              width: "100%",
              maxWidth: 900,
            }}
          >
            <FrameRenderer screenshot={selected.dataUrl} settings={polishSettings} />
          </div>
        </div>
      </div>

      {/* Controls sidebar */}
      <div className="w-80 shrink-0 overflow-y-auto rounded-2xl bg-zinc-900/80 p-5 ring-1 ring-white/5">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
          Polish Settings
        </h3>

        {/* Frame type */}
        <div className="mb-5">
          <label className="mb-2 block text-xs font-medium text-zinc-500">
            Frame Type
          </label>
          <div className="grid grid-cols-2 gap-2">
            {FRAME_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => updatePolishSettings({ frameType: opt.id })}
                className={`rounded-lg px-3 py-2.5 text-left text-sm transition ${
                  polishSettings.frameType === opt.id
                    ? "bg-indigo-600 text-white"
                    : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                }`}
              >
                <span className="mr-1.5">{opt.emoji}</span>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Text fields */}
        {(polishSettings.frameType === "browser" ||
          polishSettings.frameType === "mac-window") && (
          <div className="mb-5 space-y-3">
            {polishSettings.frameType === "browser" && (
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-500">
                  URL
                </label>
                <input
                  type="text"
                  value={polishSettings.browserUrl}
                  onChange={(e) =>
                    updatePolishSettings({ browserUrl: e.target.value })
                  }
                  className="w-full rounded-lg bg-zinc-800 px-3 py-2 text-sm text-zinc-200 ring-1 ring-white/10 focus:outline-none focus:ring-indigo-500"
                />
              </div>
            )}
            {polishSettings.frameType === "mac-window" && (
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-500">
                  Window Title
                </label>
                <input
                  type="text"
                  value={polishSettings.windowTitle}
                  onChange={(e) =>
                    updatePolishSettings({ windowTitle: e.target.value })
                  }
                  className="w-full rounded-lg bg-zinc-800 px-3 py-2 text-sm text-zinc-200 ring-1 ring-white/10 focus:outline-none focus:ring-indigo-500"
                />
              </div>
            )}
          </div>
        )}

        {polishSettings.frameType === "macbook" && (
          <div className="mb-5">
            <label className="flex items-center gap-2 text-sm text-zinc-300">
              <input
                type="checkbox"
                checked={polishSettings.showNotch}
                onChange={(e) =>
                  updatePolishSettings({ showNotch: e.target.checked })
                }
                className="rounded accent-indigo-500"
              />
              Show notch
            </label>
          </div>
        )}

        {/* Background */}
        <div className="mb-5">
          <label className="mb-2 block text-xs font-medium text-zinc-500">
            Background
          </label>
          <div className="mb-2 flex gap-1">
            {(["gradient", "solid", "image"] as const).map((type) => (
              <button
                key={type}
                onClick={() =>
                  updatePolishSettings({
                    backgroundType: type,
                    ...(type === "solid" && !polishSettings.background.startsWith("#")
                      ? { background: "#667eea" }
                      : {}),
                    ...(type === "gradient" && polishSettings.background.startsWith("#")
                      ? { background: GRADIENT_PRESETS[0] }
                      : {}),
                  })
                }
                className={`flex-1 rounded-lg py-1.5 text-xs capitalize transition ${
                  polishSettings.backgroundType === type
                    ? "bg-indigo-600 text-white"
                    : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {polishSettings.backgroundType === "gradient" && (
            <div className="grid grid-cols-5 gap-1.5">
              {GRADIENT_PRESETS.map((g, i) => (
                <button
                  key={i}
                  onClick={() => updatePolishSettings({ background: g })}
                  className={`h-8 rounded-md ring-2 transition ${
                    polishSettings.background === g
                      ? "ring-indigo-500"
                      : "ring-transparent"
                  }`}
                  style={{ background: g }}
                />
              ))}
            </div>
          )}

          {polishSettings.backgroundType === "solid" && (
            <input
              type="color"
              value={polishSettings.background.startsWith("#") ? polishSettings.background : "#667eea"}
              onChange={(e) =>
                updatePolishSettings({ background: e.target.value })
              }
              className="h-10 w-full cursor-pointer rounded-lg"
            />
          )}

          {polishSettings.backgroundType === "image" && (
            <label className="flex cursor-pointer items-center justify-center rounded-lg border border-dashed border-zinc-600 py-4 text-xs text-zinc-400 hover:border-zinc-400">
              Upload background image
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleBackgroundImageUpload}
              />
            </label>
          )}
        </div>

        {/* Sliders */}
        {[
          { key: "padding" as const, label: "Padding", min: 0, max: 120 },
          { key: "shadowIntensity" as const, label: "Shadow", min: 0, max: 80 },
          { key: "cornerRadius" as const, label: "Corner Radius", min: 0, max: 32 },
        ].map(({ key, label, min, max }) => (
          <div key={key} className="mb-4">
            <div className="mb-1 flex justify-between text-xs text-zinc-500">
              <span>{label}</span>
              <span>{polishSettings[key]}px</span>
            </div>
            <input
              type="range"
              min={min}
              max={max}
              value={polishSettings[key]}
              onChange={(e) =>
                updatePolishSettings({ [key]: parseInt(e.target.value, 10) })
              }
              className="w-full"
            />
          </div>
        ))}

        {/* Fit & position */}
        <div className="mb-4">
          <label className="mb-1 block text-xs font-medium text-zinc-500">
            Screenshot Fit
          </label>
          <div className="flex gap-1">
            {(["cover", "contain"] as const).map((fit) => (
              <button
                key={fit}
                onClick={() => updatePolishSettings({ objectFit: fit })}
                className={`flex-1 rounded-lg py-1.5 text-xs capitalize transition ${
                  polishSettings.objectFit === fit
                    ? "bg-indigo-600 text-white"
                    : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
                }`}
              >
                {fit}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-5">
          <label className="mb-1 block text-xs font-medium text-zinc-500">
            Position
          </label>
          <select
            value={polishSettings.objectPosition}
            onChange={(e) =>
              updatePolishSettings({
                objectPosition: e.target.value as ObjectPosition,
              })
            }
            className="w-full rounded-lg bg-zinc-800 px-3 py-2 text-sm text-zinc-200 ring-1 ring-white/10 focus:outline-none focus:ring-indigo-500"
          >
            {POSITION_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Export scale */}
        <div className="mb-6">
          <label className="mb-1 block text-xs font-medium text-zinc-500">
            Export Scale
          </label>
          <div className="flex gap-1">
            {([1, 2, 3] as const).map((scale) => (
              <button
                key={scale}
                onClick={() => updatePolishSettings({ exportScale: scale })}
                className={`flex-1 rounded-lg py-1.5 text-xs transition ${
                  polishSettings.exportScale === scale
                    ? "bg-indigo-600 text-white"
                    : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
                }`}
              >
                {scale}x
              </button>
            ))}
          </div>
        </div>

        {/* Export buttons */}
        <div className="space-y-2">
          <button
            onClick={handleExport}
            disabled={exporting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:opacity-50"
          >
            {exporting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            Export PNG
          </button>
          {screenshots.length > 1 && (
            <button
              onClick={handleBatchExport}
              disabled={batchExporting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-800 py-3 text-sm font-medium text-zinc-300 transition hover:bg-zinc-700 disabled:opacity-50"
            >
              {batchExporting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Layers className="h-4 w-4" />
              )}
              Export All ({screenshots.length})
            </button>
          )}
        </div>
      </div>
    </div>
  );
}