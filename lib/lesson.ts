/**
 * Lesson data for the "Introduction to React Server Components" subtitles
 * demo (manual / WebVTT flow).
 *
 * `LESSON_VIDEO_SRC` points at ImageKit's public sample media (the `ikmedia`
 * URL endpoint) so the demo plays with zero setup.
 *
 * `TEXT_TRACKS` mirrors the shape from
 * https://imagekit.io/docs/video-player/subtitles-and-chapters (the
 * "Standard WebVTT track" section) - one entry per track, each with
 * `src`, `kind`, `srclang`, `label`, and `default`.
 *
 * The tracks reference local files under `public/subtitles/` so the demo
 * runs with zero setup. In production the same pattern points at
 * ImageKit-hosted VTT files, e.g.:
 *
 *   {
 *     src: `https://ik.imagekit.io/${IMAGEKIT_ID}/subtitles/lesson-en.vtt`,
 *     kind: "subtitles",
 *     srclang: "en",
 *     label: "English",
 *     default: true,
 *   }
 *
 * Note the captions-vs-subtitles distinction: `kind="subtitles"` is a
 * translation of dialogue for viewers who can hear; `kind="captions"`
 * transcribes dialogue AND non-verbal audio (music, SFX, speaker changes)
 * for viewers who can't. The shipped `lesson-en-cc.vtt` shows the latter.
 */

export const LESSON_VIDEO_SRC =
  "https://ik.imagekit.io/ikmedia/docs/video-player/subtitle_chapter/demo.mp4";

export type TextTrack = {
  src: string;
  kind: "subtitles" | "captions";
  srclang: string;
  label: string;
  default?: boolean;
};

export const TEXT_TRACKS: TextTrack[] = [
  {
    src: "/subtitles/lesson-en.vtt",
    kind: "subtitles",
    srclang: "en",
    label: "English",
    default: true,
  },
  {
    src: "/subtitles/lesson-es.vtt",
    kind: "subtitles",
    srclang: "es",
    label: "Spanish",
  },
  {
    src: "/subtitles/lesson-en-cc.vtt",
    kind: "captions",
    srclang: "en",
    label: "English (CC)",
  },
];
