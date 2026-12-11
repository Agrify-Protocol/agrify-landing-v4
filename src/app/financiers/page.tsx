import { ProductHero } from "@/components/marketing/ProductHero";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { LeadForm } from "@/components/marketing/LeadForm";

export const metadata: Metadata = {
  title: "Agrify for financiers — Lend against evidence, not guesswork",
  description: "See verified production and stored inventory before you lend.",
  openGraph: { images: ["/marketing/hero/financiers.webp"] },
};

export default function FinanciersPage() {
  return (
    <main id="main" tabIndex={-1}>
      <ProductHero
        image="/marketing/hero/financiers.webp"
        label="Financier workspace"
        title={<>Lend against evidence, <br />not guesswork</>}
        description="See verified production and stored inventory before you lend. Agrify does not lend; you make every decision."
        action={{ href: "#join", label: "Request a demo" }}
      />
      <section className="gains-sec">
        <div className="wrap gains">
          <article data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
            <h3>See before you lend</h3>
            <p>Verified production, mapped land and stored inventory, before you decide.</p>
          </article>
          <article data-reveal="" style={{ "--d": "80ms" } as CSSProperties}>
            <h3>Check on the ground</h3>
            <p>Send a field agent to any applicant before you commit.</p>
          </article>
          <article data-reveal="" style={{ "--d": "160ms" } as CSSProperties}>
            <h3>Keep every decision</h3>
            <p>You set the terms. Agrify gathers the evidence.</p>
          </article>
        </div>
      </section>
      <section className="sec" id="how">
        <div className="wrap">
          <div className="head" data-reveal="">
            <h2>How it works for lenders</h2>
            <p>You set the terms. Agrify gathers the evidence.</p>
          </div>
          <div className="tiles tiles--2">
            <article className="tile" data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
              <div className="tile__panel">
                <div className="w w-prog" data-live="">
                  <div className="w-head">
                    <span className="w-ico">
                      <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M2 4.5h4l1.5 1.5H14v7H2z" />
                      </svg>
                    </span>
                    <div><b>Oyo Soybean Pre-Financing 2027</b><small>Partner lender · soybean and maize</small></div>
                  </div>
                  <div className="w-grid2">
                    <div><small>Capital available</small><b>$500,000</b></div>
                    <div><small>Per applicant</small><b>$20k – $150k</b></div>
                  </div>
                  <div className="w-meter">
                    <div className="w-line"><small>Farmer places filled</small><b><span className="w-count">4</span> of 50</b></div>
                    <div className="w-bar"><i style={{ "--w": "8%" } as CSSProperties} /></div>
                  </div>
                  <div className="w-link"><span>agrify.earth/apply/oyo-soy-27</span><span className="w-btn">Share link</span></div>
                </div>
              </div>
              <h3>Open a programme</h3>
              <p>Share one link. Farmers and cooperatives apply with their records.</p>
            </article>
            <article className="tile" data-reveal="" style={{ "--d": "90ms" } as CSSProperties}>
              <div className="tile__panel">
                <div className="media media--w " data-regs="">
                  <p className="media__t">Iseyin Grain Growers · 86 members</p>
                  <div className="fig on"><span>Evidence readiness</span><b>68%</b></div>
                  <div className="fig"><span>Area mapped</span><b>212 ha</b></div>
                  <div className="fig"><span>Expected harvest</span><b>260–290 t</b></div>
                  <div className="fig"><span>Field visit</span><b>Complete</b></div>
                </div>
              </div>
              <h3>Review the evidence</h3>
              <p>Evidence readiness, mapped area, expected harvest and an AI summary for every applicant.</p>
            </article>
            <article className="tile" data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
              <div className="tile__panel">
                <div className="w w-visit" data-live="">
                  <div className="w-head">
                    <span className="w-ico">
                      <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M8 14s4.5-4 4.5-7.5a4.5 4.5 0 0 0-9 0C3.5 10 8 14 8 14z" />
                        <circle cx="8" cy="6.5" r="1.6" />
                      </svg>
                    </span>
                    <div><b>Visit requested by Pearlbound Partners</b><small>Femi Adewale · Greenfield Farms · due Friday</small></div>
                  </div>
                  <div className="w-rows">
                    <div className="w-kv c1"><span>Plot boundary</span><b>Confirmed</b></div>
                    <div className="w-kv c2"><span>Crop photos</span><b>3 added</b></div>
                    <div className="w-kv c3"><span>Storage conditions</span><b>In progress</b></div>
                  </div>
                  <div className="w-photos" aria-hidden="true"><i /><i /><i /></div>
                  <span className="w-btn">Submit visit report</span>
                </div>
              </div>
              <h3>Commission field checks</h3>
              <p>Send a field agent before you decide.</p>
            </article>
            <article className="tile" data-reveal="" style={{ "--d": "90ms" } as CSSProperties}>
              <div className="tile__panel">
                <span className="tile__tag">Pilot</span>
                <div className="w w-receipt" data-live="">
                  <div className="w-top">
                    <div><b>Warehouse receipt</b><small>Asanita store · inspected 3 Oct</small></div>
                    <span className="w-chip ">Sample</span>
                  </div>
                  <div className="w-big"><b>Maize · 2.0 t</b><span>Grade 2 · pledged to a partner lender</span></div>
                  <div className="w-line"><span className="w-chip lav">Tokenised on the XRP Ledger</span></div>
                  <ol className="w-steps w-steps--n">
                    <li className="s1">
                      <i />
                      <div><b>Lender assesses the evidence</b></div>
                    </li>
                    <li className="s2">
                      <i />
                      <div><b>Buyer pays into escrow</b></div>
                    </li>
                    <li className="s3">
                      <i />
                      <div><b>Lender repaid first</b></div>
                    </li>
                    <li className="s4">
                      <i />
                      <div><b>Receipt released to buyer</b></div>
                    </li>
                  </ol>
                </div>
              </div>
              <h3>Lend against stored produce</h3>
              <p>Tokenised warehouse receipts, in pilot. A sale repays the lender first.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="head" data-reveal="">
            <h2>See more of every farmer <br />with Agrify Pro</h2>
            <p>Start free. Upgrade when you need repayment records, yield history and buyer history before you fund or buy.</p>
          </div>
          <div className="plans">
            <article className="plan" data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
              <div className="plan__head">
                <h3>Free</h3>
              </div>
              <p>For your first opportunity on Agrify.</p>
              <ul>
                <li>Up to 2 open opportunities</li>
                <li>Farmer profile, score and evidence</li>
                <li>Field agent requests</li>
                <li>Chat with applicants</li>
              </ul>
            </article>
            <article className="plan plan--pro" data-reveal="" style={{ "--d": "80ms" } as CSSProperties}>
              <div className="plan__head">
                <h3>Agrify Pro</h3>
                <span className="w-chip lime">Pro</span>
              </div>
              <p>For teams funding or buying from many farmers.</p>
              <ul>
                <li>Unlimited opportunities</li>
                <li>Repayment record and buyer history</li>
                <li>Expected vs actual yield, every season</li>
                <li>Input use and weather risk</li>
                <li>Export farmer data to CSV</li>
                <li>Up to 10 teammates</li>
              </ul>
            </article>
            <article className="plan" data-reveal="" style={{ "--d": "160ms" } as CSSProperties}>
              <div className="plan__head">
                <h3>Enterprise</h3>
              </div>
              <p>For banks and large buyers managing portfolios.</p>
              <ul>
                <li>Everything in Pro</li>
                <li>Portfolio risk dashboard</li>
                <li>API access and data feeds</li>
                <li>Dedicated account manager</li>
              </ul>
            </article>
          </div>
          <div className="actions"><a className="btn btn--quiet" href="#join">Talk to us about Pro</a></div>
        </div>
      </section>
      <section className="sec join-sec" id="join">
        <div className="wrap join">
          <div className="join__text" data-reveal="">
            <h2>Let’s explore a pilot together.</h2>
            <p>Tell us where you lend and what you’d like to test.</p>
          </div>
          <div className="join__form" data-reveal="" style={{ "--d": "100ms" } as CSSProperties}>
            <div className="f-card">
              <LeadForm kind="financier" />
            </div>
          </div>
        </div>
      </section>
      <section className="sec sec--center cta" id="contact">
        <div className="wrap" data-reveal="">
          <h2>Better data. Better lending decisions.</h2>
          <div className="actions actions--center"><a className="btn" href="#join">Request a demo</a></div>
        </div>
      </section>
    </main>
  );
}
