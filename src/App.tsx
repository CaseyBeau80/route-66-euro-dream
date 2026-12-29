import React, { useEffect, Suspense, lazy } from 'react';
import ScrollToTop from "@/components/ScrollToTop";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from '@/lib/queryClient';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { UnitProvider } from "@/contexts/UnitContext";
import { MapFiltersProvider } from "@/contexts/MapFiltersContext";
import SvgDefinitions from "@/components/shared/SvgDefinitions";
import { LayoutOptimizer } from "@/components/Route66Map/utils/LayoutOptimizer";
import { SWRConfig } from 'swr';

// Critical page loaded immediately (homepage)
import Index from "./pages/Index";

// Route-based code splitting - lazy load non-critical pages
const LazyContactPage = lazy(() => import("./pages/ContactPage"));
const LazyAboutPage = lazy(() => import("./pages/AboutPage"));
const LazyBlogPage = lazy(() => import("./pages/BlogPage"));
const LazyBlogPostPage = lazy(() => import("./pages/BlogPostPage"));
const LazySharedTripPage = lazy(() => import("./pages/SharedTripPage"));
const LazyNotFound = lazy(() => import("./pages/NotFound"));
const LazyRobotsTxtPage = lazy(() => import("./pages/RobotsTxtPage"));
const LazySitemapXmlPage = lazy(() => import("./pages/SitemapXmlPage"));
const LazyPrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage"));
const LazyTermsOfServicePage = lazy(() => import("./pages/TermsOfServicePage"));
const LazyAttractionPage = lazy(() => import("./pages/AttractionPage"));
const LazyNativeHeritagePage = lazy(() => import("./pages/NativeHeritagePage"));
const LazyStatePage = lazy(() => import("./pages/StatePage"));
const LazyStoryMapPage = lazy(() => import("./pages/StoryMapPage"));

// New dedicated pages
const LazyExplorePage = lazy(() => import("./pages/ExplorePage"));
const LazyEventsPage = lazy(() => import("./pages/EventsPage"));
const LazyEventDetailPage = lazy(() => import("./pages/EventDetailPage"));
const LazyPlannerPage = lazy(() => import("./pages/PlannerPage"));
const LazyPhotoWallPage = lazy(() => import("./pages/PhotoWallPage"));
const LazyFAQPage = lazy(() => import("./pages/FAQPage"));
const LazyTriviaPage = lazy(() => import("./pages/TriviaPage"));

// Route loading fallback
const RouteLoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-route66-primary"></div>
  </div>
);

function App() {
  // Initialize layout optimizer and preload critical data to reduce network dependency chains
  useEffect(() => {
    LayoutOptimizer.initialize();
    return () => LayoutOptimizer.cleanup();
  }, []);
  
  // SWR configuration for optimized data fetching and caching
  const swrConfig = {
    revalidateOnFocus: false,
    revalidateOnReconnect: true,
    dedupingInterval: 60000, // 1 minute deduping interval
    focusThrottleInterval: 30000, // 30 seconds focus throttle
  };

  return (
    <QueryClientProvider client={queryClient}>
      <SWRConfig value={swrConfig}>
        <HelmetProvider>
          <UnitProvider>
            <MapFiltersProvider>
            <TooltipProvider>
              <SvgDefinitions />
              <Toaster />
              <Sonner />
              <BrowserRouter>
              <ScrollToTop />
              <Routes>
                {/* Critical route - loaded immediately */}
                <Route path="/" element={<Index />} />
                
                {/* New dedicated content pages */}
                <Route path="/explore" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyExplorePage />
                  </Suspense>
                } />
                <Route path="/events" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyEventsPage />
                  </Suspense>
                } />
                <Route path="/events/:eventId" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyEventDetailPage />
                  </Suspense>
                } />
                <Route path="/planner" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyPlannerPage />
                  </Suspense>
                } />
                <Route path="/photo-wall" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyPhotoWallPage />
                  </Suspense>
                } />
                <Route path="/faq" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyFAQPage />
                  </Suspense>
                } />
                <Route path="/trivia" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyTriviaPage />
                  </Suspense>
                } />

                {/* Non-critical routes - lazy loaded for code splitting */}
                <Route path="/contact" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyContactPage />
                  </Suspense>
                } />
                <Route path="/about" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyAboutPage />
                  </Suspense>
                } />
                <Route path="/blog" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyBlogPage />
                  </Suspense>
                } />
                {/* Truncated blog URLs from old X posts -> full post slugs (explicit before /blog/:slug) */}
                <Route path="/blog/route-66-weekly-events-december-25-202" element={<Navigate to="/blog/route-66-weekly-events-december-25-2026" replace />} />
                <Route path="/blog/route-66-weekly-events-december-4" element={<Navigate to="/blog/route-66-weekly-events-december-4-2026" replace />} />
                <Route path="/blog/route-66-weekl" element={<Navigate to="/blog/route-66-weekly-events-november-27-2026" replace />} />
                <Route path="/blog/route-66-weekly-events-november-6-" element={<Navigate to="/blog/route-66-weekly-events-november-6-2026" replace />} />
                <Route path="/blog/:slug" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyBlogPostPage />
                  </Suspense>
                } />
                <Route path="/trip/:shareCode" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazySharedTripPage />
                  </Suspense>
                } />
                <Route path="/robots.txt" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyRobotsTxtPage />
                  </Suspense>
                } />
                <Route path="/sitemap.xml" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazySitemapXmlPage />
                  </Suspense>
                } />
                <Route path="/privacy" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyPrivacyPolicyPage />
                  </Suspense>
                } />
                <Route path="/terms" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyTermsOfServicePage />
                  </Suspense>
                } />
                {/* Legacy attraction URLs → canonical slugs (explicit before /attractions/:slug) */}
                <Route path="/attractions/httpsxbwaphzntaxmdfzfsmvtsupabasecostoragev1objectpublichiddengemsribbon20roadjpg" element={<Navigate to="/attractions/route-66-ribbon-road" replace />} />
                <Route path="/attractions/blue-dome-tucumcari" element={<Navigate to="/attractions/blue-dome-tulsa" replace />} />
                <Route path="/attractions/:slug" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyAttractionPage />
                  </Suspense>
                } />
                <Route path="/native-heritage/:slug" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyNativeHeritagePage />
                  </Suspense>
                } />
                {/* Hidden-gems → attractions redirects (explicit before catch-all) */}
                <Route path="/hidden-gems/arcadia-round-barn" element={<Navigate to="/attractions/arcadia-round-barn" replace />} />
                <Route path="/hidden-gems/cars-on-the-route" element={<Navigate to="/attractions/cars-on-the-route" replace />} />
                <Route path="/hidden-gems/chain-of-rocks-bridge" element={<Navigate to="/attractions/chain-of-rocks-bridge" replace />} />
                <Route path="/hidden-gems/elmers-bottle-tree-ranch" element={<Navigate to="/attractions/elmers-bottle-tree-ranch" replace />} />
                <Route path="/hidden-gems/galena-mining-historical-museum" element={<Navigate to="/attractions/galena-mining-historical-museum" replace />} />
                <Route path="/hidden-gems/route-66-state-park" element={<Navigate to="/attractions/route-66-state-park" replace />} />
                <Route path="/hidden-gems/standin-on-the-corner-park" element={<Navigate to="/attractions/standin-on-the-corner-park" replace />} />
                <Route path="/hidden-gems/route-66-association-hall-of-fame-museum" element={<Navigate to="/attractions/route-66-hall-of-fame-museum-pontiac" replace />} />
                <Route path="/hidden-gems/route-66-mother-road-museum" element={<Navigate to="/attractions/route-66-mother-road-museum-barstow" replace />} />
                <Route path="/hidden-gems/wigwam-motel-san-bernardino" element={<Navigate to="/attractions/wigwam-motel-rialto" replace />} />
                <Route path="/hidden-gems/big-texan-steak-ranch" element={<Navigate to="/attractions/the-big-texan-steak-ranch" replace />} />
                <Route path="/hidden-gems/leaning-water-tower" element={<Navigate to="/attractions/britten-leaning-water-tower" replace />} />
                <Route path="/hidden-gems/roys-motel-and-caf" element={<Navigate to="/attractions/roys-motel-cafe-amboy" replace />} />
                <Route path="/hidden-gems/route-66-museum" element={<Navigate to="/attractions/oklahoma-route-66-museum" replace />} />
                <Route path="/hidden-gems/odell-station" element={<Navigate to="/attractions/odell-standard-oil-gas-station" replace />} />
                <Route path="/hidden-gems/lucilles-historic-highway-gas-station" element={<Navigate to="/attractions/lucilles-service-station" replace />} />
                <Route path="/hidden-gems/garys-gay-parita" element={<Navigate to="/attractions/gay-parita-sinclair-gas-station" replace />} />
                <Route path="/hidden-gems/pops-soda-ranch" element={<Navigate to="/attractions/pops-arcadia" replace />} />
                <Route path="/hidden-gems/amarillo-route-66-historic-district" element={<Navigate to="/attractions/amarillo-sixth-street-route-66" replace />} />
                {/* Catch-all for remaining hidden-gem slugs */}
                <Route path="/hidden-gems/:slug" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyAttractionPage />
                  </Suspense>
                } />
                <Route path="/storymap" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyStoryMapPage />
                  </Suspense>
                } />
                {/* Index paths without their own listing page */}
                <Route path="/attractions" element={<Navigate to="/explore" replace />} />
                <Route path="/hidden-gems" element={<Navigate to="/explore" replace />} />
                <Route path="/native-heritage" element={<Navigate to="/explore" replace />} />
                <Route path="/native-american-sites" element={<Navigate to="/explore" replace />} />
                <Route path="/map" element={<Navigate to="/#interactive-map" replace />} />
                <Route path="/404" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyNotFound />
                  </Suspense>
                } />
                {/* STATE PAGES: catch-all for state slugs. */}
                {/* WARNING: Any new top-level route (e.g., /pricing, /shop) MUST be declared */}
                {/* ABOVE this line or it will be swallowed and 404'd by StatePage's slug validation. */}
                <Route path="/:stateSlug" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyStatePage />
                  </Suspense>
                } />
                <Route path="*" element={
                  <Suspense fallback={<RouteLoadingFallback />}>
                    <LazyNotFound />
                  </Suspense>
                } />
                </Routes>
              </BrowserRouter>
            </TooltipProvider>
            </MapFiltersProvider>
          </UnitProvider>
        </HelmetProvider>
      </SWRConfig>
    </QueryClientProvider>
  );
}

export default App;
