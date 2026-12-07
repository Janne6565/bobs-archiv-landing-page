import { Bell, History, PlayCircle, Shuffle } from "lucide-react";

const FEATURES = [
  {
    icon: Shuffle,
    title: "Zufällige Folge entdecken",
    text: "Keine Lust zu suchen? Bobs Archiv schlägt dir eine Die drei ??? Folge vor, die du noch nicht gehört hast – ideal für den nächsten Hörspielabend.",
  },
  {
    icon: History,
    title: "Hörfortschritt verfolgen",
    text: "Markiere gehörte Folgen und sieh auf einen Blick, wie viel der Serie du schon kennst. Filtere nach Sprecher, Folgentyp und mehr.",
  },
  {
    icon: PlayCircle,
    title: "Direkt auf Spotify, Apple Music & Deezer",
    text: "Öffne jede Folge mit einem Tipp in deinem Lieblings-Streamingdienst – ohne lange Suche in der App.",
  },
  {
    icon: Bell,
    title: "Benachrichtigung bei neuen Folgen",
    text: "Erhalte eine Push-Benachrichtigung, sobald eine neue Folge von Justus, Peter und Bob erscheint.",
  },
] as const;

export function FeatureSection() {
  return (
    <section
      aria-labelledby="features-heading"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2
          id="features-heading"
          className="mb-10 text-center text-3xl font-bold tracking-tight"
        >
          Alle Die drei ??? Hörspiele im Blick
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="rounded-xl border border-border bg-card p-6"
            >
              <Icon className="mb-4 size-7 text-primary" aria-hidden="true" />
              <h3 className="mb-2 text-lg font-semibold">{title}</h3>
              <p className="text-muted-foreground leading-relaxed">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
