REVOKE EXECUTE ON FUNCTION public.request_local_seo_page(text, text, text) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.request_local_seo_page(text, text, text) FROM anon;
REVOKE EXECUTE ON FUNCTION public.request_local_seo_page(text, text, text) FROM authenticated;

REVOKE EXECUTE ON FUNCTION public.get_published_local_sitemap() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.get_published_local_sitemap() FROM anon;
REVOKE EXECUTE ON FUNCTION public.get_published_local_sitemap() FROM authenticated;

REVOKE EXECUTE ON FUNCTION public.normalize_local_slug(text) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.normalize_local_slug(text) FROM anon;
REVOKE EXECUTE ON FUNCTION public.normalize_local_slug(text) FROM authenticated;

REVOKE EXECUTE ON FUNCTION public.update_local_seo_pages_updated_at() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.update_local_seo_pages_updated_at() FROM anon;
REVOKE EXECUTE ON FUNCTION public.update_local_seo_pages_updated_at() FROM authenticated;