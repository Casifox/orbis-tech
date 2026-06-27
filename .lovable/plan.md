## Ce que je vais faire

### 1. Logo officiel
- Uploader `orbistech_logo.png` via lovable-assets
- L'intégrer dans `SiteHeader` et `SiteFooter` (remplace le logo texte/icône actuel)
- L'utiliser comme favicon

### 2. Compte admin + authentification
- Activer email/password dans l'auth Lovable Cloud (sans confirmation email)
- Migration SQL :
  - Enum `app_role` (`admin`, `user`)
  - Table `user_roles` + RLS + fonction `has_role()`
  - Création du compte `noahmaameri@gmail.com` / `Admin71@71Noah` via seed (insert dans auth + user_roles role=admin)
- Page `/auth` (login uniquement, pas d'inscription publique)
- Layout protégé `_authenticated/admin` accessible uniquement aux admins

### 3. Page Projets (publique) + Admin (privé)
- Migration : tables `project_folders` (id, name, slug) et `projects` (id, folder_id, title, description, image_url, display_order)
- Bucket Storage `projects` (public en lecture, écriture admin)
- Route publique `/projets` : liste des dossiers (filtre par catégorie) + grille de screenshots
- Route admin `/admin` (sous `_authenticated/`) :
  - Gestion des dossiers (créer/renommer/supprimer)
  - Upload de screenshots avec titre + dossier
  - Suppression de projets
- Lien "Projets" ajouté dans la navigation

### 4. Prix TTC partout
- Ajouter `TTC` à côté de chaque prix dans `index.tsx` (section pricing)
- Ajouter une section tarifs complète dans `services.tsx` avec les prix TTC
- Bouton "Voir nos offres" → scroll vers `#pricing` ou navigue vers `/services#tarifs`

### 5. Pages légales
- `/mentions-legales` : éditeur, hébergeur (Lovable), contact
- `/politique-confidentialite` : RGPD, données collectées (formulaire contact), droits
- Liens ajoutés dans le footer

## Détails techniques

- Auth : `supabase.auth.signInWithPassword` côté client ; route `_authenticated/route.tsx` géré par l'intégration
- Vérif admin : `has_role(auth.uid(), 'admin')` dans les policies + check côté client pour afficher/cacher l'UI admin
- Storage policies : SELECT public, INSERT/DELETE réservés aux admins via `has_role`
- Le compte admin sera créé via un script seed dans la migration (en utilisant `auth.users` directement avec `crypt()`)
