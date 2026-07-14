"use client";

import { useMemo } from "react";
import { IKVideoPlayer } from "@imagekit/video-player/react";
import "@imagekit/video-player/styles.css";
import { LESSON_VIDEO_SRC, TEXT_TRACKS } from "@/lib/lesson";

const IMAGEKIT_ID = process.env.NEXT_PUBLIC_IMAGEKIT_ID ?? "ikmedia";

const ikOptions = {
  imagekitId: IMAGEKIT_ID,
};

export default function LessonPlayer() {
  // The player calls `new URL(track.src)` without a base, which throws on
  // relative paths ("/subtitles/lesson-en.vtt"). Prefix same-origin paths
  // with window.location.origin at render time so the SDK sees absolute
  // URLs. Absolute URLs in TEXT_TRACKS (e.g. https://ik.imagekit.io/...)
  // pass through untouched - swap those in for production.
  const source = useMemo(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    return {
      src: LESSON_VIDEO_SRC,
      textTracks: TEXT_TRACKS.map((t) =>
        t.src.startsWith("/") ? { ...t, src: `${origin}${t.src}` } : t
      ),
    };
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-black shadow-sm">
      <IKVideoPlayer ikOptions={ikOptions} source={source} />
    </div>
  );
}
