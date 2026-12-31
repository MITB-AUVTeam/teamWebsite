import { lazy, Suspense, useEffect, useRef, type ComponentType } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionPage } from "@/components/MotionPage";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollBar } from "@/components/ScrollBar";
import { ClickMark } from "@/components/ClickMark";
import ScrollToTop from "@/components/ScrollToTop";
import { RouteErrorBoundary } from "@/components/route-error-boundary";
import { Home } from "@/pages/Home";
import { usePageMeta } from "@/lib/use-page-meta";
import { routeMeta } from "@/lib/routes";

// Each page is its own small file. Once the first page has settled the rest are fetched in the
// background, so moving between pages doesn't wait on the network.
const loaders: (() => Promise<unknown>)[] = [];
const page = (load: () => Promise<{ default: ComponentType }>) => {
  loaders.push(load);
  return lazy(load);
};

const AboutPage = page(() => import("@/pages/AboutPage"));
const VehiclesPage = page(() => import("@/pages/VehiclesPage"));
const VehiclePage = page(() => import("@/pages/VehiclePage"));
const SubsystemPage = page(() => import("@/pages/SubsystemPage"));
const TeamPage = page(() => import("@/pages/TeamPage"));
const GalleryPage = page(() => import("@/pages/GalleryPage"));
const MediaPage = page(() => import("@/pages/MediaPage"));
const ArticlePage = page(() => import("@/pages/ArticlePage"));
const SponsorsPage = page(() => import("@/pages/SponsorsPage"));
const ContactPage = page(() => import("@/pages/ContactUs"));
const NotFound = page(() => import("@/pages/NotFound"));

export default function App() {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  usePageMeta(routeMeta(pathname));

  useEffect(() => {
    const timer = window.setTimeout(() => loaders.forEach((load) => load().catch(() => {})), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  // After a page change, keyboard and screen-reader focus starts on the new page.
  const last = useRef(pathname);
  useEffect(() => {
    if (last.current === pathname) return;
    last.current = pathname;
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="skip-link">Skip to content</a>
      <SmoothScroll />
      <ScrollBar />
      <ClickMark />
      <ScrollToTop />
      <Navbar />
      {/* min-h keeps the footer and the steps on top of it below the fold while a page's code arrives */}
      <main id="main" ref={main} tabIndex={-1} className="min-h-[calc(100dvh+var(--steps))] flex-1 outline-none">
        <RouteErrorBoundary key={pathname}>
          <Suspense fallback={null}>
            <MotionPage>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/vehicles" element={<VehiclesPage />} />
                <Route path="/vehicles/:slug" element={<VehiclePage />} />
                <Route path="/vehicles/deuterium/:subsystem" element={<SubsystemPage />} />
                <Route path="/team" element={<TeamPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/media" element={<MediaPage />} />
                <Route path="/media/:slug" element={<ArticlePage />} />
                <Route path="/sponsors" element={<SponsorsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </MotionPage>
          </Suspense>
        </RouteErrorBoundary>
      </main>
      <Footer />
      <Analytics debug={false} />
    </div>
  );
}
