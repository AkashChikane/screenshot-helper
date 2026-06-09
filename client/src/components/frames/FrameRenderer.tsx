import type { PolishSettings } from "../../types";
import { BrowserFrame } from "./BrowserFrame";
import { MacWindowFrame } from "./MacWindowFrame";
import { MacBookFrame } from "./MacBookFrame";
import { LaptopFrame } from "./LaptopFrame";

interface FrameRendererProps {
  screenshot: string;
  settings: PolishSettings;
}

export function FrameRenderer({ screenshot, settings }: FrameRendererProps) {
  const { frameType, objectFit, objectPosition, windowTitle, browserUrl, showNotch } =
    settings;

  switch (frameType) {
    case "browser":
      return (
        <BrowserFrame
          screenshot={screenshot}
          url={browserUrl}
          objectFit={objectFit}
          objectPosition={objectPosition}
        />
      );
    case "mac-window":
      return (
        <MacWindowFrame
          screenshot={screenshot}
          title={windowTitle}
          objectFit={objectFit}
          objectPosition={objectPosition}
        />
      );
    case "macbook":
      return (
        <MacBookFrame
          screenshot={screenshot}
          objectFit={objectFit}
          objectPosition={objectPosition}
          showNotch={showNotch}
        />
      );
    case "laptop":
      return (
        <LaptopFrame
          screenshot={screenshot}
          objectFit={objectFit}
          objectPosition={objectPosition}
        />
      );
  }
}