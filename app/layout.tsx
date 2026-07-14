import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ImageKit product overview - WebVTT subtitles demo",
  description:
    "ImageKit Video Player SDK demo: a 13-minute product walkthrough with three hand-authored WebVTT subtitle tracks (English, Spanish, English CC) passed to the player via the `textTracks` prop, no AI generation required.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
