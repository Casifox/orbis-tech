import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Admin — Orbis Tech" }, { name: "robots", content: "noindex" }] }),
  component: AdminPage,
});

type Folder = { id: string; name: string; slug: string };
type Project = { id: string; folder_id: string | null; title: string; description: string | null; image_path: string; link_url: string | null };
type ProjectImage = { id: string; project_id: string; image_path: string };

function slugify(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function AdminPage() {
  const navigate = useNavigate();
  const [folders, setFolders] = useState<Folder[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [newFolder, setNewFolder] = useState("");
  const [selFolder, setSelFolder] = useState<string>("");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [link, setLink] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [imgUrls, setImgUrls] = useState<Record<string, string>>({});
  const [extraImages, setExtraImages] = useState<Record<string, ProjectImage[]>>({});

  const load = useCallback(async () => {
    const [f, p, pi] = await Promise.all([
      supabase.from("project_folders").select("*").order("display_order"),
      supabase.from("projects").select("*").order("created_at", { ascending: false }),
      supabase.from("project_images" as never).select("*").order("display_order") as never,
    ]);
    setFolders((f.data as Folder[]) ?? []);
    setProjects((p.data as Project[]) ?? []);
    const pImages = ((pi as { data: ProjectImage[] | null }).data) ?? [];
    const byProject: Record<string, ProjectImage[]> = {};
    pImages.forEach((im) => { (byProject[im.project_id] ||= []).push(im); });
    setExtraImages(byProject);
    const paths = [
      ...((p.data as Project[]) ?? []).map((x) => x.image_path),
      ...pImages.map((x) => x.image_path),
    ];
    if (paths.length) {
      const { data: signed } = await supabase.storage.from("project-images").createSignedUrls(paths, 60 * 60 * 24 * 365);
      const map: Record<string, string> = {};
      signed?.forEach((s, i) => { if (s.signedUrl) map[paths[i]] = s.signedUrl; });
      setImgUrls(map);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/" });
  }

  async function addFolder(e: React.FormEvent) {
    e.preventDefault();
    if (!newFolder.trim()) return;
    const slug = slugify(newFolder);
    await supabase.from("project_folders").insert({ name: newFolder, slug });
    setNewFolder("");
    load();
  }

  async function deleteFolder(id: string) {
    if (!confirm("Supprimer ce dossier ? Les projets seront déplacés dans 'Sans dossier'.")) return;
    await supabase.from("project_folders").delete().eq("id", id);
    load();
  }

  async function uploadProject(e: React.FormEvent) {
    e.preventDefault();
    const allFiles = files.length ? files : (file ? [file] : []);
    if (allFiles.length === 0 || !title.trim()) return;
    setUploading(true);
    try {
      const uploadedPaths: string[] = [];
      for (const f of allFiles) {
        const ext = f.name.split(".").pop() || "png";
        const path = `${crypto.randomUUID()}.${ext}`;
        const { error: upErr } = await supabase.storage.from("project-images").upload(path, f, { upsert: false });
        if (upErr) throw upErr;
        uploadedPaths.push(path);
      }
      const { data: inserted, error: insErr } = await supabase.from("projects").insert({
        title, description: desc || null, link_url: link || null,
        image_path: uploadedPaths[0],
        folder_id: selFolder || null,
      }).select().single();
      if (insErr) throw insErr;
      if (uploadedPaths.length > 1 && inserted) {
        const rows = uploadedPaths.map((p, i) => ({ project_id: (inserted as Project).id, image_path: p, display_order: i }));
        const { error: imgErr } = await supabase.from("project_images" as never).insert(rows as never);
        if (imgErr) throw imgErr;
      }
      setTitle(""); setDesc(""); setLink(""); setFile(null); setFiles([]);
    } catch (err) {
      alert((err as Error).message);
    }
    setUploading(false);
    load();
  }

  async function deleteProject(p: Project) {
    if (!confirm(`Supprimer "${p.title}" ?`)) return;
    const extras = extraImages[p.id] ?? [];
    const allPaths = [p.image_path, ...extras.map((e) => e.image_path)];
    await supabase.storage.from("project-images").remove(allPaths);
    await supabase.from("projects").delete().eq("id", p.id);
    load();
  }

  return (
    <section className="mx-auto max-w-6xl px-6 pt-16 pb-24">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Administration</h1>
          <p className="mt-1 text-sm text-muted-foreground">Gérez vos dossiers et projets.</p>
        </div>
        <button onClick={signOut} className="rounded-full border border-border px-4 py-2 text-sm hover:bg-secondary transition">
          Se déconnecter
        </button>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {/* Folders */}
        <div className="rounded-3xl border border-border bg-card p-6">
          <h2 className="text-lg font-semibold">Dossiers</h2>
          <form onSubmit={addFolder} className="mt-4 flex gap-2">
            <input value={newFolder} onChange={(e) => setNewFolder(e.target.value)} placeholder="Nom du dossier"
              className="flex-1 rounded-xl border border-border bg-background px-4 py-2 text-sm" />
            <button className="rounded-full bg-foreground text-background px-4 py-2 text-sm">Ajouter</button>
          </form>
          <ul className="mt-6 space-y-2">
            {folders.map((f) => (
              <li key={f.id} className="flex items-center justify-between rounded-xl border border-border px-4 py-2 text-sm">
                <span>{f.name}</span>
                <button onClick={() => deleteFolder(f.id)} className="text-xs text-muted-foreground hover:text-foreground">Supprimer</button>
              </li>
            ))}
            {folders.length === 0 && <li className="text-sm text-muted-foreground">Aucun dossier pour l'instant.</li>}
          </ul>
        </div>

        {/* New project */}
        <div className="rounded-3xl border border-border bg-card p-6">
          <h2 className="text-lg font-semibold">Ajouter un projet</h2>
          <form onSubmit={uploadProject} className="mt-4 space-y-3">
            <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Titre"
              className="w-full rounded-xl border border-border bg-background px-4 py-2 text-sm" />
            <textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description (optionnel)" rows={2}
              className="w-full rounded-xl border border-border bg-background px-4 py-2 text-sm" />
            <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="Lien du site (optionnel)"
              className="w-full rounded-xl border border-border bg-background px-4 py-2 text-sm" />
            <select value={selFolder} onChange={(e) => setSelFolder(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2 text-sm">
              <option value="">Sans dossier</option>
              {folders.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
            </select>
            <label className="block text-sm font-medium">Captures d'écran (plusieurs possibles)</label>
            <input required type="file" accept="image/*" multiple
              onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
              className="w-full text-sm" />
            {files.length > 0 && (
              <p className="text-xs text-muted-foreground">{files.length} fichier(s) sélectionné(s)</p>
            )}
            <button disabled={uploading} className="rounded-full bg-foreground text-background px-5 py-2 text-sm disabled:opacity-50">
              {uploading ? "Envoi..." : "Publier"}
            </button>
          </form>
        </div>
      </div>

      {/* Projects list */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold">Projets ({projects.length})</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <div key={p.id} className="rounded-2xl border border-border bg-card overflow-hidden">
              {imgUrls[p.image_path] && <img src={imgUrls[p.image_path]} alt={p.title} className="aspect-video w-full object-cover" />}
              <div className="p-4">
                <p className="font-medium">{p.title}</p>
                <p className="text-xs text-muted-foreground">{folders.find((f) => f.id === p.folder_id)?.name ?? "Sans dossier"}</p>
                {extraImages[p.id]?.length > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">+ {extraImages[p.id].length} image(s) supplémentaire(s)</p>
                )}
                <button onClick={() => deleteProject(p)} className="mt-3 text-xs text-red-600 hover:underline">Supprimer</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}