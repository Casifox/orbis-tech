import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "À propos — Orbis Tech" },
      { name: "description", content: "Orbis Tech est une agence digitale spécialisée dans la création de sites modernes et performants pour les entrepreneurs et entreprises locales." },
      { property: "og:title", content: "À propos — Orbis Tech" },
      { property: "og:description", content: "Notre mission : aider les petites structures à rayonner en ligne." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 pt-20 md:pt-28 pb-12 text-center">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">À propos</p>
          <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight">
            Une agence à taille humaine, des résultats à la hauteur des grandes marques.
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-12 space-y-6 text-lg text-muted-foreground leading-relaxed">
        <Reveal>
          <p>
            <span className="text-foreground font-medium">Orbis Tech</span> est une agence digitale spécialisée
            dans la création de sites modernes et performants pour les entrepreneurs et entreprises locales.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <p>
            Notre mission : aider les petites structures à avoir une présence en ligne digne des plus grandes marques.
            Parce qu'un site bien pensé n'est pas un luxe, c'est un levier de croissance.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Simplicité", d: "Un design clair, une expérience fluide, sans superflu." },
            { t: "Performance", d: "Des sites rapides, optimisés pour tous les appareils." },
            { t: "Clarté", d: "Une communication directe, des engagements tenus." },
            { t: "Design premium", d: "L'attention portée aux détails fait toute la différence." },
          ].map((v, i) => (
            <Reveal key={v.t} delay={i * 80}>
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <h3 className="font-semibold">{v.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-24">
        <Reveal>
          <div className="rounded-[2rem] border border-border p-12 text-center" style={{ background: "var(--gradient-subtle)" }}>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">Travaillons ensemble.</h2>
            <p className="mt-3 text-muted-foreground">Parlez-nous de votre projet, nous vous répondons sous 24h.</p>
            <Link to="/contact" className="mt-8 inline-flex items-center rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition">
              Nous contacter
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}