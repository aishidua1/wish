import { redirect } from "next/navigation";

// Paused during the build: the welcome/login flow is skipped so the app opens
// straight to the owner's lists. To restore it, delete this file and move
// welcome/page.tsx back here (and update the links that point to /welcome).
export default function Root() {
  redirect("/home");
}
