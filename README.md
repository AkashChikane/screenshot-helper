# Screenshot Helper

A local web tool to capture high-quality frames from video, polish screenshots inside beautiful device mockup frames, and export retina-ready PNGs.

![Capture step — scrub video timeline and capture frames](docs/screenshots/ss1.png)

![Polish step — frame screenshots in MacBook, browser, or window mockups](docs/screenshots/ss2.png)

## Features

- **Video frame capture** — Scrub a timeline and extract lossless PNG frames via ffmpeg at full resolution
- **Image import** — Drop PNG, JPG, or WebP images directly into the polish workflow
- **Mockup frames** — Browser window, macOS window, MacBook (with notch), and laptop frames built with CSS/SVG so they stay sharp at any export size
- **Polish controls** — Gradient/solid/image backgrounds, shadows, padding, corner radius, screenshot fit & position, custom URL/title
- **Hi-res export** — Export at 1x, 2x, or 3x resolution — single screenshot or batch export all captures

## Prerequisites

- **Node.js** 18+
- **ffmpeg** (required for video frame extraction)

```bash
brew install ffmpeg
```

## Quick Start

```bash
# Clone the repo
git clone https://github.com/AkashChikane/screenshot-helper.git
cd screenshot-helper

# Install dependencies
npm install

# Start dev servers (client :5173 + server :3001)
npm run dev
```

Open **http://localhost:5173** in your browser.

## Usage

### 1. Import
Drag and drop a video (MP4, MOV, WebM) or one or more images (PNG, JPG, WebP).

- **Video** → goes to the Capture step
- **Images** → skip straight to Polish

### 2. Capture (video only)
- Scrub the timeline or type an exact timestamp (`mm:ss.ms`)
- Press **C** or **Space** to capture the current frame
- Capture as many frames as you need, then click **Continue to Polish**

### 3. Polish & Export
- Pick a frame style: Browser, Mac Window, MacBook, or Laptop
- Customize background, padding, shadow, and screenshot positioning
- Export a single PNG or batch-export all captured screenshots at up to 3x resolution

## Project Structure

```
screenshot-helper/
├── client/                 # React + Vite frontend
│   └── src/
│       ├── components/     # Import, Capture, Polish UI
│       └── components/frames/  # Browser, MacWindow, MacBook, Laptop frames
├── server/                 # Express + ffmpeg backend
│   ├── index.ts            # API routes
│   └── ffmpeg.ts           # Frame extraction
├── docs/screenshots/       # README screenshots
└── package.json            # npm workspaces root
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Check server & ffmpeg status |
| `POST` | `/api/upload` | Upload a video file |
| `POST` | `/api/extract-frame` | Extract a PNG frame at a given timestamp |
| `GET` | `/api/video/:id` | Stream uploaded video for preview |

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, Vite, TypeScript, Tailwind CSS 4 |
| Backend | Express, multer |
| Video | ffmpeg (system install) |
| Export | html-to-image |
| State | Zustand |

## Adding Custom Frame Assets (optional)

Drop PNG mockup frames into `client/public/frames/` with a JSON config defining screen inset coordinates (`x`, `y`, `width`, `height`). Custom PNG frame support can be wired up in a future update.

## License

MIT