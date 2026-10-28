"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

// Inspo flagged the nav bar as still to ideate. This is a starting point:
// the two core objects (lists + wishes), a center add button for the
// 15-second capture goal, then history and account.
const tabs = [
  { href: "/home", label: "Lists", icon: "▢" },
  { href: "/wishes", label: "Wishes", icon: "♡" },
  { href: "/wishes/new", label: "Add", icon: "+", primary: true },
  { href: "/history", label: "History", icon: "◷" },
  { href: "/account", label: "Me", icon: "○" },
];

// The pathname is only known at request time, so the static shell renders
// the nav with no active tab and the highlight streams in.
export function BottomNav() {
  return (
    <Suspense fallback={<Nav pathname={null} />}>
      <NavWithPathname />
    </Suspense>
  );
}

function NavWithPathname() {
  return <Nav pathname={usePathname()} />;
}

function Nav({ pathname }: { pathname: string | null }) {
  const isActive = (href: string) => {
    if (pathname === null) return false;
    if (href === "/wishes") {
      return pathname === "/wishes" || (pathname.startsWith("/wishes/") && pathname !== "/wishes/new");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
    >
      <ul className="mx-auto flex max-w-xl items-stretch justify-around">
        {tabs.map((tab) => {
          const active = isActive(tab.href);
          return (
            <li key={tab.href} className="flex-1">
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className="flex min-h-16 flex-col items-center justify-center gap-0.5 text-[11px]"
              >
                {tab.primary ? (
                  <span
                    aria-hidden
                    className="flex size-11 items-center justify-center rounded-full bg-ink text-2xl leading-none text-paper"
                  >
                    {tab.icon}
                  </span>
                ) : (
                  <>
                    <span aria-hidden className={`text-lg leading-none ${active ? "" : "text-muted"}`}>
                      {tab.icon}
                    </span>
                    <span className={active ? "font-semibold" : "text-muted"}>{tab.label}</span>
                    <span
                      aria-hidden
                      className={`mt-0.5 h-0.5 w-4 rounded-full ${active ? "bg-ink" : "bg-transparent"}`}
                    />
                  </>
                )}
                {tab.primary && <span className="sr-only">{tab.label} a wish</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
