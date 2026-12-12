import Image from "next/image";
import type { ReactNode } from "react";

type ProductHeroProps = {
  image: string;
  title: ReactNode;
  description: string;
  action: { href: string; label: string; opensEmail?: boolean };
};

export function ProductHero({ image, title, description, action }: ProductHeroProps) {
  return (
    <section className="phero" id="top" data-dark>
      <Image className="phero__img" src={image} alt="" width={2912} height={1632} loading="eager" fetchPriority="high" unoptimized />
      <div className="wrap phero__copy">
        <h1>{title}</h1>
        <p className="lead">{description}</p>
        <div className="actions">
          <a className="btn btn--white" href={action.href} aria-label={action.opensEmail ? `${action.label} by email` : undefined}>{action.label}</a>
        </div>
      </div>
    </section>
  );
}
