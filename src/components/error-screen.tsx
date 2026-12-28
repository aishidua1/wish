import { Component, type ReactNode } from "react";
import { Button } from "./ui";

/** Replaces the blank page React leaves behind when something crashes. */
export class ErrorScreen extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-4 py-16 text-center">
        <h1 className="font-display text-4xl">Something went wrong</h1>
        <p className="mt-2 text-muted">Your saved lists haven&apos;t been deleted. Try loading the page again.</p>
        <Button className="mt-8" onClick={() => window.location.assign("/")}>
          Reload
        </Button>
      </main>
    );
  }
}
