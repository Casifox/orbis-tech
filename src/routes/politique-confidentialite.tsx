import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/politique-confidentialite")({
  head: () => ({
    meta: [
      { title: "Politique de confidentialité — Orbis Tech" },
      { name: "description", content: "Politique de confidentialité et traitement des données personnelles d'Orbis Tech." },
    ],
    links: [{ rel: "canonical", href: "/politique-confidentialite" }],
  }),
  component: () => (
    <section className="mx-auto max-w-3xl px-6 pt-20 pb-32">
      <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">Politique de confidentialité</h1>
      <div className="mt-10 space-y-8 text-sm text-muted-foreground leading-relaxed">
        <div>
          <h2 className="text-base font-semibold text-foreground">Données collectées</h2>
          <p className="mt-2">Lorsque vous nous contactez par email ou téléphone, nous recueillons uniquement les informations que vous nous transmettez (nom, email, téléphone, message) afin de répondre à votre demande.</p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground">Utilisation des données</h2>
          <p className="mt-2">Vos données sont utilisées exclusivement dans le cadre de l'étude de votre projet, de la rédaction de devis et du suivi commercial. Elles ne sont ni revendues, ni transmises à des tiers.</p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground">Conservation</h2>
          <p className="mt-2">Les données sont conservées 3 ans à compter du dernier contact, puis supprimées.</p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground">Vos droits (RGPD)</h2>
          <p className="mt-2">Conformément au Règlement Général sur la Protection des Données, vous disposez d'un droit d'accès, de rectification, d'effacement, d'opposition et de portabilité de vos données. Pour exercer ces droits, écrivez-nous à <a className="underline" href="mailto:noahmaameri@gmail.com">noahmaameri@gmail.com</a>.</p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground">Cookies</h2>
          <p className="mt-2">Ce site n'utilise pas de cookies de suivi publicitaire. Seuls des cookies techniques nécessaires au bon fonctionnement peuvent être utilisés.</p>
        </div>
      </div>
    </section>
  ),
});