import type { ObjectFit, ObjectPosition } from "../../types";

interface MacWindowFrameProps {
  screenshot: string;
  title: string;
  objectFit: ObjectFit;
  objectPosition: ObjectPosition;
}

export function MacWindowFrame({
  screenshot,
  title,
  objectFit,
  objectPosition,
}: MacWindowFrameProps) {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-[#1c1c1e] shadow-2xl ring-1 ring-white/10">
      {/* macOS title bar */}
      <div className="flex items-center gap-3 border-b border-white/5 bg-[#2d2d30] px-4 py-3">
        <div className="flex gap-2">
          <div className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <div className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <div className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="flex-1 text-center text-sm font-medium text-zinc-300">
          {title}
        </span>
        <div className="w-[52px]" />
      </div>
      {/* Toolbar */}
      <div className="flex items-center gap-2 border-b border-white/5 bg-[#252528] px-4 py-2">
        <div className="flex gap-1">
          {["←", "→"].map((arrow) => (
            <div
              key={arrow}
              className="flex h-6 w-6 items-center justify-center rounded text-xs text-zinc-500"
            >
              {arrow}
            </div>
          ))}
        </div>
        <div className="h-4 w-px bg-white/10" />
        <div className="flex gap-3">
          {["File", "Edit", "View", "Window"].map((item) => (
            <span key={item} className="text-xs text-zinc-500">
              {item}
            </span>
          ))}
        </div>
      </div>
      {/* Screen */}
      <div className="aspect-video w-full overflow-hidden bg-[#111]">
        <img
          src={screenshot}
          alt="Screenshot"
          className="h-full w-full"
          style={{ objectFit, objectPosition }}
          draggable={false}
        />
      </div>
    </div>
  );
}