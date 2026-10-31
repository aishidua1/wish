import { Route, Routes, useParams } from "react-router";
import { Doodles } from "@/components/drawings";
import { Home } from "@/pages/home";
import { Editor } from "@/pages/lists/editor";
import { NotFound } from "@/pages/not-found";
import { ShareView } from "@/pages/share/share-view";

// Routes: your lists, one list (owner), and the friend view behind a share link.
export function App() {
  return (
    <>
      <Doodles />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lists/:id" element={<ListRoute />} />
        <Route path="/l/:slug" element={<ShareRoute />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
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
