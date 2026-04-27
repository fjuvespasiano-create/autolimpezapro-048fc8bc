GRANT EXECUTE ON FUNCTION public.request_local_seo_page(text, text, text) TO service_role;
GRANT EXECUTE ON FUNCTION public.get_published_local_sitemap() TO service_role;
GRANT EXECUTE ON FUNCTION public.normalize_local_slug(text) TO service_role;
GRANT EXECUTE ON FUNCTION public.update_local_seo_pages_updated_at() TO service_role;