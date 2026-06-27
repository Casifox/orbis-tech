import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Orbis Tech" },
      { name: "description", content: "Parlez-nous de votre projet. Réponse sous 24h, devis gratuit et sans engagement." },
      { property: "og:title", content: "Contact — Orbis Tech" },
      { property: "og:description", content: "Devis gratuit sous 24h." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pt-20 md:pt-28 pb-12 text-center">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Contact</p>
          <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight">Parlez-nous de votre projet.</h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Contactez-nous directement par email ou téléphone — réponse sous 24h avec un devis personnalisé.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24">
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            <a href="mailto:noahmaameri@gmail.com" className="rounded-2xl border border-border p-6 bg-card hover:shadow-[var(--shadow-soft)] transition">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Email</p>
              <p className="mt-1 font-medium">noahmaameri@gmail.com</p>
            </a>
            <a href="tel:+33615588778" className="rounded-2xl border border-border p-6 bg-card hover:shadow-[var(--shadow-soft)] transition">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Téléphone</p>
              <p className="mt-1 font-medium">06 15 58 87 78</p>
            </a>
            <div className="rounded-2xl border border-border p-6 bg-card sm:col-span-2">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Délai</p>
              <p className="mt-1 font-medium">Réponse sous 24h</p>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
