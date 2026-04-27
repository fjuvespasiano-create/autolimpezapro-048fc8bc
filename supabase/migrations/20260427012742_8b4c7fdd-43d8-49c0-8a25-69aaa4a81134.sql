CREATE TYPE public.local_seo_page_status AS ENUM ('pending', 'published', 'rejected');

CREATE TABLE public.local_seo_pages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  city TEXT NOT NULL,
  neighborhood TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  status public.local_seo_page_status NOT NULL DEFAULT 'pending',
  meta_title TEXT,
  meta_description TEXT,
  h1 TEXT,
  content TEXT,
  word_count INTEGER NOT NULL DEFAULT 0,
  quality_score INTEGER NOT NULL DEFAULT 0,
  source TEXT NOT NULL DEFAULT 'location_flow',
  request_count INTEGER NOT NULL DEFAULT 1,
  first_requested_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  last_requested_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  published_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  CONSTRAINT local_seo_pages_city_check CHECK (char_length(trim(city)) BETWEEN 2 AND 80),
  CONSTRAINT local_seo_pages_neighborhood_check CHECK (char_length(trim(neighborhood)) BETWEEN 2 AND 80),
  CONSTRAINT local_seo_pages_slug_check CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  CONSTRAINT local_seo_pages_quality_check CHECK (quality_score BETWEEN 0 AND 100),
  CONSTRAINT local_seo_pages_word_count_check CHECK (word_count >= 0),
  CONSTRAINT local_seo_pages_publish_quality_check CHECK (
    status <> 'published'
    OR (
      meta_title IS NOT NULL
      AND meta_description IS NOT NULL
      AND h1 IS NOT NULL
      AND content IS NOT NULL
      AND word_count >= 500
      AND quality_score >= 70
      AND published_at IS NOT NULL
    )
  )
);

CREATE INDEX idx_local_seo_pages_status ON public.local_seo_pages (status);
CREATE INDEX idx_local_seo_pages_city_neighborhood ON public.local_seo_pages (city, neighborhood);
CREATE INDEX idx_local_seo_pages_published_at ON public.local_seo_pages (published_at DESC) WHERE status = 'published';

ALTER TABLE public.local_seo_pages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Published local pages are public"
ON public.local_seo_pages
FOR SELECT
USING (status = 'published');

CREATE OR REPLACE FUNCTION public.normalize_local_slug(value TEXT)
RETURNS TEXT
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public
AS $$
DECLARE
  normalized TEXT;
BEGIN
  normalized := lower(trim(value));
  normalized := translate(normalized, 'áàâãäéèêëíìîïóòôõöúùûüçñÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇÑ', 'aaaaaeeeeiiiiooooouuuucnAAAAAEEEEIIIIOOOOOUUUUCN');
  normalized := regexp_replace(normalized, '[^a-z0-9]+', '-', 'g');
  normalized := regexp_replace(normalized, '(^-|-$)', '', 'g');
  RETURN normalized;
END;
$$;

CREATE OR REPLACE FUNCTION public.request_local_seo_page(_city TEXT, _neighborhood TEXT, _source TEXT DEFAULT 'location_flow')
RETURNS TABLE(slug TEXT, status public.local_seo_page_status, already_exists BOOLEAN)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  clean_city TEXT;
  clean_neighborhood TEXT;
  generated_slug TEXT;
  existing_status public.local_seo_page_status;
  is_relevant_city BOOLEAN;
BEGIN
  clean_city := initcap(regexp_replace(trim(coalesce(_city, '')), '\s+', ' ', 'g'));
  clean_neighborhood := initcap(regexp_replace(trim(coalesce(_neighborhood, '')), '\s+', ' ', 'g'));
  is_relevant_city := public.normalize_local_slug(clean_city) IN ('sao-jose-da-lapa', 'vespasiano');

  IF NOT is_relevant_city OR char_length(clean_neighborhood) < 2 OR char_length(clean_neighborhood) > 80 THEN
    RAISE EXCEPTION 'Região fora da área de atendimento ou bairro inválido';
  END IF;

  generated_slug := 'higienizacao-sofa-' || public.normalize_local_slug(clean_neighborhood) || '-' || public.normalize_local_slug(clean_city);

  SELECT local_seo_pages.status INTO existing_status
  FROM public.local_seo_pages
  WHERE local_seo_pages.slug = generated_slug;

  IF existing_status IS NOT NULL THEN
    UPDATE public.local_seo_pages
    SET request_count = request_count + 1,
        last_requested_at = now(),
        updated_at = now()
    WHERE local_seo_pages.slug = generated_slug;

    RETURN QUERY SELECT generated_slug, existing_status, TRUE;
    RETURN;
  END IF;

  INSERT INTO public.local_seo_pages (city, neighborhood, slug, status, source)
  VALUES (clean_city, clean_neighborhood, generated_slug, 'pending', left(coalesce(_source, 'location_flow'), 60));

  RETURN QUERY SELECT generated_slug, 'pending'::public.local_seo_page_status, FALSE;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_published_local_sitemap()
RETURNS TABLE(slug TEXT, updated_at TIMESTAMP WITH TIME ZONE, published_at TIMESTAMP WITH TIME ZONE)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT p.slug, p.updated_at, p.published_at
  FROM public.local_seo_pages p
  WHERE p.status = 'published'
  ORDER BY p.city, p.neighborhood;
$$;

CREATE OR REPLACE FUNCTION public.update_local_seo_pages_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  IF NEW.status = 'published' AND OLD.status IS DISTINCT FROM 'published' AND NEW.published_at IS NULL THEN
    NEW.published_at = now();
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER update_local_seo_pages_updated_at
BEFORE UPDATE ON public.local_seo_pages
FOR EACH ROW
EXECUTE FUNCTION public.update_local_seo_pages_updated_at();

GRANT EXECUTE ON FUNCTION public.request_local_seo_page(TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_published_local_sitemap() TO anon, authenticated;