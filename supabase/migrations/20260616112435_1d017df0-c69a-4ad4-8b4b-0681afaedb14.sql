
-- Allow authenticated users to execute has_role (needed by RLS policies)
GRANT EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) TO authenticated, anon;

-- Multi-image support for projects
CREATE TABLE public.project_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  image_path TEXT NOT NULL,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.project_images TO anon, authenticated;
GRANT ALL ON public.project_images TO service_role;
GRANT INSERT, UPDATE, DELETE ON public.project_images TO authenticated;
ALTER TABLE public.project_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anyone reads project_images" ON public.project_images
  FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admins manage project_images" ON public.project_images
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Also ensure admins can insert/update/delete projects & folders via GRANT (was missing for authenticated)
GRANT INSERT, UPDATE, DELETE ON public.projects TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.project_folders TO authenticated;
