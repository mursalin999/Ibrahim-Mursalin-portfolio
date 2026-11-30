import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import { useImageProtection } from "./hooks/use-image-protection";

const Portfolio = lazy(() => import("./pages/Portfolio"));
const Development = lazy(() => import("./pages/Development"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const ResearchPage = lazy(() => import("./pages/ResearchPage"));
const Journey = lazy(() => import("./pages/Journey"));
const Achievements = lazy(() => import("./pages/Achievements"));
const AchievementDetail = lazy(() => import("./pages/AchievementDetail"));
const AchievementGallery = lazy(() => import("./pages/AchievementGallery"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

function RouteFallback() {
  return <div className="min-h-screen bg-background" aria-hidden="true" />;
}

const App = () => {
  useImageProtection();
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/graphic-design" element={<Navigate to="/portfolio" replace />} />
              <Route path="/development" element={<Development />} />
              <Route path="/development/:id" element={<ProjectDetail />} />
              <Route path="/research" element={<ResearchPage />} />
              <Route path="/journey" element={<Journey />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/achievements-gallery" element={<AchievementGallery />} />
              <Route
                path="/achievements/gallery"
                element={<Navigate to="/achievements-gallery" replace />}
              />
              <Route path="/achievements/:id" element={<AchievementDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
