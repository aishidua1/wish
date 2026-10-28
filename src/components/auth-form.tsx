"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sketch } from "./sketch";
import { Button, Field, Input, Todo } from "./ui";

// Shared by /signup and /login. PRD F1: email magic link or Google, so there
// is no password field (the paper wireframe had one).
export function AuthForm({ mode }: { mode: "signup" | "login" }) {
  const signup = mode === "signup";
  const router = useRouter();
  // Placeholder until Supabase auth is wired: skip straight into the app.
  // New accounts see onboarding first; returning users land on home.
  const enter = () => router.push(signup ? "/onboarding" : "/home");

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-10 pt-6">
      <Sketch name="app-icon" label="Wishlist" className="mx-auto size-16" />
      <h1 className="mt-6 text-center font-display text-4xl">{signup ? "Get started" : "Log in"}</h1>

      <form
        className="mt-8 flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          enter();
        }}
      >
        <Field label="Email">
          <Input type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
        </Field>
        <Button type="submit">{signup ? "Create account" : "Send me a link"}</Button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
      </div>
      <Button variant="secondary" type="button" onClick={enter}>
        Continue with Google
      </Button>

      <p className="mt-8 text-center text-sm text-muted">
        {signup ? "Already have an account? " : "New here? "}
        <Link href={signup ? "/login" : "/signup"} className="font-medium text-ink underline underline-offset-4">
          {signup ? "Log in" : "Get started"}
        </Link>
      </p>

      <div className="mt-auto pt-10">
        <Todo>Supabase magic link + Google OAuth. New accounts → /onboarding, returning → /home.</Todo>
      </div>
    </main>
  );
}
