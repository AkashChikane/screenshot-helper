import { Trash2 } from "lucide-react";
import { useStore } from "../store/useStore";
import { formatTimestamp } from "../lib/export";

export function ScreenshotGallery() {
  const { screenshots, selectedScreenshotId, selectScreenshot, removeScreenshot } =
    useStore();

  if (screenshots.length === 0) return null;

  return (
    <div>
      <h3 className="mb-3 text-sm font-medium text-zinc-400">
        Captured Screenshots ({screenshots.length})
      </h3>
      <div className="flex flex-wrap gap-3">
        {screenshots.map((shot) => (
          <div
            key={shot.id}
            className={`group relative cursor-pointer overflow-hidden rounded-lg ring-2 transition ${
              selectedScreenshotId === shot.id
                ? "ring-indigo-500"
                : "ring-transparent hover:ring-zinc-600"
            }`}
            onClick={() => selectScreenshot(shot.id)}
          >
            <img
              src={shot.dataUrl}
              alt={shot.name}
              className="h-20 w-32 object-cover"
            />
            {shot.timestamp !== undefined && (
              <span className="absolute bottom-1 left-1 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                {formatTimestamp(shot.timestamp)}
              </span>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeScreenshot(shot.id);
              }}
              className="absolute right-1 top-1 rounded bg-black/70 p-1 opacity-0 transition group-hover:opacity-100"
            >
              <Trash2 className="h-3 w-3 text-red-400" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}