import { Link } from "@tanstack/react-router";
import logoSrc from "../assets/orbistech-logo.png";

export function SiteFooter() {
  return (
    <footer className="border-t border-border mt-32">
      <div className="mx-auto max-w-6xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2">
            <img src={logoSrc} alt="Orbis Tech" className="h-8 w-auto" />
          </Link>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm">
            Des sites internet élégants, rapides et efficaces pour les entrepreneurs et entreprises locales.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-medium mb-4">Navigation</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-foreground">Accueil</Link></li>
            <li><Link to="/services" className="hover:text-foreground">Services</Link></li>
            <li><Link to="/projets" className="hover:text-foreground">Projets</Link></li>
            <li><Link to="/about" className="hover:text-foreground">À propos</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
            <li><Link to="/mentions-legales" className="hover:text-foreground">Mentions légales</Link></li>
            <li><Link to="/politique-confidentialite" className="hover:text-foreground">Politique de confidentialité</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-medium mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li>noahmaameri@gmail.com</li>
            <li>06 15 58 87 78</li>
            <li>Réponse sous 24h</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-6 text-xs text-muted-foreground flex flex-wrap items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Orbis Tech. Tous droits réservés.</span>
          <span>Conçu avec soin en France.</span>
        </div>
      </div>
    </footer>
  );
}

