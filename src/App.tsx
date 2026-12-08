import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import "./App.css";
import { pageMetadata } from "./seo";
const MainContainer = lazy(() => import("./components/MainContainer"));
const MyWorks = lazy(() => import("./pages/MyWorks"));

import { LoadingProvider } from "./context/LoadingProvider";

function RouteMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/$/, "") || "/";
    if (path !== "/" && path !== "/myworks") return;
    const page = pageMetadata(path);
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", page.url);
    for (const key of ["title", "description", "url"] as const) {
      document.querySelector(`meta[property="og:${key}"]`)?.setAttribute("content", page[key]);
    }
    const schema = document.getElementById("page-schema");
    if (schema) schema.textContent = JSON.stringify(page.structuredData);
  }, [pathname]);
  return null;
}

const App = () => {
  return (
    <BrowserRouter>
      <RouteMetadata />
      <Routes>
        <Route
          path="/"
          element={
            <LoadingProvider>
              <Suspense>
                <MainContainer>
                </MainContainer>
              </Suspense>
            </LoadingProvider>
          }
        />
        <Route
          path="/myworks"
          element={
            <Suspense fallback={<div style={{ color: "#1a1a1a", padding: "48px", textAlign: "center" }}>Loading...</div>}>
              <MyWorks />
            </Suspense>
          }
        />

      </Routes>
      <Analytics />
    </BrowserRouter>
  );
};

export default App;
