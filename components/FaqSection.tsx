import { FAQ } from "../lib/site";

export function FaqSection() {
  return (
    <section aria-labelledby="faq-heading" className="border-t border-border">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h2
          id="faq-heading"
          className="mb-8 text-center text-3xl font-bold tracking-tight"
        >
          Häufige Fragen
        </h2>
        <div className="flex flex-col gap-3">
          {FAQ.map(({ question, answer }) => (
            <details
              key={question}
              className="group rounded-xl border border-border bg-card p-5"
            >
              <summary className="cursor-pointer list-none font-semibold marker:hidden">
                {question}
              </summary>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
