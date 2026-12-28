"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { getStartedLink, productLinks, siteLinks } from "./links";

export function MarketingHeader() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const dropdown = useRef<HTMLDivElement>(null);
  const productsButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const [products, setProducts] = useState<"closed" | "preview" | "open">("closed");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [surface, setSurface] = useState("");

  useEffect(() => {
    const nav = header.current;
    if (!nav) return;

    const darkSections = Array.from(document.querySelectorAll("[data-dark]"));
    let surfaceFrame = 0;
    function updateSurface() {
      surfaceFrame = 0;
      if (!nav) return;
      const navCenter = nav.offsetHeight / 2;
      const overDark = darkSections.some((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top < navCenter && bottom > navCenter;
      });
      setSurface(!overDark ? " is-light" : window.scrollY > 24 ? " is-dark" : "");
    }
    function scheduleSurfaceUpdate() {
      if (!surfaceFrame) surfaceFrame = requestAnimationFrame(updateSurface);
    }

    const mobile = window.matchMedia("(max-width: 900px)");
    function closeMobileAtDesktop() {
      if (!mobile.matches) setMobileOpen(false);
    }
    function closeOnOutsideClick(event: PointerEvent) {
      if (event.target instanceof Node && !dropdown.current?.contains(event.target)) {
        window.clearTimeout(hoverTimer.current);
        setProducts("closed");
      }
    }

    updateSurface();
    window.addEventListener("scroll", scheduleSurfaceUpdate, { passive: true });
    window.addEventListener("resize", scheduleSurfaceUpdate);
    mobile.addEventListener("change", closeMobileAtDesktop);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      window.clearTimeout(hoverTimer.current);
      cancelAnimationFrame(surfaceFrame);
      window.removeEventListener("scroll", scheduleSurfaceUpdate);
      window.removeEventListener("resize", scheduleSurfaceUpdate);
      mobile.removeEventListener("change", closeMobileAtDesktop);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const belowHeader = document.querySelectorAll<HTMLElement>("main, .foot");
    root.style.overflow = "hidden";
    belowHeader.forEach((element) => { element.inert = true; });
    return () => {
      root.style.overflow = previousOverflow;
      belowHeader.forEach((element) => { element.inert = false; });
    };
  }, [mobileOpen]);

  function closeMenus() {
    window.clearTimeout(hoverTimer.current);
    setProducts("closed");
    setMobileOpen(false);
  }

  const productsOpen = products !== "closed";
  const productGroups = [
    { label: "For farms", links: productLinks.slice(0, 2) },
    { label: "For businesses", links: productLinks.slice(2) },
  ];

  return (
    <header
      ref={header}
      className={`nav${surface}${productsOpen ? " menu-open" : ""}${mobileOpen ? " is-open" : ""}`}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (mobileOpen) {
          closeMenus();
          mobileButton.current?.focus();
        } else if (productsOpen) {
          closeMenus();
          productsButton.current?.focus();
        }
      }}
    >
      <div className="nav__in">
        <Link className="nav__logo" href={pathname === "/" ? "/#top" : "/"} aria-label="Agrify home" onClick={closeMenus}>
          <Logo />
        </Link>
        <nav className="nav__links" aria-label="Main">
          <div
            ref={dropdown}
            className={productsOpen ? "nav__drop is-open" : "nav__drop"}
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse") return;
              window.clearTimeout(hoverTimer.current);
              setProducts((current) => current === "closed" ? "preview" : current);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType !== "mouse") return;
              hoverTimer.current = window.setTimeout(
                () => setProducts((current) => current === "preview" ? "closed" : current), 180,
              );
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
            }}
          >
            <button
              ref={productsButton}
              type="button"
              className="nav__item"
              aria-expanded={productsOpen}
              aria-controls="products-menu"
              onClick={() => setProducts((current) => current === "open" ? "closed" : "open")}
            >
              Products
              <svg className="chev chev--d" viewBox="0 0 12 12" aria-hidden="true">
                <path d="m2 4 4 4 4-4" />
              </svg>
            </button>
            <div className="mega" id="products-menu" inert={!productsOpen}>
              <div className="mega__in">
                {productGroups.map((group) => (
                  <div className="mega__col" key={group.label}>
                    <p className="label">{group.label}</p>
                    {group.links.map(({ href, label }) => (
                      <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={closeMenus}>
                        {label}
                        <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="m4 2 4 4-4 4" /></svg>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
          {[siteLinks.how, siteLinks.technology].map(({ href, label }) => (
            <Link className="nav__item" href={href} key={href} onClick={closeMenus}>{label}</Link>
          ))}
        </nav>
        <Link className="btn btn--sm nav__cta" href={getStartedLink} onClick={closeMenus}>Get started</Link>
        <button
          ref={mobileButton}
          type="button"
          className="nav__burger"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          <i /><i />
        </button>
      </div>
      <nav className="nav__sheet" id="mobile-menu" aria-label="Main" inert={!mobileOpen}>
        {productGroups.map(({ label, links }) => (
          <Fragment key={label}>
            <p className="label">{label}</p>
            {links.map(({ href, label }) => (
              <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={closeMenus}>
                {label}
              </Link>
            ))}
          </Fragment>
        ))}
        <Link className="btn" href={getStartedLink} onClick={closeMenus}>Get started</Link>
      </nav>
    </header>
  );
}
