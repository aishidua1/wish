import type { Metadata, Viewport } from "next";
import { Geist_Mono, Gloock, Host_Grotesk } from "next/font/google";
import { Doodles } from "@/components/drawings";
import "./globals.css";

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Display face for headings; gives the soft, minimal UI a personal, editorial feel.
const display = Gloock({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "wish.", template: "%s · wish." },
  description: "Create and share your perfect wishlist.",
  appleWebApp: { capable: true, title: "wish.", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#faf7f2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${hostGrotesk.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Doodles />
        {children}
      </body>
    </html>
  );
}
