import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LocalSeoPage from "./pages/LocalSeoPage";
import SiteMapPage from "./pages/SiteMapPage";
import PostConstructionCleaningPage from "./pages/PostConstructionCleaningPage";
import GlobalBookingWizard from "./components/GlobalBookingWizard";
import SiteAuditPanel from "./components/SiteAuditPanel";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/mapa-do-site" element={<SiteMapPage />} />
          <Route path="/limpeza-pos-obra" element={<PostConstructionCleaningPage />} />
          <Route path="/limpeza-pos-obra-sao-jose-da-lapa" element={<PostConstructionCleaningPage />} />
          <Route path="/limpeza-pos-obra-vespasiano" element={<PostConstructionCleaningPage />} />
          <Route path="/limpeza-pos-obra-:slug" element={<PostConstructionCleaningPage />} />
          <Route path="/:slug" element={<LocalSeoPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <GlobalBookingWizard />
        <SiteAuditPanel />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
