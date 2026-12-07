import { APP_STORE_URL, PLAY_STORE_URL } from "../lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
      <nav aria-label="App herunterladen" className="mb-4 flex justify-center gap-6">
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          Bobs Archiv im App Store
        </a>
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          Bobs Archiv bei Google Play
        </a>
      </nav>
      <p className="mb-2">
        Powered by{" "}
        <a
          href="https://www.ddfdb.de"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          ddfdb.de
        </a>{" "}
        &amp;{" "}
        <a
          href="https://dreimetadaten.de"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          dreimetadaten.de
        </a>
      </p>
      <p className="mx-auto max-w-2xl px-6 text-xs">
        Bobs Archiv ist eine inoffizielle Fan-App und steht in keiner Verbindung
        zu den Rechteinhabern von „Die drei ???".
      </p>
    </footer>
  );
}
