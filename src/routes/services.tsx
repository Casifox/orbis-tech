import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Nos services — Orbis Tech" },
      { name: "description", content: "Sites vitrines, landing pages, mini-sites de gestion et maintenance. Découvrez les offres Orbis Tech pour faire grandir votre activité." },
      { property: "og:title", content: "Nos services — Orbis Tech" },
      { property: "og:description", content: "Toutes nos offres de création et de maintenance de sites internet." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const offers = [
  {
    title: "Site Vitrine",
    desc: "Présentez votre activité avec un site élégant et structuré.",
    price: "990 € TTC",
    maint: "99 €/mois TTC en option",
    included: ["4 à 5 pages sur mesure", "Design moderne et responsive", "Formulaire de contact", "Optimisation SEO de base", "Hébergement & nom de domaine"],
    for: "Artisans, restaurants, coachs, indépendants.",
    result: "Une image professionnelle qui inspire confiance dès la première visite.",
  },
  {
    title: "Landing Page",
    desc: "Une page unique, taillée pour la conversion.",
    price: "490 € TTC",
    maint: "49 €/mois TTC en option",
    included: ["Page unique impactante", "Copywriting orienté résultat", "Formulaire optimisé", "Tracking et analytics", "Livraison rapide"],
    for: "Lancement de produit, campagne marketing, offre limitée.",
    result: "Plus de prospects qualifiés en moins de temps.",
  },
  {
    title: "Mini-Site Gestion",
    desc: "Un site qui automatise une partie de votre activité.",
    price: "1 990 € TTC",
    maint: "300 €+/mois TTC en option",
    included: ["Prise de rendez-vous en ligne", "Formulaires avancés", "Tableau de suivi", "Espace client sécurisé", "Notifications automatiques"],
    for: "Coachs, thérapeutes, prestataires de services.",
    result: "Vous gagnez du temps chaque semaine grâce à l'automatisation.",
  },
  {
    title: "Maintenance Mensuelle",
    desc: "Votre site reste rapide, sûr et à jour.",
    price: "À partir de 49 € / mois TTC",
    maint: "Sans engagement",
    included: ["Mises à jour techniques", "Modifications de contenu", "Sauvegardes régulières", "Support prioritaire", "Suivi de performance"],
    for: "Toutes les entreprises qui veulent un site qui dure.",
    result: "Aucune mauvaise surprise. Votre site travaille pour vous.",
  },
];

const faqs = [
  { q: "Combien de temps pour créer un site ?", a: "Entre 5 et 20 jours selon la complexité. Une landing page peut être livrée en moins d'une semaine." },
  { q: "Est-ce que le site sera modifiable ?", a: "Oui. Nous vous formons à modifier vos contenus simplement, ou nous le faisons pour vous via la maintenance." },
  { q: "Est-ce que le site est optimisé mobile ?", a: "Toujours. Tous nos sites sont conçus mobile-first et testés sur les principaux appareils." },
  { q: "Proposez-vous un suivi après livraison ?", a: "Oui. Nos offres de maintenance assurent mises à jour, support et évolutions au fil du temps." },
];

function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pt-20 md:pt-28 pb-16 text-center">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Services</p>
          <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight">
            Des offres pensées pour les entrepreneurs.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Chaque projet est unique. Voici comment nous pouvons vous accompagner.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 grid gap-6 md:grid-cols-2">
        {offers.map((o, i) => (
          <Reveal key={o.title} delay={i * 80}>
            <article className="h-full rounded-3xl border border-border bg-card p-8">
              <h2 className="text-2xl font-semibold tracking-tight">{o.title}</h2>
              <p className="mt-2 text-muted-foreground">{o.desc}</p>

              <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-3xl font-semibold tracking-tight">{o.price}</span>
                <span className="text-sm text-muted-foreground">{o.maint}</span>
              </div>

              <h3 className="mt-6 text-xs uppercase tracking-widest text-muted-foreground">Inclus</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {o.included.map((it) => (
                  <li key={it} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-foreground" />
                    {it}
                  </li>
                ))}
              </ul>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 text-sm">
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Pour qui</p>
                  <p className="mt-1">{o.for}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Résultat</p>
                  <p className="mt-1">{o.result}</p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 md:py-32">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-center">Questions fréquentes</h2>
        </Reveal>
        <div className="mt-12 divide-y divide-border border-y border-border">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <details className="group py-6">
                <summary className="flex cursor-pointer items-center justify-between gap-6 text-left list-none">
                  <span className="text-lg font-medium">{f.q}</span>
                  <span className="h-8 w-8 shrink-0 rounded-full border border-border flex items-center justify-center text-muted-foreground group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-4 text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 text-center">
            <Link to="/contact" className="inline-flex items-center rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition">
              Discuter de mon projet
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}