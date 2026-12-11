import Image from "next/image";
import Link from "next/link";
import { Logo } from "./Logo";
import { contactEmail, productLinks, siteLinks } from "./links";

export function MarketingFooter() {
  const companyLinks = [siteLinks.about, siteLinks.ecosystem, siteLinks.how, siteLinks.technology];

  return (
    <footer className="foot" data-foot>
      <div className="foot__land" aria-hidden="true">
        <Image unoptimized className="foot__img" alt="" width={2912} height={1632} loading="lazy" src="/marketing/footer/footer.webp" />
        <div className="foot__fade" />
      </div>
      <div className="foot__wrap">
        <div className="foot__card">
          <div className="foot__top">
            <div className="foot__brand">
              <Link href="/" aria-label="Agrify home"><Logo /></Link>
              <p>AI-powered farm intelligence for traceable, profitable and sustainable farming.</p>
            </div>
            <nav aria-label="Products">
              <p className="label">Products</p>
              {productLinks.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
            <nav aria-label="Agrify">
              <p className="label">Agrify</p>
              {companyLinks.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
            <nav aria-label="Contact">
              <p className="label">Contact</p>
              <a href={`mailto:${contactEmail}`}>Email</a>
            </nav>
          </div>
          <p className="foot__base">© 2026 Agrify Technologies Ltd · UK and Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
