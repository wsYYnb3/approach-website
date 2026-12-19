import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import ShowcasePage from "./pages/ShowcasePage.tsx";
import InvestorsPage from "./pages/InvestorsPage.tsx";
import AdminLeads from "./pages/AdminLeads.tsx";
import Unsubscribe from "./pages/Unsubscribe.tsx";
import { ChildSafetyPage, DeleteAccountPage, PrivacyPage, SupportPage, TermsPage } from "./pages/InfoPages.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/showcase" element={<ShowcasePage />} />
          <Route path="/investors" element={<InvestorsPage />} />
          <Route path="/admin" element={<AdminLeads />} />
          <Route path="/unsubscribe" element={<Unsubscribe />} />
          <Route path="/legal/terms" element={<TermsPage />} />
          <Route path="/legal/privacy" element={<PrivacyPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/child-safety" element={<ChildSafetyPage />} />
          <Route path="/delete-account" element={<DeleteAccountPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
