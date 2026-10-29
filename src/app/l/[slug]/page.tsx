import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SAMPLE_WISHLIST } from "@/lib/sample-data";
import { ShareView } from "./share-view";

// Friend view of a shared list. No login. Unlisted: never indexed.
// Prototype: there's one list per browser, so only its slug resolves.
export async function generateMetadata({ params }: PageProps<"/l/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = slug === SAMPLE_WISHLIST.slug;
  return {
    title: found ? SAMPLE_WISHLIST.title : "wish.",
    robots: { index: false, follow: false },
    // Texted link previews (iMessage / WhatsApp). Add an og:image route later.
    openGraph: { title: found ? SAMPLE_WISHLIST.title : "wish.", description: "See the wish list and pick a gift." },
  };
}

export default async function SharePage({ params }: PageProps<"/l/[slug]">) {
  const { slug } = await params;
  if (slug !== SAMPLE_WISHLIST.slug) notFound();
  return <ShareView />;
}
