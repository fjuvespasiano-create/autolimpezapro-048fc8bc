CREATE OR REPLACE FUNCTION public.request_local_seo_page(_city text, _neighborhood text, _source text DEFAULT 'location_flow'::text)
RETURNS TABLE(slug text, status local_seo_page_status, already_exists boolean)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  clean_city TEXT;
  clean_neighborhood TEXT;
  generated_slug TEXT;
  existing_status public.local_seo_page_status;
  is_relevant_city BOOLEAN;
  is_post_construction BOOLEAN;
  page_title TEXT;
  page_meta_title TEXT;
  page_meta_description TEXT;
  page_content TEXT;
BEGIN
  clean_city := initcap(regexp_replace(trim(coalesce(_city, '')), '\s+', ' ', 'g'));
  clean_neighborhood := initcap(regexp_replace(trim(coalesce(_neighborhood, '')), '\s+', ' ', 'g'));
  is_relevant_city := public.normalize_local_slug(clean_city) IN ('sao-jose-da-lapa', 'vespasiano');
  is_post_construction := lower(coalesce(_source, '')) LIKE '%pos-obra%' OR lower(coalesce(_source, '')) LIKE '%pós-obra%';

  IF NOT is_relevant_city OR char_length(clean_neighborhood) < 2 OR char_length(clean_neighborhood) > 80 THEN
    RAISE EXCEPTION 'Região fora da área de atendimento ou bairro inválido';
  END IF;

  IF is_post_construction THEN
    generated_slug := 'limpeza-pos-obra-' || public.normalize_local_slug(clean_neighborhood) || '-' || public.normalize_local_slug(clean_city);
    page_title := 'Limpeza Pós-Obra em ' || clean_neighborhood || ', ' || clean_city;
    page_meta_title := 'Limpeza Pós-Obra ' || clean_neighborhood || ' | ' || clean_city;
    page_meta_description := 'Limpeza pós-obra em ' || clean_neighborhood || ', ' || clean_city || ', com remoção de poeira fina, cimento, gesso, tinta e resíduos. Orçamento rápido pelo WhatsApp.';
    page_content := 'A Auto Limpeza Pro realiza limpeza pós-obra em ' || clean_neighborhood || ', ' || clean_city || ', para casas, apartamentos e imóveis comerciais. O serviço remove poeira fina, resíduos de cimento, gesso, tinta, sujeira de pisos, vidros, janelas, portas, rodapés, cozinha, banheiro e detalhes de acabamento. O atendimento é local, com orçamento pelo WhatsApp e foco em entregar o ambiente pronto para uso com mais saúde, segurança, economia de tempo e resultado profissional.';
  ELSE
    generated_slug := 'higienizacao-sofa-' || public.normalize_local_slug(clean_neighborhood) || '-' || public.normalize_local_slug(clean_city);
    page_title := NULL;
    page_meta_title := NULL;
    page_meta_description := NULL;
    page_content := NULL;
  END IF;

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

  IF is_post_construction THEN
    INSERT INTO public.local_seo_pages (city, neighborhood, slug, status, source, meta_title, meta_description, h1, content, word_count, quality_score, published_at)
    VALUES (clean_city, clean_neighborhood, generated_slug, 'published', left(coalesce(_source, 'pos_obra_flow'), 60), page_meta_title, page_meta_description, page_title, page_content, 120, 85, now());

    RETURN QUERY SELECT generated_slug, 'published'::public.local_seo_page_status, FALSE;
  ELSE
    INSERT INTO public.local_seo_pages (city, neighborhood, slug, status, source)
    VALUES (clean_city, clean_neighborhood, generated_slug, 'pending', left(coalesce(_source, 'location_flow'), 60));

    RETURN QUERY SELECT generated_slug, 'pending'::public.local_seo_page_status, FALSE;
  END IF;
END;
$function$;