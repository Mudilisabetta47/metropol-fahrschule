import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CookieBanner from "@/components/CookieBanner";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import LocationWelcomeModal from "@/components/LocationWelcomeModal";
import ScrollProgress from "@/components/premium/ScrollProgress";
import CursorFollower from "@/components/premium/CursorFollower";
import PageLoaderIntro from "@/components/premium/PageLoader";
import FloatingActions from "@/components/premium/FloatingActions";
import ChristmasEffects from "@/components/seasonal/ChristmasEffects";
import SEO from "@/components/SEO";
import { initialiseAnalytics } from "@/lib/analytics";


/* Lazy-load routes so each page downloads only the code it needs */
const Index = lazy(() => import("./pages/Index"));
const About = lazy(() => import("./pages/About"));
const LicenseClasses = lazy(() => import("./pages/LicenseClasses"));
const LicenseClassDetail = lazy(() => import("./pages/LicenseClassDetail"));
const Prices = lazy(() => import("./pages/Prices"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Contact = lazy(() => import("./pages/Contact"));
const Locations = lazy(() => import("./pages/Locations"));
const Bremen = lazy(() => import("./pages/locations/Bremen"));
const Garbsen = lazy(() => import("./pages/locations/Garbsen"));
const Hannover = lazy(() => import("./pages/locations/Hannover"));
const Auth = lazy(() => import("./pages/Auth"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const NotFound = lazy(() => import("./pages/NotFound"));
const ImageManager = lazy(() => import("./pages/ImageManager"));
const Security = lazy(() => import("./pages/Security"));
const ErsteHilfe = lazy(() => import("./pages/ErsteHilfe"));
const Aufbauseminar = lazy(() => import("./pages/Aufbauseminar"));
const Datenschutz = lazy(() => import("./pages/Datenschutz"));
const Impressum = lazy(() => import("./pages/Impressum"));
const FahrschuleHannover = lazy(() => import("./pages/FahrschuleHannover"));
const FahrschuleBremen = lazy(() => import("./pages/FahrschuleBremen"));
const FahrschuleGarbsen = lazy(() => import("./pages/FahrschuleGarbsen"));
const Messe = lazy(() => import("./pages/Messe"));
const FahrschuleDistrict = lazy(() => import("./pages/FahrschuleDistrict"));
const LicenseCosts = lazy(() => import("./pages/LicenseCosts"));
const Guide = lazy(() => import("./pages/Guide"));
const GuideArticle = lazy(() => import("./pages/GuideArticle"));
const Theory = lazy(() => import("./pages/Theory"));
const Registration = lazy(() => import("./pages/Registration"));
import { districts } from "./data/districtData";

const queryClient = new QueryClient();

const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center" role="status" aria-label="Seite wird geladen">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
  </div>
);

const isMesseHost = typeof window !== "undefined" && (window.location.hostname.startsWith("messe.") || window.location.pathname.startsWith("/messe"));

const Analytics = () => {
  useEffect(() => initialiseAnalytics(), []);
  return null;
};

const PrivateRouteSEO = () => {
  const { pathname } = useLocation();
  const isPrivate = pathname === "/login" || pathname.startsWith("/dashboard") || pathname.startsWith("/messe");
  return isPrivate ? <SEO title="Interner Bereich | Fahrschule Metropol" description="Interner Bereich der Fahrschule Metropol." noIndex includeHreflang={false} /> : null;
};

const MesseApp = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Suspense fallback={<PageLoader />}>
        <Messe />
      </Suspense>
    </TooltipProvider>
  </QueryClientProvider>
);

const MainApp = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Analytics />
        <PrivateRouteSEO />
        <PageLoaderIntro />
        <ScrollProgress />
        <CursorFollower />
        <Navbar />
        <ChristmasEffects />

        <main className="bg-driving-pattern">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/ueber-uns" element={<About />} />
              <Route path="/fuehrerscheinklassen" element={<LicenseClasses />} />
              <Route path="/fuehrerschein/:slug" element={<LicenseClassDetail />} />
              <Route path="/preise" element={<Prices />} />
              <Route path="/preise/:locationSlug" element={<Prices />} />
              <Route path="/fuehrerschein-kosten" element={<LicenseCosts />} />
              <Route path="/fahrschule-wechseln" element={<GuideArticle slugOverride="fahrschule-wechseln" canonicalPath="/fahrschule-wechseln" showContact />} />
              <Route path="/fuehrerschein-umschreiben" element={<GuideArticle slugOverride="auslaendischen-fuehrerschein-umschreiben" canonicalPath="/fuehrerschein-umschreiben" showContact />} />
              <Route path="/ratgeber" element={<Guide />} />
              <Route path="/ratgeber/:slug" element={<GuideArticle />} />
              <Route path="/theorieunterricht" element={<Theory />} />
              <Route path="/anmeldung" element={<Registration />} />
              <Route path="/fuehrerschein/b197" element={<Navigate to="/fuehrerschein/klasse-b197" replace />} />
              <Route path="/fuehrerschein/bf17" element={<Navigate to="/fuehrerschein/klasse-b" replace />} />
              <Route path="/fahrschule/hannover" element={<Navigate to="/fahrschule-hannover" replace />} />
              <Route path="/fahrschule/garbsen" element={<Navigate to="/fahrschule-garbsen" replace />} />
              <Route path="/fahrschule/bremen" element={<Navigate to="/fahrschule-bremen" replace />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/kontakt" element={<Contact />} />
              <Route path="/standorte" element={<Locations />} />
              <Route path="/standorte/bremen" element={<Bremen />} />
              <Route path="/standorte/garbsen" element={<Garbsen />} />
              <Route path="/standorte/hannover" element={<Hannover />} />
              <Route path="/erste-hilfe" element={<ErsteHilfe />} />
              <Route path="/aufbauseminar" element={<Aufbauseminar />} />
              <Route path="/datenschutz" element={<Datenschutz />} />
              <Route path="/impressum" element={<Impressum />} />
              <Route path="/fahrschule-hannover" element={<FahrschuleHannover />} />
              <Route path="/fahrschule-bremen" element={<FahrschuleBremen />} />
              <Route path="/fahrschule-garbsen" element={<FahrschuleGarbsen />} />
              {districts.map((d) => (
                <Route key={d.slug} path={`/fahrschule-${d.slug}`} element={<FahrschuleDistrict />} />
              ))}
              <Route path="/login" element={<Auth />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/dashboard/bilder" element={<ImageManager />} />
              <Route path="/dashboard/sicherheit" element={<Security />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <CookieBanner />
        <LanguageSwitcher />
        <LocationWelcomeModal autoOpen />
        <FloatingActions />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => (isMesseHost ? <MesseApp /> : <MainApp />);

export default App;
