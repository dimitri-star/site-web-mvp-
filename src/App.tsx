import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Services from "./pages/Services";
import Realisations from "./pages/Realisations";
import Avis from "./pages/Avis";
import APropos from "./pages/APropos";
import Contact from "./pages/Contact";
import Devis from "./pages/Devis";
import NotFound from "./pages/NotFound";
import ElectriciteGenerale from "./pages/services/ElectriciteGenerale";
import CourantsFaibles from "./pages/services/CourantsFaibles";
import ChauffageClimatisation from "./pages/services/ChauffageClimatisation";
import Eclairage from "./pages/services/Eclairage";
import BorneRechargeVE from "./pages/services/BorneRechargeVE";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/electricite-generale" element={<ElectriciteGenerale />} />
          <Route path="/services/courants-faibles" element={<CourantsFaibles />} />
          <Route path="/services/chauffage-climatisation" element={<ChauffageClimatisation />} />
          <Route path="/services/eclairage" element={<Eclairage />} />
          <Route path="/services/borne-recharge-ve" element={<BorneRechargeVE />} />
          <Route path="/realisations" element={<Realisations />} />
          <Route path="/avis" element={<Avis />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/devis" element={<Devis />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
