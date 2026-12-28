import { roleDestinations } from "@/components/marketing/links";
import { ProductHero } from "@/components/marketing/ProductHero";
import type { CSSProperties } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agrify sourcing intelligence — Source smarter, with evidence on every lot",
  description: "Verified suppliers, sourcing requests and plot-level traceability in one workspace.",
  openGraph: { images: ["/marketing/hero/buyers.webp"] },
};

export default function BuyersPage() {
  return (
    <main id="main" tabIndex={-1}>
      <ProductHero
        image="/marketing/hero/buyers.webp"
        title={<>Source smarter, <br />with evidence on every lot</>}
        description="Verified suppliers, sourcing requests and plot-level traceability in one workspace. Find farms that meet your specification, compare offers and pay through escrow."
        action={{ href: roleDestinations.buyer, label: "Submit sourcing request" }}
      />
      <section className="gains-sec" aria-labelledby="gains-heading">
        <h2 className="visually-hidden" id="gains-heading">What you get with Agrify</h2>
        <div className="wrap gains">
          <article data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
            <h3>Find verified suppliers</h3>
            <p>Search farmers and cooperatives by crop, volume, location and Agrify score.</p>
          </article>
          <article data-reveal="" style={{ "--d": "80ms" } as CSSProperties}>
            <h3>Compare with evidence</h3>
            <p>Price, volume, delivery and each supplier’s records, side by side.</p>
          </article>
          <article data-reveal="" style={{ "--d": "160ms" } as CSSProperties}>
            <h3>Trace every lot</h3>
            <p>Plot boundary, season records and satellite checks, attached to what you buy.</p>
          </article>
        </div>
      </section>
      <section className="sec" id="how">
        <div className="wrap">
          <div className="head" data-reveal="">
            <h2>From request to delivery</h2>
            <p>Everything happens in the Agrify sourcing workspace.</p>
          </div>
          <div className="tiles tiles--2">
            <article className="tile" data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
              <div className="tile__panel">
                <div className="shell " data-live="">
                  <div className="shell__head">
                    <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M2.5 6.5h11l-1.2 6.5H3.7z" />
                      <path d="M5.5 6.5 8 3l2.5 3.5" />
                    </svg>
                    <span>Supplier search</span>
                  </div>
                  <div className="shell__card">
                    <div className="shell__title"><span className="w-tag">12 found</span><b>Soybean suppliers · Oyo</b></div>
                    <p className="shell__desc">Verified · 5 t or more · ready by August</p>
                    <div className="shell__rows">
                      <div className="shell__row" style={{ "--k": "0" } as CSSProperties}><span>Iseyin Grain Growers</span><b>74 t · score 68</b></div>
                      <div className="shell__row" style={{ "--k": "1" } as CSSProperties}><span>Asanita Soybean Project</span><b>86 t · score 74</b></div>
                      <div className="shell__row" style={{ "--k": "2" } as CSSProperties}><span>Greenfield Farms</span><b>4.6 t · score 81</b></div>
                    </div>
                  </div>
                  <span className="shell__btn">View supplier profiles</span>
                </div>
              </div>
              <h3>Find verified suppliers</h3>
              <p>Search farmers and cooperatives by crop, volume, location and Agrify score.</p>
            </article>
            <article className="tile" data-reveal="" style={{ "--d": "90ms" } as CSSProperties}>
              <div className="tile__panel">
                <div className="w w-req" data-live="">
                  <div className="w-top"><b>Yellow maize for feed</b><span className="w-chip orange">In progress</span></div>
                  <div className="w-grid2">
                    <div><small>Quantity</small><b>2 t</b></div>
                    <div><small>Budget</small><b>₦900,000</b></div>
                    <div><small>Delivery</small><b>Within 2 weeks</b></div>
                    <div><small>Location</small><b>Ibadan, Oyo</b></div>
                  </div>
                  <div className="w-line"><span className="w-chip ">Moisture under 13%</span><span className="w-chip ">No aflatoxin</span><span className="w-chip ">EUDR records</span></div>
                  <div className="w-foot"><span><b className="w-count">4</b> farmer offers</span><span className="w-btn w-btn--ink">Compare offers</span></div>
                </div>
              </div>
              <h3>Post a sourcing request</h3>
              <p>Chat with our sourcing agent or fill in a form. Verified farmers and cooperatives respond with offers.</p>
            </article>
            <article className="tile" data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
              <div className="tile__panel">
                <div className="w w-table w-table--offers" data-live="">
                  <div className="w-tr w-th"><span>Farmer</span><span>Score</span><span>Quantity</span><span>Price</span><span>Delivery</span></div>
                  <div className="w-tr best" style={{ "--k": "0" } as CSSProperties}><span className="w-who"><span className="w-av">AB</span>Aisha Bello</span><span><i className="w-score" style={{ "--v": "81" } as CSSProperties} />81</span><span className="num">1.5 t</span><span className="num">₦660,000</span><span>7 days</span></div>
                  <div className="w-tr" style={{ "--k": "1" } as CSSProperties}><span className="w-who"><span className="w-av">FA</span>Femi Adewale</span><span><i className="w-score" style={{ "--v": "76" } as CSSProperties} />76</span><span className="num">0.8 t</span><span className="num">₦352,000</span><span>5 days</span></div>
                  <div className="w-tr" style={{ "--k": "2" } as CSSProperties}><span className="w-who"><span className="w-av">YL</span>Yusuf Lawal</span><span><i className="w-score" style={{ "--v": "72" } as CSSProperties} />72</span><span className="num">2 t</span><span className="num">₦870,000</span><span>10 days</span></div>
                  <div className="w-tr" style={{ "--k": "3" } as CSSProperties}><span className="w-who"><span className="w-av">IG</span>Iseyin Grain Growers</span><span><i className="w-score" style={{ "--v": "68" } as CSSProperties} />68</span><span className="num">2 t</span><span className="num">₦900,000</span><span>14 days</span></div>
                </div>
              </div>
              <h3>Compare verified offers</h3>
              <p>Price, quantity, delivery and each supplier’s Agrify score, side by side.</p>
            </article>
            <article className="tile" data-reveal="" style={{ "--d": "90ms" } as CSSProperties}>
              <div className="tile__panel">
                <div className="w w-escrow" data-live="">
                  <div className="w-top">
                    <div><b>Yellow maize · 2 t</b><small>Yusuf Lawal · Iseyin, Oyo</small></div>
                    <strong>₦870,000</strong>
                  </div>
                  <ol className="w-steps">
                    <li className="s1">
                      <i />
                      <div><b>Offer accepted</b><small>12 Jun</small></div>
                    </li>
                    <li className="s2">
                      <i />
                      <div><b>Payment held in escrow</b><small>Held by Agrify, not sent to the farmer</small></div>
                    </li>
                    <li className="s3">
                      <i />
                      <div><b>Dispatched</b><small>Arriving Ibadan, 22 Jun</small></div>
                    </li>
                    <li className="s4">
                      <i />
                      <div><b>Delivery confirmed</b><small>Funds released to the farmer</small></div>
                    </li>
                  </ol>
                </div>
              </div>
              <h3>Pay safely, receive with evidence</h3>
              <p>Payment is held in escrow until you confirm delivery. Every lot arrives with its passport and EUDR documents.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap split">
          <div className="split__text" data-reveal="">
            <h2>Know who you buy from</h2>
            <p>Every farmer and cooperative on Agrify has a profile built from verified records, not self-reported claims.</p>
          </div>
          <div className="split__media" data-reveal="" style={{ "--d": "120ms" } as CSSProperties}>
            <div className="media media--w " data-regs="">
              <p className="media__t">Iseyin Grain Growers · Oyo</p>
              <div className="fig"><span>Members</span><b>86</b></div>
              <div className="fig"><span>Area mapped</span><b>212 ha</b></div>
              <div className="fig on"><span>Verified volume</span><b>74 t</b></div>
              <div className="fig"><span>Agrify score</span><b>68</b></div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="head" data-reveal="">
            <h2>What you can see <br />before you buy</h2>
          </div>
          <div className="gains gains--cards gains--4">
            <article data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
              <h3>GPS plot boundary</h3>
              <p>Each plot walked and mapped by the farmer or a field agent.</p>
            </article>
            <article data-reveal="" style={{ "--d": "70ms" } as CSSProperties}>
              <h3>Satellite check</h3>
              <p>Compared against imagery from 31 December 2020.</p>
            </article>
            <article data-reveal="" style={{ "--d": "140ms" } as CSSProperties}>
              <h3>Season records</h3>
              <p>Planting to harvest, with photos and voice notes.</p>
            </article>
            <article data-reveal="" style={{ "--d": "210ms" } as CSSProperties}>
              <h3>EUDR documents</h3>
              <p>Due diligence statement and reports, ready to download.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="sec sec--center cta" id="contact">
        <div className="wrap" data-reveal="">
          <h2>Find supply you can trust.</h2>
          <div className="actions actions--center"><a className="btn" href={roleDestinations.buyer}>Submit sourcing request</a></div>
        </div>
      </section>
    </main>
  );
}
