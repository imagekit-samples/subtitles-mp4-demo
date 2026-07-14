# MP4 Subtitles Demo

Demo app for the blog post: **[How to add subtitles to an MP4 video](https://imagekit.io/blog/add-subtitles-to-mp4-videos/)**.

Demonstrates manual WebVTT subtitle tracks on an `IKVideoPlayer` — a built-in CC menu with English, Spanish, and English (CC) — with [ImageKit](https://imagekit.io/) and the [`@imagekit/video-player`](https://imagekit.io/docs/video-player/overview) SDK.

## Routes

| Route | Description |
|-------|-------------|
| `/` | Product-walkthrough lesson with three `textTracks` |

## What's on `/`

1. **English subtitles** — default track from `public/subtitles/lesson-en.vtt` (`kind: "subtitles"`)
2. **Spanish subtitles** — second language track from `lesson-es.vtt`
3. **English captions** — dialogue + SFX annotations from `lesson-en-cc.vtt` (`kind: "captions"`)
4. **CC menu** — switch tracks from the control bar without extra UI code

## Setup

1. Clone the repo and navigate to this folder:

   ```bash
   cd subtitles-mp4-demo
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `.env.local` with your ImageKit ID (optional — defaults to `ikmedia`):

   ```
   NEXT_PUBLIC_IMAGEKIT_ID=your_imagekit_id
   ```

   The sample video is hosted on ImageKit's `ikmedia` endpoint. VTT files ship locally under `public/subtitles/` for zero-setup; in production, point `src` at ImageKit-hosted URLs in `lib/lesson.ts`.

4. Start the dev server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_IMAGEKIT_ID` | Your ImageKit ID (path segment after `ik.imagekit.io/`), e.g. `your_imagekit_id` |
