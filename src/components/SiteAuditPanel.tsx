import { useEffect, useState } from "react";
import { Activity, CheckCircle2, RefreshCw, TriangleAlert } from "lucide-react";
import { runSiteAudit, type AuditReport } from "@/lib/siteAudit";

const SiteAuditPanel = () => {
  const [report, setReport] = useState<AuditReport | null>(null);
  const [visible, setVisible] = useState(() => new URLSearchParams(window.location.search).get("audit") === "1");

  const run = async () => setReport(await runSiteAudit());

  useEffect(() => {
    const timer = window.setTimeout(run, 800);
    return () => window.clearTimeout(timer);
  }, [window.location.pathname]);

  useEffect(() => {
    const toggle = (event: KeyboardEvent) => {
      if (event.altKey && event.key.toLowerCase() === "a") setVisible((current) => !current);
    };
    window.addEventListener("keydown", toggle);
    return () => window.removeEventListener("keydown", toggle);
  }, []);

  if (!visible) return null;

  const pending = report?.items.filter((item) => item.status === "pendente") || [];

  return (
    <aside className="fixed bottom-20 left-3 right-3 z-[60] max-h-[70svh] overflow-y-auto rounded-xl border border-border bg-card p-4 text-foreground shadow-lg sm:left-auto sm:w-[28rem]">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-black uppercase text-primary"><Activity className="h-4 w-4" /> Auditoria automática</p>
          <h2 className="text-lg font-black">Score {report?.score ?? "..."}/100</h2>
        </div>
        <button type="button" onClick={run} className="flex min-h-10 items-center justify-center rounded-xl bg-secondary px-3 text-sm font-bold text-secondary-foreground">
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>
      <p className="mb-4 rounded-xl bg-primary/10 px-3 py-2 text-xs font-bold text-primary">
        {pending.length ? `${pending.length} ponto(s) pendente(s) encontrados.` : "Fluxos principais sem problemas críticos detectados."}
      </p>
      <div className="space-y-2">
        {report?.items.map((item) => (
          <article key={`${item.area}-${item.title}`} className="rounded-xl border border-border bg-background p-3">
            <div className="flex items-start gap-2">
              {item.status === "ok" ? <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" /> : <TriangleAlert className="mt-0.5 h-4 w-4 text-destructive" />}
              <div>
                <p className="text-xs font-black text-muted-foreground">{item.area} • {item.status}</p>
                <h3 className="text-sm font-black">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.details}</p>
                {item.status === "pendente" && item.suggestion && <p className="mt-2 text-xs font-bold text-primary">Sugestão: {item.suggestion}</p>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </aside>
  );
};

export default SiteAuditPanel;