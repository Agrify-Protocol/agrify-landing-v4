"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { Logo } from "@/components/marketing/Logo";

type NavigationHistory = {
  currentEntry: NavigationHistoryEntry | null;
  entries: () => NavigationHistoryEntry[];
};

export function StartHeader() {
  const closeLink = useRef<HTMLAnchorElement>(null);
  const router = useRouter();

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLink.current?.click();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="start__bar">
      <a className="skip" href="#main">Skip to content</a>
      <Link className="nav__logo" href="/" aria-label="Agrify home"><Logo /></Link>
      <Link
        ref={closeLink}
        className="start__close"
        href="/"
        replace
        aria-label="Close"
        onNavigate={(event) => {
          const { navigation } = window as Window & { navigation?: NavigationHistory };
          const previous = navigation?.entries()[(navigation.currentEntry?.index ?? 0) - 1];
          const originPrefix = `${location.origin}/`;
          const cameFromSite = navigation
            ? previous?.url?.startsWith(originPrefix)
            : history.length > 1 && document.referrer.startsWith(originPrefix);
          if (cameFromSite) {
            event.preventDefault();
            router.back();
          }
        }}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /></svg>
      </Link>
    </header>
  );
}
