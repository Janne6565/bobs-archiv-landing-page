import discoverUrl from "../assets/screenshots/discover.webp";
import historyUrl from "../assets/screenshots/history.webp";
import streamingUrl from "../assets/screenshots/streaming.webp";

// Source images are 600x1298 (iPhone screenshot ratio); explicit size avoids layout shift.
const W = 600;
const H = 1298;

export function ScreenshotShowcase() {
  return (
    <div className="relative flex items-center justify-center py-8">
      {/* Left */}
      <img
        src={historyUrl}
        width={W}
        height={H}
        alt="Bobs Archiv Historie: Hörfortschritt über alle Die drei ??? Folgen"
        className="hidden md:block absolute left-0 z-10 w-52 h-auto -rotate-6 rounded-2xl shadow-2xl border border-border"
      />
      {/* Center */}
      <img
        src={discoverUrl}
        width={W}
        height={H}
        alt="Bobs Archiv: zufällig vorgeschlagene Die drei ??? Folge mit Beschreibung"
        fetchPriority="high"
        className="relative z-20 w-60 md:w-64 h-auto rounded-2xl shadow-2xl border border-border"
      />
      {/* Right */}
      <img
        src={streamingUrl}
        width={W}
        height={H}
        alt="Folge in Spotify, Apple Music oder Deezer öffnen"
        className="hidden md:block absolute right-0 z-10 w-52 h-auto rotate-6 rounded-2xl shadow-2xl border border-border"
      />
    </div>
  );
}
