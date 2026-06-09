export type AppStep = "import" | "capture" | "polish";

export type FrameType = "browser" | "mac-window" | "macbook" | "laptop";

export type ObjectFit = "cover" | "contain";

export type ObjectPosition =
  | "center"
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "top left"
  | "top right"
  | "bottom left"
  | "bottom right";

export interface Screenshot {
  id: string;
  dataUrl: string;
  source: "image" | "video";
  timestamp?: number;
  name: string;
}

export interface VideoInfo {
  videoId: string;
  duration: number;
  originalName: string;
  previewUrl: string;
}

export interface PolishSettings {
  frameType: FrameType;
  background: string;
  backgroundType: "gradient" | "solid" | "image";
  backgroundImage?: string;
  padding: number;
  shadowIntensity: number;
  cornerRadius: number;
  objectFit: ObjectFit;
  objectPosition: ObjectPosition;
  windowTitle: string;
  browserUrl: string;
  exportScale: 1 | 2 | 3;
  showNotch: boolean;
}

export const GRADIENT_PRESETS = [
  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
  "linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%)",
  "linear-gradient(135deg, #1e3a5f 0%, #0d1b2a 100%)",
  "linear-gradient(160deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
  "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
] as const;

export const DEFAULT_POLISH_SETTINGS: PolishSettings = {
  frameType: "browser",
  background: GRADIENT_PRESETS[0],
  backgroundType: "gradient",
  padding: 48,
  shadowIntensity: 40,
  cornerRadius: 12,
  objectFit: "cover",
  objectPosition: "center",
  windowTitle: "Screenshot",
  browserUrl: "https://example.com",
  exportScale: 2,
  showNotch: true,
};