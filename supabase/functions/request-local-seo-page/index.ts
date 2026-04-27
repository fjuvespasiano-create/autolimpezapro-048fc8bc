import { createClient } from "https://esm.sh/@supabase/supabase-js@2.104.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const clean = (value: unknown) => String(value || "").trim().slice(0, 100);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } });

  try {
    const body = await req.json().catch(() => ({}));
    const city = clean(body.city);
    const neighborhood = clean(body.neighborhood);
    const source = clean(body.source || "booking_flow");

    if (!city || !neighborhood) {
      return new Response(JSON.stringify({ error: "Cidade e bairro são obrigatórios" }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const supabase = createClient(Deno.env.get("SUPABASE_URL") || "", Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "");
    const { data, error } = await supabase.rpc("request_local_seo_page", {
      _city: city,
      _neighborhood: neighborhood,
      _source: source,
    });

    if (error) throw error;

    return new Response(JSON.stringify(data?.[0] || null), { headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" } });
  } catch (error) {
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Erro ao solicitar página local" }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
