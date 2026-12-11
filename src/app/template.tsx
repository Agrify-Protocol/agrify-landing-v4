import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { MarketingHeader } from "@/components/marketing/MarketingHeader";
import { MarketingMotion } from "@/components/marketing/MarketingMotion";

export default function Template({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <MarketingHeader />
      {children}
      <MarketingFooter />
      <MarketingMotion />
    </>
  );
}
