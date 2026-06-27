import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/projets")({
  head: () => ({
    meta: [
      { title: "Nos projets — Orbis Tech" },
      { name: "description", content: "Découvrez les sites internet créés par Orbis Tech pour ses clients." },
      { property: "og:title", content: "Nos projets — Orbis Tech" },
      { property: "og:description", content: "Sélection de réalisations Orbis Tech." },
    ],
    links: [{ rel: "canonical", href: "/projets" }],
  }),
  component: ProjectsPage,
});

type Folder = { id: string; name: string; slug: string };
type Project = { id: string; folder_id: string | null; title: string; description: string | null; image_path: string; link_url: string | null };
type ProjectImage = { id: string; project_id: string; image_path: string; display_order: number };

function ProjectsPage() {
  const [folders, setFolders] = useState<Folder[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [active, setActive] = useState<string>("all");
  const [urls, setUrls] = useState<Record<string, string>>({});
  const [imagesByProject, setImagesByProject] = useState<Record<string, ProjectImage[]>>({});
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    (async () => {
      const [f, p, pi] = await Promise.all([
        supabase.from("project_folders").select("*").order("display_order"),
        supabase.from("projects").select("*").order("created_at", { ascending: false }),
        supabase.from("project_images" as never).select("*").order("display_order") as never,
      ]);
      setFolders((f.data as Folder[]) ?? []);
      const proj = (p.data as Project[]) ?? [];
      setProjects(proj);
      const pImages = ((pi as { data: ProjectImage[] | null }).data) ?? [];
      const byProject: Record<string, ProjectImage[]> = {};
      pImages.forEach((im) => { (byProject[im.project_id] ||= []).push(im); });
      setImagesByProject(byProject);
      const paths = [...proj.map((x) => x.image_path), ...pImages.map((x) => x.image_path)];
      if (paths.length) {
        const { data: signed } = await supabase.storage.from("project-images").createSignedUrls(paths, 60 * 60 * 24 * 365);
        const m: Record<string, string> = {};
        signed?.forEach((s, i) => { if (s.signedUrl) m[paths[i]] = s.signedUrl; });
        setUrls(m);
      }
    })();
  }, []);

  const filtered = active === "all" ? projects : projects.filter((p) => p.folder_id === active);

  function openLightbox(p: Project) {
    setOpenProject(p);
    setSlideIdx(0);
  }

  const allSlides = openProject
    ? (() => {
        const extras = imagesByProject[openProject.id] ?? [];
        const hasExtras = extras.length > 0;
        // If project_images exist, they include the cover (display_order 0); else use cover only
        return hasExtras ? extras.map((e) => e.image_path) : [openProject.image_path];
      })()
    : [];

  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pt-20 md:pt-28 pb-12 text-center">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Réalisations</p>
          <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight">Nos projets récents.</h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Une sélection de sites livrés pour des artisans, indépendants et entreprises locales.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button onClick={() => setActive("all")}
            className={`rounded-full px-4 py-2 text-sm border transition ${active === "all" ? "bg-foreground text-background border-foreground" : "border-border hover:bg-secondary"}`}>
            Tous
          </button>
          {folders.map((f) => (
            <button key={f.id} onClick={() => setActive(f.id)}
              className={`rounded-full px-4 py-2 text-sm border transition ${active === f.id ? "bg-foreground text-background border-foreground" : "border-border hover:bg-secondary"}`}>
              {f.name}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 pb-24">
          {filtered.map((p, i) => {
            const extrasCount = imagesByProject[p.id]?.length ?? 0;
            const totalImages = extrasCount > 0 ? extrasCount : 1;
            return (
              <Reveal key={p.id} delay={i * 60}>
                <article className="group rounded-3xl border border-border bg-card overflow-hidden hover:shadow-[var(--shadow-glass)] transition-all duration-500">
                  <button type="button" onClick={() => openLightbox(p)} className="block w-full text-left">
                    {urls[p.image_path] && (
                      <div className="aspect-video overflow-hidden relative">
                        <img src={urls[p.image_path]} alt={p.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        {totalImages > 1 && (
                          <span className="absolute top-3 right-3 rounded-full bg-black/60 text-white text-xs px-2.5 py-1 backdrop-blur">
                            {totalImages} photos
                          </span>
                        )}
                      </div>
                    )}
                    <div className="p-6">
                      <h2 className="font-semibold tracking-tight">{p.title}</h2>
                      {p.description && <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>}
                      <span className="mt-4 inline-block text-sm font-medium text-muted-foreground group-hover:text-foreground transition">
                        Voir les captures →
                      </span>
                    </div>
                  </button>
                  {p.link_url && (
                    <div className="px-6 pb-6 -mt-2">
                      <a href={p.link_url} target="_blank" rel="noreferrer noopener"
                        className="text-sm font-medium hover:underline">
                        Visiter le site ↗
                      </a>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
          {filtered.length === 0 && (
            <p className="col-span-full text-center text-muted-foreground py-16">
              Aucun projet à afficher pour le moment.
            </p>
          )}
        </div>
      </section>

      {openProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col"
          onClick={() => setOpenProject(null)}>
          <div className="flex items-center justify-between px-6 py-4 text-white">
            <div>
              <p className="font-semibold">{openProject.title}</p>
              <p className="text-xs text-white/70">{slideIdx + 1} / {allSlides.length}</p>
            </div>
            <button onClick={() => setOpenProject(null)}
              className="rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 text-sm transition">
              Fermer ✕
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center px-4 pb-4 relative" onClick={(e) => e.stopPropagation()}>
            {allSlides.length > 1 && (
              <button onClick={() => setSlideIdx((i) => (i - 1 + allSlides.length) % allSlides.length)}
                className="absolute left-4 md:left-8 z-10 rounded-full bg-white/10 hover:bg-white/20 text-white w-12 h-12 flex items-center justify-center text-2xl transition">
                ‹
              </button>
            )}
            {urls[allSlides[slideIdx]] && (
              <img src={urls[allSlides[slideIdx]]} alt={`${openProject.title} ${slideIdx + 1}`}
                className="max-h-full max-w-full object-contain rounded-2xl shadow-2xl" />
            )}
            {allSlides.length > 1 && (
              <button onClick={() => setSlideIdx((i) => (i + 1) % allSlides.length)}
                className="absolute right-4 md:right-8 z-10 rounded-full bg-white/10 hover:bg-white/20 text-white w-12 h-12 flex items-center justify-center text-2xl transition">
                ›
              </button>
            )}
          </div>
          {allSlides.length > 1 && (
            <div className="flex gap-2 justify-center pb-6 px-4 overflow-x-auto" onClick={(e) => e.stopPropagation()}>
              {allSlides.map((path, i) => (
                <button key={path} onClick={() => setSlideIdx(i)}
                  className={`shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition ${i === slideIdx ? "border-white" : "border-transparent opacity-60 hover:opacity-100"}`}>
                  {urls[path] && <img src={urls[path]} alt="" className="w-full h-full object-cover" />}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}