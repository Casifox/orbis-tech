import { createFileRoute, Link } from "@tanstack/react-router";
import heroImage from "../assets/hero-devices.jpg";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Orbis Tech — Sites internet modernes pour entrepreneurs" },
      { name: "description", content: "Orbis Tech crée des sites élégants, rapides et efficaces pour artisans, indépendants, restaurants et entreprises locales." },
      { property: "og:title", content: "Orbis Tech — Sites internet modernes" },
      { property: "og:description", content: "Sites vitrines, landing pages et mini-sites de gestion premium." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-subtle)" }} />
        <div className="mx-auto max-w-6xl px-6 pt-24 pb-16 md:pt-32 md:pb-24 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Agence digitale française
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight max-w-4xl mx-auto leading-[1.05]">
              Des sites modernes qui font grandir votre entreprise.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Orbis Tech crée des sites internet élégants, rapides et efficaces pour les entrepreneurs, artisans et entreprises locales.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link to="/contact" className="inline-flex items-center rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition shadow-[var(--shadow-soft)]">
                Demander un devis
              </Link>
              <a href="#pricing" className="inline-flex items-center rounded-full border border-border bg-background/70 px-6 py-3 text-sm font-medium hover:bg-secondary transition">
                Voir nos offres
              </a>
            </div>
          </Reveal>

          <Reveal delay={500}>
            <div className="mt-16 md:mt-24 mx-auto max-w-5xl">
              <div className="rounded-3xl overflow-hidden shadow-[var(--shadow-glass)] border border-border bg-card">
                <img
                  src={heroImage}
                  alt="Mockup d'un site moderne créé par Orbis Tech sur MacBook et iPhone"
                  width={1600}
                  height={1100}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="mx-auto max-w-5xl px-6 py-24 md:py-32">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-center max-w-3xl mx-auto">
            Votre site actuel ne vous apporte pas de clients&nbsp;?
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {[
            "Site ancien ou peu professionnel",
            "Pas optimisé mobile",
            "Trop lent à charger",
            "Difficile à modifier vous-même",
            "Manque de crédibilité auprès des clients",
            "Ne génère aucune demande",
          ].map((t, i) => (
            <Reveal key={t} delay={i * 60}>
              <div className="rounded-2xl border border-border bg-card p-5 flex items-start gap-3">
                <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground text-xs">×</span>
                <p className="text-foreground/90">{t}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <p className="mt-12 text-center text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Un bon site doit travailler pour vous, <span className="text-foreground">24h/24</span>.
          </p>
        </Reveal>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Nos services</p>
            <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">Tout ce dont vous avez besoin.</h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {[
            {
              icon: "◐",
              title: "Site Vitrine",
              desc: "Pour artisans, indépendants, restaurants et coachs. Pages Accueil, Services, À propos, Contact. Présentez votre activité et inspirez confiance.",
            },
            {
              icon: "◇",
              title: "Landing Page",
              desc: "Une page unique, claire et impactante. Parfait pour lancer rapidement une offre et générer des contacts.",
            },
            {
              icon: "◈",
              title: "Mini-Site Gestion",
              desc: "Prise de rendez-vous, formulaires avancés, tableau de suivi, espace client. Gagnez du temps et automatisez.",
            },
            {
              icon: "◉",
              title: "Maintenance Mensuelle",
              desc: "Mises à jour, modifications, ajout de contenu, support et sauvegardes. Votre site toujours à jour.",
            },
          ].map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <article className="group h-full rounded-3xl border border-border bg-card p-8 hover:shadow-[var(--shadow-glass)] transition-all duration-500">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-2xl">{s.icon}</div>
                <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{s.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="mx-auto max-w-6xl px-6 py-24 md:py-32 scroll-mt-20">
        <Reveal>
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Tarifs</p>
            <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">Des offres simples et transparentes.</h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            {
              name: "Start",
              price: "490 €",
              maint: "49 €/mois",
              features: ["Landing page ou mini site", "Design moderne", "Formulaire de contact", "Optimisé mobile", "Livraison rapide"],
              highlight: false,
            },
            {
              name: "Pro",
              price: "990 €",
              maint: "99 €/mois",
              features: ["4 à 5 pages", "SEO de base", "Formulaire avancé", "Intégration calendrier", "Design sur mesure"],
              highlight: true,
            },
            {
              name: "Business",
              price: "1 990 €",
              maint: "300 €+/mois",
              features: ["Site complet", "Gestion & réservation", "Espace client", "Optimisation avancée", "Maintenance incluse"],
              highlight: false,
            },
          ].map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <div
                className={`relative h-full rounded-3xl p-8 border transition-all duration-500 hover:-translate-y-1 ${
                  p.highlight
                    ? "bg-foreground text-background border-foreground shadow-[var(--shadow-glass)]"
                    : "bg-card border-border hover:shadow-[var(--shadow-soft)]"
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 right-6 rounded-full bg-accent text-accent-foreground px-3 py-1 text-xs font-medium">
                    Le plus choisi
                  </span>
                )}
                <p className={`text-sm uppercase tracking-widest ${p.highlight ? "text-background/60" : "text-muted-foreground"}`}>Pack</p>
                <h3 className="mt-1 text-2xl font-semibold">{p.name}</h3>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-semibold tracking-tight">{p.price}</span>
                  <span className={`text-sm font-medium ${p.highlight ? "text-background/70" : "text-muted-foreground"}`}>TTC</span>
                </div>
                <p className={`mt-1 text-sm ${p.highlight ? "text-background/60" : "text-muted-foreground"}`}>puis {p.maint} en option</p>
                <ul className="mt-8 space-y-3 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className={`mt-1 h-1.5 w-1.5 rounded-full ${p.highlight ? "bg-background" : "bg-foreground"}`} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition ${
                    p.highlight
                      ? "bg-background text-foreground hover:opacity-90"
                      : "bg-foreground text-background hover:opacity-90"
                  }`}
                >
                  Choisir {p.name}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHY */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-center max-w-3xl mx-auto">
            Pourquoi choisir Orbis Tech ?
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Design premium", d: "Une esthétique soignée, inspirée des meilleures marques." },
            { t: "Performance", d: "Sites rapides, optimisés pour mobile et le référencement." },
            { t: "Livraison rapide", d: "Votre site en ligne en quelques jours, pas en mois." },
            { t: "Accompagnement", d: "Un interlocuteur unique, à l'écoute, du début à la fin." },
          ].map((it, i) => (
            <Reveal key={it.t} delay={i * 80}>
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <div className="h-8 w-8 rounded-full border border-foreground/20 flex items-center justify-center text-xs">✓</div>
                <h3 className="mt-4 font-semibold">{it.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Notre processus</p>
            <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">Comment ça fonctionne ?</h2>
          </div>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-4">
          {[
            { n: "01", t: "Échange", d: "Analyse de votre besoin et de vos objectifs." },
            { n: "02", t: "Design", d: "Création d'une maquette moderne et sur mesure." },
            { n: "03", t: "Développement", d: "Développement performant et optimisé." },
            { n: "04", t: "Mise en ligne", d: "Lancement, formation et suivi." },
          ].map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <span className="text-xs font-medium text-accent">{s.n}</span>
                <h3 className="mt-3 text-lg font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Reveal>
          <div className="relative rounded-[2rem] overflow-hidden border border-border p-12 md:p-20 text-center" style={{ background: "var(--gradient-subtle)" }}>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight max-w-2xl mx-auto">
              Prêt à améliorer votre image en ligne&nbsp;?
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Discutons de votre projet — un devis personnalisé sous 24h, sans engagement.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition shadow-[var(--shadow-soft)]"
            >
              Demander mon devis gratuit
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
