import { useLayoutEffect } from "react";
import { Route, Routes, useLocation, useNavigationType, useParams } from "react-router";
import { Doodles } from "@/components/drawings";
import { SaveWarning } from "@/components/save-warning";
import { Home } from "@/pages/home";
import { Editor } from "@/pages/lists/editor";
import { NotFound } from "@/pages/not-found";
import { ShareView } from "@/pages/share/share-view";

// Routes: your lists, one list (owner), and the friend view behind a share link.
export function App() {
  return (
    <>
      <Doodles />
      <ScrollToTop />
      <SaveWarning />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lists/:id" element={<ListRoute />} />
        <Route path="/l/:slug" element={<ShareRoute />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

/** Start new pages at the top. Back and forward keep the browser's own scroll position. */
function ScrollToTop() {
  const { pathname } = useLocation();
  const type = useNavigationType();
  useLayoutEffect(() => {
    if (type !== "POP") window.scrollTo(0, 0);
  }, [pathname, type]);
  return null;
}

function ListRoute() {
  const { id = "" } = useParams();
  // key: remount when switching lists so per-list UI state resets.
  return <Editor key={id} id={id} />;
}

function ShareRoute() {
  const { slug = "" } = useParams();
  return <ShareView key={slug} slug={slug} />;
}
