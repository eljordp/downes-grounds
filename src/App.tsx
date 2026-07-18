import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import Beans from "./pages/Beans";
import Story from "./pages/Story";
import Wholesale from "./pages/Wholesale";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

function PageWrap({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#1a2418] text-[#f0ebe0] overflow-x-hidden">
      <ScrollToTop />
      <Header />
      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageWrap>
                  <Home />
                </PageWrap>
              }
            />
            <Route
              path="/beans"
              element={
                <PageWrap>
                  <Beans />
                </PageWrap>
              }
            />
            <Route
              path="/story"
              element={
                <PageWrap>
                  <Story />
                </PageWrap>
              }
            />
            <Route
              path="/wholesale"
              element={
                <PageWrap>
                  <Wholesale />
                </PageWrap>
              }
            />
            <Route
              path="/contact"
              element={
                <PageWrap>
                  <Contact />
                </PageWrap>
              }
            />
            <Route
              path="*"
              element={
                <PageWrap>
                  <NotFound />
                </PageWrap>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
