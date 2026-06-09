import type { ObjectFit, ObjectPosition } from "../../types";

interface LaptopFrameProps {
  screenshot: string;
  objectFit: ObjectFit;
  objectPosition: ObjectPosition;
}

export function LaptopFrame({
  screenshot,
  objectFit,
  objectPosition,
}: LaptopFrameProps) {
  return (
    <div className="w-full">
      {/* Screen lid */}
      <div className="rounded-t-xl bg-gradient-to-b from-[#4a4a52] to-[#35353d] p-[8px] pb-[4px] shadow-2xl ring-1 ring-white/10">
        <div className="overflow-hidden rounded-sm bg-black ring-1 ring-white/5">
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
      </div>
      {/* Hinge */}
      <div className="mx-auto h-[4px] w-full bg-gradient-to-r from-[#2a2a32] via-[#4a4a52] to-[#2a2a32]" />
      {/* Keyboard base */}
      <div className="relative rounded-b-xl bg-gradient-to-b from-[#3d3d45] to-[#2a2a32] pb-3 pt-2 shadow-lg">
        {/* Trackpad hint */}
        <div className="mx-auto mt-1 h-[6px] w-[60px] rounded-sm bg-[#1a1a22]/60" />
        {/* Front lip */}
        <div className="absolute -bottom-[2px] left-[5%] right-[5%] h-[3px] rounded-b-full bg-[#1a1a22]" />
      </div>
      <div className="mx-auto mt-2 h-2 w-[85%] rounded-[50%] bg-black/25 blur-md" />
    </div>
  );
}