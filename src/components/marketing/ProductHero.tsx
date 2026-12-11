import Image from "next/image";
import type { ReactNode } from "react";

type ProductHeroProps = {
  image: string;
  label: string;
  title: ReactNode;
  description: string;
  action: { href: string; label: string };
};

export function ProductHero({ image, label, title, description, action }: ProductHeroProps) {
  return (
    <section className="phero" id="top" data-dark>
      <Image className="phero__img" src={image} alt="" width={2912} height={1632} loading="eager" fetchPriority="high" unoptimized />
      <div className="wrap phero__copy">
        <span className="phero__tag">{label}</span>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
        <div className="actions">
          <a className="btn btn--outline" href={action.href}>{action.label}</a>
        </div>
      </div>
    </section>
  );
}
