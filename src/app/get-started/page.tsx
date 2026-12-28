import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { MarketingMotion } from "@/components/marketing/MarketingMotion";
import { backdrops } from "@/components/marketing/backdrops";
import { roleDestinations } from "@/components/marketing/links";
import { StartHeader } from "./StartHeader";

export const metadata: Metadata = {
  title: "Select your role · Agrify",
  description: "Get started with Agrify as a farmer, field agent, buyer or financier.",
};

const roles = [
  {
    title: "Farmer",
    description: "Record your season and build a farm passport",
    artwork: backdrops.farmers,
    href: roleDestinations.farmer,
  },
  {
    title: "Field agent",
    description: "Map plots and verify farms in your area",
    artwork: backdrops.fieldAgent,
    href: roleDestinations.fieldAgent,
    email: true,
  },
  {
    title: "Buyer",
    description: "Source verified produce, traced to the plot",
    artwork: backdrops.buyers,
    href: roleDestinations.buyer,
  },
  {
    title: "Financier",
    description: "Lend against verified production",
    artwork: backdrops.financiers,
    href: roleDestinations.financier,
    email: true,
  },
];

export default function GetStartedPage() {
  return (
    <>
      <StartHeader />
      <main className="start" id="main" tabIndex={-1}>
        <div className="wrap">
          <h1 className="start__h" data-reveal>Select your role</h1>
          <div className="start__grid">
            {roles.map(({ title, description, artwork, href, email }, index) => (
              <a
                key={title}
                className="role"
                href={href}
                aria-label={email ? `${title} — contact Agrify by email` : undefined}
                data-reveal
                style={{ "--d": `${index * 70}ms` } as CSSProperties}
              >
                <article className="role__content">
                  <span className="role__img">
                    <Image {...artwork} alt="" loading="lazy" unoptimized />
                  </span>
                  <div className="role__text">
                    <h2>{title}</h2>
                    <span>{description}</span>
                  </div>
                  <span className="role__go" aria-hidden="true">
                    <svg className="chev" viewBox="0 0 10 10"><path d="M3.5 1.5 7 5l-3.5 3.5" /></svg>
                  </span>
                </article>
              </a>
            ))}
          </div>
        </div>
      </main>
      <MarketingMotion />
    </>
  );
}
