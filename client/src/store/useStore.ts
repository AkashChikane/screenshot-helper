import { create } from "zustand";
import { uuidv4 } from "./uuid";
import type {
  AppStep,
  PolishSettings,
  Screenshot,
  VideoInfo,
} from "../types";
import { DEFAULT_POLISH_SETTINGS } from "../types";

interface AppState {
  step: AppStep;
  screenshots: Screenshot[];
  selectedScreenshotId: string | null;
  video: VideoInfo | null;
  polishSettings: PolishSettings;
  ffmpegAvailable: boolean | null;
  ffmpegError: string | null;

  setStep: (step: AppStep) => void;
  setFfmpegStatus: (available: boolean, error?: string) => void;
  addScreenshots: (items: Omit<Screenshot, "id">[]) => void;
  removeScreenshot: (id: string) => void;
  selectScreenshot: (id: string | null) => void;
  setVideo: (video: VideoInfo | null) => void;
  updatePolishSettings: (partial: Partial<PolishSettings>) => void;
  reset: () => void;
}

export const useStore = create<AppState>((set) => ({
  step: "import",
  screenshots: [],
  selectedScreenshotId: null,
  video: null,
  polishSettings: { ...DEFAULT_POLISH_SETTINGS },
  ffmpegAvailable: null,
  ffmpegError: null,

  setStep: (step) => set({ step }),

  setFfmpegStatus: (available, error) =>
    set({ ffmpegAvailable: available, ffmpegError: error ?? null }),

  addScreenshots: (items) =>
    set((state) => {
      const newScreenshots = items.map((item) => ({
        ...item,
        id: uuidv4(),
      }));
      const screenshots = [...state.screenshots, ...newScreenshots];
      return {
        screenshots,
        selectedScreenshotId:
          state.selectedScreenshotId ?? newScreenshots[0]?.id ?? null,
      };
    }),

  removeScreenshot: (id) =>
    set((state) => {
      const screenshots = state.screenshots.filter((s) => s.id !== id);
      const selectedScreenshotId =
        state.selectedScreenshotId === id
          ? screenshots[0]?.id ?? null
          : state.selectedScreenshotId;
      return { screenshots, selectedScreenshotId };
    }),

  selectScreenshot: (id) => set({ selectedScreenshotId: id }),

  setVideo: (video) => set({ video }),

  updatePolishSettings: (partial) =>
    set((state) => ({
      polishSettings: { ...state.polishSettings, ...partial },
    })),

  reset: () =>
    set({
      step: "import",
      screenshots: [],
      selectedScreenshotId: null,
      video: null,
      polishSettings: { ...DEFAULT_POLISH_SETTINGS },
    }),
}));