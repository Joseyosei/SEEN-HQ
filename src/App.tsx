import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import SubmitPage from "./pages/SubmitPage";
import SuccessPage from "./pages/SuccessPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import FAQsPage from "./pages/FAQsPage";
import CategoriesPage from "./pages/CategoriesPage";
import PricingPage from "./pages/PricingPage";
import MediaHubPage from "./pages/MediaHubPage";
import ResultsPage from "./pages/ResultsPage";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/faqs" element={<FAQsPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/submit" element={<SubmitPage />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/media-hub" element={<MediaHubPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
