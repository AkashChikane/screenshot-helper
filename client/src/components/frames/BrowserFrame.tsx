import type { ObjectFit, ObjectPosition } from "../../types";

interface BrowserFrameProps {
  screenshot: string;
  url: string;
  objectFit: ObjectFit;
  objectPosition: ObjectPosition;
}

export function BrowserFrame({
  screenshot,
  url,
  objectFit,
  objectPosition,
}: BrowserFrameProps) {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-[#1e1e2e] shadow-2xl">
      {/* Title bar */}
      <div className="flex items-center gap-3 border-b border-white/5 bg-[#2a2a3c] px-4 py-2.5">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <div className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <div className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex flex-1 items-center gap-2 rounded-lg bg-[#1a1a28] px-3 py-1.5">
          <svg
            className="h-3.5 w-3.5 text-zinc-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
          <span className="truncate text-xs text-zinc-400">{url}</span>
        </div>
      </div>
      {/* Tab bar */}
      <div className="flex items-end gap-0 border-b border-white/5 bg-[#252535] px-2 pt-1">
        <div className="flex items-center gap-2 rounded-t-lg bg-[#1e1e2e] px-4 py-2">
          <div className="h-3 w-3 rounded-sm bg-indigo-500/60" />
          <span className="max-w-[120px] truncate text-xs text-zinc-300">
            New Tab
          </span>
          <span className="text-xs text-zinc-600">×</span>
        </div>
        <div className="mb-1 px-2 text-lg leading-none text-zinc-600">+</div>
      </div>
      {/* Screen */}
      <div className="aspect-video w-full overflow-hidden bg-black">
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