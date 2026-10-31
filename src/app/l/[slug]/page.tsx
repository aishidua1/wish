import type { Metadata } from "next";
import { ShareView } from "./share-view";

// Friend view of a shared list. No login. Unlisted: never indexed.
// Prototype: lists live in the browser, so the list is looked up client-side.
export const metadata: Metadata = {
  title: "A wish list",
  robots: { index: false, follow: false },
  // Texted link previews (iMessage / WhatsApp). Add per-list titles and an og:image once lists come from a backend.
  openGraph: { title: "A wish list", description: "See the wish list and pick a gift." },
};

export default async function SharePage({ params }: PageProps<"/l/[slug]">) {
  const { slug } = await params;
  return <ShareView slug={slug} />;
}
