import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: "Mentions légales — Orbis Tech" },
      { name: "description", content: "Mentions légales du site Orbis Tech." },
    ],
    links: [{ rel: "canonical", href: "/mentions-legales" }],
  }),
  component: () => (
    <section className="mx-auto max-w-3xl px-6 pt-20 pb-32">
      <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">Mentions légales</h1>
      <div className="mt-10 space-y-8 text-sm text-muted-foreground leading-relaxed">
        <div>
          <h2 className="text-base font-semibold text-foreground">Éditeur du site</h2>
          <p className="mt-2">Orbis Tech — Noah Maameri<br />Email&nbsp;: noahmaameri@gmail.com<br />Téléphone&nbsp;: 06 15 58 87 78</p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground">Directeur de la publication</h2>
          <p className="mt-2">Noah Maameri</p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground">Hébergement</h2>
          <p className="mt-2">Le site est hébergé par Lovable / Cloudflare.</p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground">Propriété intellectuelle</h2>
          <p className="mt-2">L'ensemble des contenus (textes, images, logo) présents sur ce site est la propriété exclusive d'Orbis Tech, sauf mention contraire. Toute reproduction, totale ou partielle, est interdite sans autorisation préalable.</p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground">Contact</h2>
          <p className="mt-2">Pour toute question, contactez-nous à <a className="underline" href="mailto:noahmaameri@gmail.com">noahmaameri@gmail.com</a>.</p>
        </div>
      </div>
    </section>
  ),
});