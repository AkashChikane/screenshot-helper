import type { ObjectFit, ObjectPosition } from "../../types";

interface MacBookFrameProps {
  screenshot: string;
  objectFit: ObjectFit;
  objectPosition: ObjectPosition;
  showNotch: boolean;
}

export function MacBookFrame({
  screenshot,
  objectFit,
  objectPosition,
  showNotch,
}: MacBookFrameProps) {
  return (
    <div className="w-full">
      {/* Lid / screen */}
      <div className="relative rounded-t-2xl bg-gradient-to-b from-[#3a3a3c] to-[#2c2c2e] p-[10px] pb-[6px] shadow-2xl ring-1 ring-white/10">
        {/* Bezel */}
        <div className="relative overflow-hidden rounded-lg bg-black">
          {showNotch && (
            <div className="absolute left-1/2 top-0 z-10 h-[18px] w-[90px] -translate-x-1/2 rounded-b-xl bg-black" />
          )}
          <div className="aspect-[16/10] w-full overflow-hidden">
            <img
              src={screenshot}
              alt="Screenshot"
              className="h-full w-full"
              style={{ objectFit, objectPosition }}
              draggable={false}
            />
          </div>
        </div>
        {/* Camera dot */}
        <div className="absolute left-1/2 top-[5px] h-1 w-1 -translate-x-1/2 rounded-full bg-[#1a1a1a] ring-1 ring-white/10" />
      </div>
      {/* Hinge */}
      <div className="mx-auto h-[6px] w-[98%] rounded-b-sm bg-gradient-to-b from-[#4a4a4c] to-[#3a3a3c]" />
      {/* Base */}
      <div className="relative mx-auto h-[14px] w-full rounded-b-2xl bg-gradient-to-b from-[#3a3a3c] via-[#2c2c2e] to-[#1c1c1e]">
        <div className="absolute left-1/2 top-0 h-[3px] w-[80px] -translate-x-1/2 rounded-b-full bg-[#1a1a1a]" />
      </div>
      {/* Shadow */}
      <div className="mx-auto mt-1 h-3 w-[90%] rounded-[50%] bg-black/30 blur-md" />
    </div>
  );
}