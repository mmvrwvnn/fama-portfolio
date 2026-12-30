import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import SmoothScroll from "./components/SmoothScroll";
import Hero from "./sections/Hero";
import Work from "./sections/Work";
import Studio from "./sections/Studio";
import Services from "./sections/Services";
import BehindScenes from "./sections/BehindScenes";
import Contact from "./sections/Contact";
import ProjectDetails from "./pages/ProjectDetails";
import WorkIndex from "./pages/WorkIndex";
import CategoryPage from "./pages/CategoryPage";
import { EASE } from "./lib/motion";
import { scrollToTop } from "./lib/scroll";
import useDocumentTitle from "./lib/useDocumentTitle";

function Home({ started }) {
  useDocumentTitle(null);
  return (
    <>
      <Hero started={started} />
      <Work />
      <Studio />
      <Services />
      <BehindScenes />
      <Contact />
    </>
  );
}

function Site() {
  const [booted, setBooted] = useState(false);
  const location = useLocation();

  useEffect(() => {
    scrollToTop(true);
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink">
      <Preloader onDone={() => setBooted(true)} />
      <ScrollProgress />
      <CustomCursor />
      <div className="grain" aria-hidden="true" />
      <Navbar />

      <main>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home started={booted} />} />
              <Route path="/work" element={<WorkIndex />} />
              <Route path="/work/category/:slug" element={<CategoryPage />} />
              <Route path="/work/:slug" element={<ProjectDetails />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

// Vite's base path doubles as the router basename, so the site works both at
// "/" and under a GitHub Pages project path such as "/fama-portfolio/".
const basename = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "") || undefined;

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <SmoothScroll>
        <Site />
      </SmoothScroll>
    </BrowserRouter>
  );
}
