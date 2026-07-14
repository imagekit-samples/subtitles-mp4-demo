import LessonPlayer from "@/components/LessonPlayer";

const TRACK_OPTIONS: Array<{ option: string; purpose: string }> = [
  {
    option: "src",
    purpose:
      "URL of the WebVTT file. Local (`/subtitles/*.vtt`) for this demo, or an ImageKit-hosted URL in production.",
  },
  {
    option: "kind",
    purpose:
      "`'subtitles'` translates dialogue for viewers who can hear. `'captions'` transcribes dialogue plus non-verbal audio (music, SFX) for viewers who can't. Default: `'subtitles'`.",
  },
  {
    option: "srclang",
    purpose:
      "Two-letter ISO 639-1 language code (`en`, `es`, `fr`, …). Determines the language shown in the captions menu.",
  },
  {
    option: "label",
    purpose:
      "Display name in the captions menu. Free-form - e.g. `'English'`, `'Spanish'`, `'English (CC)'`.",
  },
  {
    option: "default",
    purpose:
      "Whether this track loads by default. Set `true` on the primary language so captions appear without the viewer enabling them.",
  },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <nav className="mb-4 text-sm text-zinc-500">
        <a href="#" className="hover:text-zinc-900">
          Product tour
        </a>
        <span className="mx-2">/</span>
        <span>Overview</span>
      </nav>

      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">
          ImageKit product overview
        </h1>
        <p className="mt-2 text-zinc-600">
          13-minute walkthrough with Rahul, co-founder · English, Spanish, English (CC)
        </p>
      </header>

      <div className="mb-8 rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-700 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
          What are WebVTT subtitles?
        </p>
        <p className="mt-2">
          WebVTT (Web Video Text Tracks) is the web-native subtitle format. The
          ImageKit Video Player reads a{" "}
          <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs">
            textTracks
          </code>{" "}
          array on the source and renders a native captions menu in the control
          bar. This demo ships three hand-authored tracks under{" "}
          <code>public/subtitles/</code> - English, Spanish, and English (CC).
          See{" "}
          <a
            className="underline decoration-zinc-300 hover:decoration-zinc-700"
            href="https://imagekit.io/docs/video-player/subtitles-and-chapters"
            target="_blank"
            rel="noreferrer"
          >
            the subtitles &amp; chapters docs
          </a>{" "}
          for the full option list.
        </p>
        <p className="mt-3 text-xs text-zinc-500">
          <span className="font-semibold text-zinc-700">Try this →</span> press
          play, toggle the captions button to see the default English track
          (&ldquo;Hi, I&rsquo;m Rahul...&rdquo;), then open the captions menu
          to switch to Spanish or English (CC) - the CC variant adds a
          speaker tag on the first line and{" "}
          <code>[screen: ...]</code> annotations at chapter transitions.
        </p>
      </div>

      <LessonPlayer />

      <div className="mt-10">
        <h2 className="text-base font-semibold">Track options</h2>
        <p className="mt-2 text-sm text-zinc-600">
          Each entry in the source&rsquo;s <code>textTracks</code> array
          describes one subtitle or caption track.
        </p>
        <div className="mt-4 overflow-hidden rounded-xl border border-zinc-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 text-xs uppercase tracking-widest text-zinc-500">
              <tr>
                <th className="px-4 py-3 font-semibold">Option</th>
                <th className="px-4 py-3 font-semibold">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 text-zinc-700">
              {TRACK_OPTIONS.map((o) => (
                <tr key={o.option}>
                  <td className="whitespace-nowrap px-4 py-3 align-top">
                    <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs">
                      {o.option}
                    </code>
                  </td>
                  <td className="px-4 py-3">{o.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-base font-semibold">Subtitles vs captions</h2>
        <p className="mt-3 text-sm text-zinc-700">
          <code>kind=&quot;subtitles&quot;</code> is the translation of
          dialogue for viewers who can hear the audio.{" "}
          <code>kind=&quot;captions&quot;</code> transcribes both dialogue and
          non-verbal audio (music, sound effects, speaker changes) for viewers
          who can&rsquo;t. The distinction is why{" "}
          <code>lesson-en.vtt</code> and <code>lesson-en-cc.vtt</code> are two
          separate tracks in this demo - same language, different intent.
        </p>
      </div>

      <div className="mt-10">
        <h2 className="text-base font-semibold">Why not just an SRT file?</h2>
        <p className="mt-3 text-sm text-zinc-700">
          Every subtitle tool exports SRT, but browsers only render WebVTT in{" "}
          <code>&lt;track&gt;</code> elements. One-line conversion:{" "}
          <code>ffmpeg -i in.srt out.vtt</code>. From there the flow is the
          same as this demo.
        </p>
      </div>

      <div className="mt-12 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Build it yourself
        </p>
        <h2 className="mt-1 text-xl font-semibold tracking-tight">
          Add subtitles to an MP4 video with ImageKit
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-zinc-700">
          Everything you saw above is one array on the player&rsquo;s{" "}
          <code>source</code> prop. No transcription queue, no player plugin,
          no custom UI - the captions menu and track switching are both
          built into the SDK.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            className="inline-flex items-center rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
            href="https://imagekit.io/registration"
            target="_blank"
            rel="noreferrer"
          >
            Try ImageKit free
          </a>
          <a
            className="text-sm font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-700"
            href="https://imagekit.io/blog/add-subtitles-to-mp4-videos/"
            target="_blank"
            rel="noreferrer"
          >
            Read the blog post
          </a>
          <a
            className="text-sm font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-700"
            href="https://imagekit.io/docs/video-player/subtitles-and-chapters"
            target="_blank"
            rel="noreferrer"
          >
            Subtitles &amp; chapters docs
          </a>
        </div>
      </div>
    </main>
  );
}
