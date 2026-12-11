import Image from "next/image";
import { PartnerLogos } from "@/components/marketing/PartnerLogos";
import { demoLink } from "@/components/marketing/links";
import type { CSSProperties } from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agrify — AI-powered farm intelligence",
  description: "Agrify turns scattered farm records into trusted, verifiable evidence using AI, satellites and field verification.",
  openGraph: { images: ["/marketing/hero/home.webp"] },
};

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero" id="top" data-dark="">
        <Image unoptimized loading="eager" className="hero__img" alt="" width={2912} height={1632} fetchPriority="high" src="/marketing/hero/home.webp" />
        <div className="wrap hero__copy">
          <h1>AI-powered farm intelligence for traceable, profitable and sustainable farming</h1>
          <div className="actions"><a className="btn btn--outline" href="#about">Learn more</a></div>
        </div>
      </section>
      <PartnerLogos />
      <section className="sec sec--center" id="about">
        <div className="wrap">
          <p className="about" data-reveal="">Agrify turns scattered farm records into trusted, verifiable evidence. Using AI, satellites and field verification, we help farmers unlock opportunities and businesses make better decisions about sourcing, financing and sustainability.</p>
        </div>
      </section>
      <section className="sec" id="ecosystem">
        <div className="wrap">
          <div className="head" data-reveal="">
            <p className="eyebrow">The Agrify ecosystem</p>
            <h2>One verified record. <br />Everyone who depends on it.</h2>
            <p>Each player works in an Agrify product built for them, and all of them read from the same verified record.</p>
          </div>
          <div className="ecosys" data-reveal="">
            <div className="ecosys__list" role="tablist" aria-orientation="vertical" aria-label="Players in the Agrify ecosystem">
              <div className="ecosys__item on" data-k="farmers">
                <button type="button" role="tab" aria-selected="true" aria-controls="eco-farmers" id="eco-tab-farmers" tabIndex={0}><span>Farmers</span></button>
                <div className="ecosys__body" id="eco-farmers" role="tabpanel" aria-labelledby="eco-tab-farmers">
                  <div className="ecosys__in">
                    <p>Smallholders, cooperatives and large farms record the season and turn it into a passport buyers and lenders trust.</p>
                    <Link className="more" href="/farmers" aria-label="Learn more about Agrify for farmers">
                      Learn more{" "}
                      <svg className="arr" viewBox="0 0 11 10" aria-hidden="true">
                        <path d="M0 5h10M6 1l4 4-4 4" />
                      </svg>
                    </Link>
                  </div>
                </div>
                <i className="ecosys__timer" aria-hidden="true" />
              </div>
              <div className="ecosys__item" data-k="agents">
                <button type="button" role="tab" aria-selected="false" aria-controls="eco-agents" id="eco-tab-agents" tabIndex={-1}><span>Field agents</span></button>
                <div className="ecosys__body" id="eco-agents" role="tabpanel" aria-labelledby="eco-tab-agents" aria-hidden="true" inert>
                  <div className="ecosys__in">
                    <p>Map plots, run the checks buyers and lenders request and add photo evidence to the record.</p>
                    <Link className="more" href="/field-agents" aria-label="Learn more about Agrify for field agents">
                      Learn more{" "}
                      <svg className="arr" viewBox="0 0 11 10" aria-hidden="true">
                        <path d="M0 5h10M6 1l4 4-4 4" />
                      </svg>
                    </Link>
                  </div>
                </div>
                <i className="ecosys__timer" aria-hidden="true" />
              </div>
              <div className="ecosys__item" data-k="buyers">
                <button type="button" role="tab" aria-selected="false" aria-controls="eco-buyers" id="eco-tab-buyers" tabIndex={-1}><span>Buyers</span></button>
                <div className="ecosys__body" id="eco-buyers" role="tabpanel" aria-labelledby="eco-tab-buyers" aria-hidden="true" inert>
                  <div className="ecosys__in">
                    <p>Post sourcing requests, compare verified offers and trace every lot back to the plot.</p>
                    <Link className="more" href="/buyers" aria-label="Learn more about Agrify for buyers">
                      Learn more{" "}
                      <svg className="arr" viewBox="0 0 11 10" aria-hidden="true">
                        <path d="M0 5h10M6 1l4 4-4 4" />
                      </svg>
                    </Link>
                  </div>
                </div>
                <i className="ecosys__timer" aria-hidden="true" />
              </div>
              <div className="ecosys__item" data-k="financiers">
                <button type="button" role="tab" aria-selected="false" aria-controls="eco-financiers" id="eco-tab-financiers" tabIndex={-1}><span>Financiers</span></button>
                <div className="ecosys__body" id="eco-financiers" role="tabpanel" aria-labelledby="eco-tab-financiers" aria-hidden="true" inert>
                  <div className="ecosys__in">
                    <p>Review evidence-backed applicants and lend against verified production and stored produce.</p>
                    <Link className="more" href="/financiers" aria-label="Learn more about Agrify for financiers">
                      Learn more{" "}
                      <svg className="arr" viewBox="0 0 11 10" aria-hidden="true">
                        <path d="M0 5h10M6 1l4 4-4 4" />
                      </svg>
                    </Link>
                  </div>
                </div>
                <i className="ecosys__timer" aria-hidden="true" />
              </div>
            </div>
            <div className="stage" data-stage="">
              <div className="scene on" data-k="farmers" aria-hidden="false">
                <Image src="/marketing/backdrop/farmers.webp" alt="" width={2560} height={1707} unoptimized />
                <div className="shell shell--scene sv-farm" data-live="">
                  <div className="shell__head">
                    <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M2.5 7 8 2.5 13.5 7v6.5h-11z" />
                      <path d="M6.5 13.5v-4h3v4" />
                    </svg>
                    <span>Today’s task</span>
                  </div>
                  <div className="shell__card">
                    <div className="shell__title"><span className="w-tag">Growing</span><b>What did you apply this week?</b></div>
                    <p className="shell__desc">Answer by voice, photo or text</p>
                    <div className="sv-voice"><span className="sv-mic">
  <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
    <rect x="6" y="2" width={4} height="7.5" rx="2" />
    <path d="M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2" />
  </svg>
</span><span className="sv-wave"><i style={{ "--h": "30%", "--k": "0" } as CSSProperties} /><i style={{ "--h": "99%", "--k": "1" } as CSSProperties} /><i style={{ "--h": "48%", "--k": "2" } as CSSProperties} /><i style={{ "--h": "95%", "--k": "3" } as CSSProperties} /><i style={{ "--h": "65%", "--k": "4" } as CSSProperties} /><i style={{ "--h": "86%", "--k": "5" } as CSSProperties} /><i style={{ "--h": "79%", "--k": "6" } as CSSProperties} /><i style={{ "--h": "73%", "--k": "7" } as CSSProperties} /><i style={{ "--h": "90%", "--k": "8" } as CSSProperties} /><i style={{ "--h": "58%", "--k": "9" } as CSSProperties} /><i style={{ "--h": "97%", "--k": "10" } as CSSProperties} /><i style={{ "--h": "40%", "--k": "11" } as CSSProperties} /><i style={{ "--h": "100%", "--k": "12" } as CSSProperties} /><i style={{ "--h": "38%", "--k": "13" } as CSSProperties} /><i style={{ "--h": "98%", "--k": "14" } as CSSProperties} /><i style={{ "--h": "55%", "--k": "15" } as CSSProperties} /><i style={{ "--h": "92%", "--k": "16" } as CSSProperties} /><i style={{ "--h": "71%", "--k": "17" } as CSSProperties} /><i style={{ "--h": "81%", "--k": "18" } as CSSProperties} /><i style={{ "--h": "84%", "--k": "19" } as CSSProperties} /><i style={{ "--h": "67%", "--k": "20" } as CSSProperties} /><i style={{ "--h": "94%", "--k": "21" } as CSSProperties} /><i style={{ "--h": "51%", "--k": "22" } as CSSProperties} /><i style={{ "--h": "99%", "--k": "23" } as CSSProperties} /><i style={{ "--h": "33%", "--k": "24" } as CSSProperties} /><i style={{ "--h": "100%", "--k": "25" } as CSSProperties} /><i style={{ "--h": "45%", "--k": "26" } as CSSProperties} /><i style={{ "--h": "96%", "--k": "27" } as CSSProperties} /></span><small>0:07</small></div>
                    <p className="sv-quote">“I sprayed one bottle of Lambda on the north plot.”</p>
                    <div className="sv-tags"><span className="w-tag">Lambda-cyhalothrin</span><span className="w-tag">1 L</span><span className="w-tag">North plot</span></div>
                  </div>
                  <div className="shell__btns"><span className="shell__btn shell__btn--go">Save to season record</span></div>
                </div>
              </div>
              <div className="scene" data-k="agents" aria-hidden="true">
                <Image src="/marketing/backdrop/field-agent.webp" alt="" width={1920} height={2560} unoptimized />
                <div className="shell shell--scene sv-agent" data-live="">
                  <div className="shell__head">
                    <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M8 14s4.5-4 4.5-7.5a4.5 4.5 0 0 0-9 0C3.5 10 8 14 8 14z" />
                      <circle cx="8" cy="6.5" r="1.6" />
                    </svg>
                    <span>Map a plot</span>
                  </div>
                  <div className="shell__card">
                    <div className="shell__title"><span className="w-tag">Walking</span><b>Greenfield Farms · North plot</b></div>
                    <div className="sv-map" aria-hidden="true">
                      <svg viewBox="0 0 320 150" preserveAspectRatio="none">
                        <polygon className="area" points="70,40 170,22 250,58 232,118 120,128 64,92" />
                        <polyline className="walk" pathLength="1" points="70,40 170,22 250,58 232,118 120,128 64,92 70,40" />
                        <circle style={{ "--k": "0" } as CSSProperties} cx="70" cy="40" r="3.5" />
                        <circle style={{ "--k": "1" } as CSSProperties} cx="170" cy="22" r="3.5" />
                        <circle style={{ "--k": "2" } as CSSProperties} cx="250" cy="58" r="3.5" />
                        <circle style={{ "--k": "3" } as CSSProperties} cx="232" cy="118" r="3.5" />
                        <circle style={{ "--k": "4" } as CSSProperties} cx="120" cy="128" r="3.5" />
                        <circle style={{ "--k": "5" } as CSSProperties} cx="64" cy="92" r="3.5" />
                      </svg>
                    </div>
                    <div className="sv-stats">
                      <div><small>GPS points</small><b>14</b></div>
                      <div><small>Area</small><b>2.3 ha</b></div>
                      <div><small>Accuracy</small><b>± 3 m</b></div>
                    </div>
                  </div>
                  <div className="shell__btns"><span className="shell__btn shell__btn--go">Save boundary</span><span className="shell__btn">Add photos</span></div>
                </div>
              </div>
              <div className="scene" data-k="buyers" aria-hidden="true">
                <Image src="/marketing/backdrop/buyers.webp" alt="" width={2070} height={1380} unoptimized />
                <div className="shell shell--scene sv-buy" data-live="">
                  <div className="shell__head">
                    <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M2.5 6.5h11l-1.2 6.5H3.7z" />
                      <path d="M5.5 6.5 8 3l2.5 3.5" />
                    </svg>
                    <span>Verified offers</span>
                  </div>
                  <div className="shell__card">
                    <div className="shell__title"><span className="w-tag">RQ-412</span><b>Yellow maize · 2 t</b></div>
                    <p className="shell__desc">Ibadan, Oyo · within 2 weeks</p>
                    <div className="sv-offers">
                      <div className="sv-offer" style={{ "--k": "0" } as CSSProperties}><span className="sv-av">AB</span><span className="sv-who"><b>Aisha Bello</b><small>Agrify score 81</small></span><b className="sv-price">₦660,000</b></div>
                      <div className="sv-offer best" style={{ "--k": "1" } as CSSProperties}><span className="sv-av">YL</span><span className="sv-who"><b>Yusuf Lawal</b><small>Agrify score 72 · best match</small></span><b className="sv-price">₦870,000</b></div>
                      <div className="sv-offer" style={{ "--k": "2" } as CSSProperties}><span className="sv-av">IG</span><span className="sv-who"><b>Iseyin Grain Growers</b><small>Agrify score 68</small></span><b className="sv-price">₦900,000</b></div>
                    </div>
                  </div>
                  <div className="shell__btns"><span className="shell__btn shell__btn--go">Pay into escrow</span><span className="shell__btn">Message</span></div>
                </div>
              </div>
              <div className="scene" data-k="financiers" aria-hidden="true">
                <Image src="/marketing/backdrop/financiers.webp" alt="" width={2560} height={1707} unoptimized />
                <div className="shell shell--scene sv-lend" data-live="">
                  <div className="shell__head">
                    <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M2 4.5h4l1.5 1.5H14v7H2z" />
                    </svg>
                    <span>Applicant</span>
                  </div>
                  <div className="shell__card">
                    <div className="shell__title"><span className="w-tag">APP-118</span><b>Iseyin Grain Growers</b></div>
                    <div className="sv-meter">
                      <div><small>Evidence readiness</small><b>68%</b></div>
                      <span><i /></span>
                    </div>
                    <div className="sv-stats">
                      <div><small>Requested</small><b>$95,000</b></div>
                      <div><small>Mapped</small><b>212 ha</b></div>
                      <div><small>Harvest</small><b>260–290 t</b></div>
                    </div>
                    <p className="sv-note">
                      <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M8 2.5l1.4 3.6 3.6 1.4-3.6 1.4L8 12.5 6.6 8.9 3 7.5l3.6-1.4z" />
                      </svg>
                      86 members around Iseyin. 79 plots mapped, two seasons of harvest records attached.
                    </p>
                  </div>
                  <div className="shell__btns"><span className="shell__btn shell__btn--go">Approve</span><span className="shell__btn">Ask a question</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec" id="how">
        <div className="wrap">
          <div className="head" data-reveal="">
            <p className="eyebrow">How it works</p>
            <h2>From farm activity <br />to verified evidence</h2>
            <p>Farmers record their work by voice, in their own language. Agrify turns it into structured records, checks them against satellites and field agents, and produces evidence that is ready to share.</p>
          </div>
          <div className="tiles tiles--2">
            <article className="tile" data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
              <div className="tile__panel">
                <div className="w w-voice" data-live="">
                  <div className="w-head">
                    <span className="w-ico green">
                      <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
                        <rect x="6" y="2" width={4} height="7.5" rx="2" />
                        <path d="M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2" />
                      </svg>
                    </span>
                    <div><b>Growing · question 2 of 3</b><small>What pesticide did you use?</small></div>
                  </div>
                  <div className="w-rec">
                    <div className="s-wave" aria-hidden="true"><i style={{ "--k": "0", "--h": "0.25" } as CSSProperties} /><i style={{ "--k": "1", "--h": "0.86" } as CSSProperties} /><i style={{ "--k": "2", "--h": "0.32" } as CSSProperties} /><i style={{ "--k": "3", "--h": "0.41" } as CSSProperties} /><i style={{ "--k": "4", "--h": "0.52" } as CSSProperties} /><i style={{ "--k": "5", "--h": "0.84" } as CSSProperties} /><i style={{ "--k": "6", "--h": "0.72" } as CSSProperties} /><i style={{ "--k": "7", "--h": "0.48" } as CSSProperties} /><i style={{ "--k": "8", "--h": "0.31" } as CSSProperties} /><i style={{ "--k": "9", "--h": "0.44" } as CSSProperties} /><i style={{ "--k": "10", "--h": "0.94" } as CSSProperties} /><i style={{ "--k": "11", "--h": "0.36" } as CSSProperties} /><i style={{ "--k": "12", "--h": "0.71" } as CSSProperties} /><i style={{ "--k": "13", "--h": "0.25" } as CSSProperties} /><i style={{ "--k": "14", "--h": "0.63" } as CSSProperties} /><i style={{ "--k": "15", "--h": "0.50" } as CSSProperties} /><i style={{ "--k": "16", "--h": "0.90" } as CSSProperties} /><i style={{ "--k": "17", "--h": "0.56" } as CSSProperties} /><i style={{ "--k": "18", "--h": "0.36" } as CSSProperties} /><i style={{ "--k": "19", "--h": "0.48" } as CSSProperties} /><i style={{ "--k": "20", "--h": "0.58" } as CSSProperties} /><i style={{ "--k": "21", "--h": "0.93" } as CSSProperties} /><i style={{ "--k": "22", "--h": "0.43" } as CSSProperties} /><i style={{ "--k": "23", "--h": "0.49" } as CSSProperties} /><i style={{ "--k": "24", "--h": "0.26" } as CSSProperties} /><i style={{ "--k": "25", "--h": "0.82" } as CSSProperties} /><i style={{ "--k": "26", "--h": "0.41" } as CSSProperties} /><i style={{ "--k": "27", "--h": "0.87" } as CSSProperties} /><i style={{ "--k": "28", "--h": "0.41" } as CSSProperties} /><i style={{ "--k": "29", "--h": "0.32" } as CSSProperties} /><i style={{ "--k": "30", "--h": "0.58" } as CSSProperties} /><i style={{ "--k": "31", "--h": "0.72" } as CSSProperties} /><i style={{ "--k": "32", "--h": "0.84" } as CSSProperties} /><i style={{ "--k": "33", "--h": "0.44" } as CSSProperties} /></div>
                    <time>0:07</time>
                  </div>
                  <div className="w-line"><span className="w-chip ">Recorded in Yorùbá</span><span className="w-chip lav">Translated</span></div>
                  <p className="w-quote">“I sprayed one bottle of Lambda on the north plot last week.”</p>
                </div>
              </div>
              <h3>Capture</h3>
              <p>Farmers answer simple tasks by voice, photo or text, in any language, as they work through the season.</p>
            </article>
            <article className="tile" data-reveal="" style={{ "--d": "90ms" } as CSSProperties}>
              <div className="tile__panel">
                <div className="w w-record" data-live="">
                  <div className="w-head">
                    <span className="w-ico">
                      <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
                        <rect x="6" y="2" width={4} height="7.5" rx="2" />
                        <path d="M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2" />
                      </svg>
                    </span>
                    <div><b>Voice note</b><small>0:07 · Yorùbá · 6 Jun 2026</small></div>
                  </div>
                  <div className="w-rows">
                    <div className="w-kv f1"><span>Product</span><em>
  <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 2.5l1.4 3.6 3.6 1.4-3.6 1.4L8 12.5 6.6 8.9 3 7.5l3.6-1.4z" />
  </svg>
  Structured automatically
</em><b className="w-chip lime">Lambda-cyhalothrin</b></div>
                    <div className="w-kv f2"><span>Amount</span><b>1 bottle · 1 L</b></div>
                    <div className="w-kv f3"><span>Plot</span><b>North plot · 2.3 ha</b></div>
                    <div className="w-ink f4"><span>Added to season record</span><b>Growing · 2 of 3</b></div>
                  </div>
                  <div className="w-total"><small>Agrify Score</small><b>71</b><span className="w-chip lime">+3 this week</span></div>
                </div>
              </div>
              <h3>Structure</h3>
              <p>Agrify’s AI turns each answer into a structured record: what was applied, where and when.</p>
            </article>
            <article className="tile" data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
              <div className="tile__panel">
                <div className="w w-sat" data-live="">
                  <div className="w-top"><b>Satellite check</b><span className="w-tag">EUDR · Maize</span></div>
                  <div className="w-map" aria-hidden="true">
                    <svg viewBox="0 0 350 170" preserveAspectRatio="none">
                      <polygon className="plot" points="96,52 188,30 262,72 240,132 132,140 84,98" />
                      <g className="pts">
                        <circle cx="96" cy="52" r="3" />
                        <circle cx="188" cy="30" r="3" />
                        <circle cx="262" cy="72" r="3" />
                        <circle cx="240" cy="132" r="3" />
                        <circle cx="132" cy="140" r="3" />
                        <circle cx="84" cy="98" r="3" />
                      </g>
                    </svg>
                    <span className="w-map__b">7.9721° N, 3.5964° E</span>
                  </div>
                  <div className="w-rows">
                    <div className="w-kv c1"><span>Boundary</span><b>14 GPS points</b></div>
                    <div className="w-kv c2"><span>Forest loss since 2020</span><b>None found</b></div>
                    <div className="w-kv c3"><span>Field visit</span><b>Tunde, 12 Jun</b></div>
                  </div>
                </div>
              </div>
              <h3>Validate</h3>
              <p>Every plot is checked against satellite imagery back to 2020, and by field agents on the ground.</p>
            </article>
            <article className="tile" data-reveal="" style={{ "--d": "90ms" } as CSSProperties}>
              <div className="tile__panel">
                <div className="w w-pass" data-live="">
                  <div className="w-pass__card">
                    <small>Digital Produce Passport</small>
                    <b>Soybean · 4.6 t</b>
                    <span>2026 season · Greenfield Farms</span>
                    <div className="w-pass__q">
                      <svg className="s-qr" viewBox="-2 -2 25 25" aria-label="QR code">
                        <rect x="-2" y="-2" width={25} height={25} rx="2.5" fill="#fff" />
                        <g fill="#0d0d0d">
                          <rect x="11" y="0" width={1} height={1} />
                          <rect x="11" y="1" width={1} height={1} />
                          <rect x="7" y="2" width={1} height={1} />
                          <rect x="8" y="2" width={1} height={1} />
                          <rect x="12" y="2" width={1} height={1} />
                          <rect x="13" y="2" width={1} height={1} />
                          <rect x="7" y="3" width={1} height={1} />
                          <rect x="11" y="3" width={1} height={1} />
                          <rect x="7" y="4" width={1} height={1} />
                          <rect x="8" y="4" width={1} height={1} />
                          <rect x="11" y="4" width={1} height={1} />
                          <rect x="12" y="4" width={1} height={1} />
                          <rect x="7" y="5" width={1} height={1} />
                          <rect x="8" y="5" width={1} height={1} />
                          <rect x="10" y="5" width={1} height={1} />
                          <rect x="12" y="5" width={1} height={1} />
                          <rect x="13" y="5" width={1} height={1} />
                          <rect x="7" y="6" width={1} height={1} />
                          <rect x="10" y="6" width={1} height={1} />
                          <rect x="11" y="6" width={1} height={1} />
                          <rect x="12" y="6" width={1} height={1} />
                          <rect x="13" y="6" width={1} height={1} />
                          <rect x="0" y="7" width={1} height={1} />
                          <rect x="3" y="7" width={1} height={1} />
                          <rect x="5" y="7" width={1} height={1} />
                          <rect x="6" y="7" width={1} height={1} />
                          <rect x="8" y="7" width={1} height={1} />
                          <rect x="10" y="7" width={1} height={1} />
                          <rect x="11" y="7" width={1} height={1} />
                          <rect x="12" y="7" width={1} height={1} />
                          <rect x="13" y="7" width={1} height={1} />
                          <rect x="15" y="7" width={1} height={1} />
                          <rect x="17" y="7" width={1} height={1} />
                          <rect x="18" y="7" width={1} height={1} />
                          <rect x="20" y="7" width={1} height={1} />
                          <rect x="4" y="8" width={1} height={1} />
                          <rect x="7" y="8" width={1} height={1} />
                          <rect x="13" y="8" width={1} height={1} />
                          <rect x="14" y="8" width={1} height={1} />
                          <rect x="15" y="8" width={1} height={1} />
                          <rect x="17" y="8" width={1} height={1} />
                          <rect x="18" y="8" width={1} height={1} />
                          <rect x="19" y="8" width={1} height={1} />
                          <rect x="20" y="8" width={1} height={1} />
                          <rect x="1" y="9" width={1} height={1} />
                          <rect x="2" y="9" width={1} height={1} />
                          <rect x="5" y="9" width={1} height={1} />
                          <rect x="7" y="9" width={1} height={1} />
                          <rect x="8" y="9" width={1} height={1} />
                          <rect x="9" y="9" width={1} height={1} />
                          <rect x="12" y="9" width={1} height={1} />
                          <rect x="13" y="9" width={1} height={1} />
                          <rect x="15" y="9" width={1} height={1} />
                          <rect x="17" y="9" width={1} height={1} />
                          <rect x="1" y="10" width={1} height={1} />
                          <rect x="2" y="10" width={1} height={1} />
                          <rect x="4" y="10" width={1} height={1} />
                          <rect x="6" y="10" width={1} height={1} />
                          <rect x="11" y="10" width={1} height={1} />
                          <rect x="13" y="10" width={1} height={1} />
                          <rect x="15" y="10" width={1} height={1} />
                          <rect x="16" y="10" width={1} height={1} />
                          <rect x="18" y="10" width={1} height={1} />
                          <rect x="20" y="10" width={1} height={1} />
                          <rect x="4" y="11" width={1} height={1} />
                          <rect x="10" y="11" width={1} height={1} />
                          <rect x="11" y="11" width={1} height={1} />
                          <rect x="13" y="11" width={1} height={1} />
                          <rect x="15" y="11" width={1} height={1} />
                          <rect x="18" y="11" width={1} height={1} />
                          <rect x="1" y="12" width={1} height={1} />
                          <rect x="4" y="12" width={1} height={1} />
                          <rect x="5" y="12" width={1} height={1} />
                          <rect x="6" y="12" width={1} height={1} />
                          <rect x="11" y="12" width={1} height={1} />
                          <rect x="12" y="12" width={1} height={1} />
                          <rect x="13" y="12" width={1} height={1} />
                          <rect x="17" y="12" width={1} height={1} />
                          <rect x="19" y="12" width={1} height={1} />
                          <rect x="20" y="12" width={1} height={1} />
                          <rect x="1" y="13" width={1} height={1} />
                          <rect x="3" y="13" width={1} height={1} />
                          <rect x="5" y="13" width={1} height={1} />
                          <rect x="6" y="13" width={1} height={1} />
                          <rect x="7" y="13" width={1} height={1} />
                          <rect x="12" y="13" width={1} height={1} />
                          <rect x="13" y="13" width={1} height={1} />
                          <rect x="16" y="13" width={1} height={1} />
                          <rect x="17" y="13" width={1} height={1} />
                          <rect x="18" y="13" width={1} height={1} />
                          <rect x="8" y="14" width={1} height={1} />
                          <rect x="9" y="14" width={1} height={1} />
                          <rect x="11" y="14" width={1} height={1} />
                          <rect x="12" y="14" width={1} height={1} />
                          <rect x="13" y="14" width={1} height={1} />
                          <rect x="17" y="14" width={1} height={1} />
                          <rect x="18" y="14" width={1} height={1} />
                          <rect x="20" y="14" width={1} height={1} />
                          <rect x="8" y="15" width={1} height={1} />
                          <rect x="9" y="15" width={1} height={1} />
                          <rect x="11" y="15" width={1} height={1} />
                          <rect x="12" y="15" width={1} height={1} />
                          <rect x="13" y="15" width={1} height={1} />
                          <rect x="14" y="15" width={1} height={1} />
                          <rect x="17" y="15" width={1} height={1} />
                          <rect x="18" y="15" width={1} height={1} />
                          <rect x="20" y="15" width={1} height={1} />
                          <rect x="7" y="16" width={1} height={1} />
                          <rect x="13" y="16" width={1} height={1} />
                          <rect x="14" y="16" width={1} height={1} />
                          <rect x="15" y="16" width={1} height={1} />
                          <rect x="16" y="16" width={1} height={1} />
                          <rect x="17" y="16" width={1} height={1} />
                          <rect x="18" y="16" width={1} height={1} />
                          <rect x="20" y="16" width={1} height={1} />
                          <rect x="8" y="17" width={1} height={1} />
                          <rect x="9" y="17" width={1} height={1} />
                          <rect x="10" y="17" width={1} height={1} />
                          <rect x="12" y="17" width={1} height={1} />
                          <rect x="15" y="17" width={1} height={1} />
                          <rect x="16" y="17" width={1} height={1} />
                          <rect x="17" y="17" width={1} height={1} />
                          <rect x="18" y="17" width={1} height={1} />
                          <rect x="10" y="18" width={1} height={1} />
                          <rect x="15" y="18" width={1} height={1} />
                          <rect x="18" y="18" width={1} height={1} />
                          <rect x="20" y="18" width={1} height={1} />
                          <rect x="9" y="19" width={1} height={1} />
                          <rect x="14" y="19" width={1} height={1} />
                          <rect x="15" y="19" width={1} height={1} />
                          <rect x="17" y="19" width={1} height={1} />
                          <rect x="18" y="19" width={1} height={1} />
                          <rect x="19" y="19" width={1} height={1} />
                          <rect x="10" y="20" width={1} height={1} />
                          <rect x="11" y="20" width={1} height={1} />
                          <rect x="15" y="20" width={1} height={1} />
                          <rect x="16" y="20" width={1} height={1} />
                          <rect x="18" y="20" width={1} height={1} />
                          <rect x="19" y="20" width={1} height={1} />
                          <rect x="20" y="20" width={1} height={1} />
                          <rect x="0" y="0" width={7} height={7} />
                          <rect x="1" y="1" width={5} height={5} fill="#fff" />
                          <rect x="2" y="2" width={3} height={3} />
                          <rect x="14" y="0" width={7} height={7} />
                          <rect x="15" y="1" width={5} height={5} fill="#fff" />
                          <rect x="16" y="2" width={3} height={3} />
                          <rect x="0" y="14" width={7} height={7} />
                          <rect x="1" y="15" width={5} height={5} fill="#fff" />
                          <rect x="2" y="16" width={3} height={3} />
                        </g>
                      </svg>
                      <span className="w-chip lime">Verified</span>
                    </div>
                  </div>
                  <div className="w-rows">
                    <div className="w-kv "><span>Passport ID</span><b>AGR-PP-26-00481</b></div>
                    <div className="w-kv "><span>Location</span><b>Asanita, Oyo, Nigeria</b></div>
                    <div className="w-kv "><span>Harvested</span><b>14 Sep 2026</b></div>
                    <div className="w-kv "><span>EUDR documents</span><b>Ready to download</b></div>
                  </div>
                </div>
              </div>
              <h3>Share</h3>
              <p>The season becomes a Digital Produce Passport that buyers and lenders can open and trust.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="sec" id="passport">
        <div className="wrap split">
          <div className="split__text" data-reveal="">
            <p className="eyebrow">Digital Produce Passport</p>
            <h2>Every harvest, <br />with its proof attached</h2>
            <p>At the end of the season Agrify turns a farm’s verified records into a Digital Produce Passport. Buyers and lenders open it with a link or a QR code and see where the produce was grown, how it was grown and how much was harvested.</p>
            <dl className="pass-list">
              <div>
                <dt>Origin</dt>
                <dd>Mapped plot boundary and GPS location of every field.</dd>
              </div>
              <div>
                <dt>Practices</dt>
                <dd>Season records captured by voice, photo or text.</dd>
              </div>
              <div>
                <dt>Checks</dt>
                <dd>Satellite imagery back to 2020 and field agent visits.</dd>
              </div>
              <div>
                <dt>Compliance</dt>
                <dd>EUDR due-diligence documents, ready to download.</dd>
              </div>
            </dl>
          </div>
          <div className="split__media" data-reveal="" style={{ "--d": "120ms" } as CSSProperties}>
            <div className="tile__panel pass-panel">
              <div className="w w-pass" data-live="">
                <div className="w-pass__card">
                  <small>Digital Produce Passport</small>
                  <b>Soybean · 4.6 t</b>
                  <span>2026 season · Greenfield Farms</span>
                  <div className="w-pass__q">
                    <svg className="s-qr" viewBox="-2 -2 25 25" aria-label="QR code">
                      <rect x="-2" y="-2" width={25} height={25} rx="2.5" fill="#fff" />
                      <g fill="#0d0d0d">
                        <rect x="11" y="0" width={1} height={1} />
                        <rect x="11" y="1" width={1} height={1} />
                        <rect x="7" y="2" width={1} height={1} />
                        <rect x="8" y="2" width={1} height={1} />
                        <rect x="12" y="2" width={1} height={1} />
                        <rect x="13" y="2" width={1} height={1} />
                        <rect x="7" y="3" width={1} height={1} />
                        <rect x="11" y="3" width={1} height={1} />
                        <rect x="7" y="4" width={1} height={1} />
                        <rect x="8" y="4" width={1} height={1} />
                        <rect x="11" y="4" width={1} height={1} />
                        <rect x="12" y="4" width={1} height={1} />
                        <rect x="7" y="5" width={1} height={1} />
                        <rect x="8" y="5" width={1} height={1} />
                        <rect x="10" y="5" width={1} height={1} />
                        <rect x="12" y="5" width={1} height={1} />
                        <rect x="13" y="5" width={1} height={1} />
                        <rect x="7" y="6" width={1} height={1} />
                        <rect x="10" y="6" width={1} height={1} />
                        <rect x="11" y="6" width={1} height={1} />
                        <rect x="12" y="6" width={1} height={1} />
                        <rect x="13" y="6" width={1} height={1} />
                        <rect x="0" y="7" width={1} height={1} />
                        <rect x="3" y="7" width={1} height={1} />
                        <rect x="5" y="7" width={1} height={1} />
                        <rect x="6" y="7" width={1} height={1} />
                        <rect x="8" y="7" width={1} height={1} />
                        <rect x="10" y="7" width={1} height={1} />
                        <rect x="11" y="7" width={1} height={1} />
                        <rect x="12" y="7" width={1} height={1} />
                        <rect x="13" y="7" width={1} height={1} />
                        <rect x="15" y="7" width={1} height={1} />
                        <rect x="17" y="7" width={1} height={1} />
                        <rect x="18" y="7" width={1} height={1} />
                        <rect x="20" y="7" width={1} height={1} />
                        <rect x="4" y="8" width={1} height={1} />
                        <rect x="7" y="8" width={1} height={1} />
                        <rect x="13" y="8" width={1} height={1} />
                        <rect x="14" y="8" width={1} height={1} />
                        <rect x="15" y="8" width={1} height={1} />
                        <rect x="17" y="8" width={1} height={1} />
                        <rect x="18" y="8" width={1} height={1} />
                        <rect x="19" y="8" width={1} height={1} />
                        <rect x="20" y="8" width={1} height={1} />
                        <rect x="1" y="9" width={1} height={1} />
                        <rect x="2" y="9" width={1} height={1} />
                        <rect x="5" y="9" width={1} height={1} />
                        <rect x="7" y="9" width={1} height={1} />
                        <rect x="8" y="9" width={1} height={1} />
                        <rect x="9" y="9" width={1} height={1} />
                        <rect x="12" y="9" width={1} height={1} />
                        <rect x="13" y="9" width={1} height={1} />
                        <rect x="15" y="9" width={1} height={1} />
                        <rect x="17" y="9" width={1} height={1} />
                        <rect x="1" y="10" width={1} height={1} />
                        <rect x="2" y="10" width={1} height={1} />
                        <rect x="4" y="10" width={1} height={1} />
                        <rect x="6" y="10" width={1} height={1} />
                        <rect x="11" y="10" width={1} height={1} />
                        <rect x="13" y="10" width={1} height={1} />
                        <rect x="15" y="10" width={1} height={1} />
                        <rect x="16" y="10" width={1} height={1} />
                        <rect x="18" y="10" width={1} height={1} />
                        <rect x="20" y="10" width={1} height={1} />
                        <rect x="4" y="11" width={1} height={1} />
                        <rect x="10" y="11" width={1} height={1} />
                        <rect x="11" y="11" width={1} height={1} />
                        <rect x="13" y="11" width={1} height={1} />
                        <rect x="15" y="11" width={1} height={1} />
                        <rect x="18" y="11" width={1} height={1} />
                        <rect x="1" y="12" width={1} height={1} />
                        <rect x="4" y="12" width={1} height={1} />
                        <rect x="5" y="12" width={1} height={1} />
                        <rect x="6" y="12" width={1} height={1} />
                        <rect x="11" y="12" width={1} height={1} />
                        <rect x="12" y="12" width={1} height={1} />
                        <rect x="13" y="12" width={1} height={1} />
                        <rect x="17" y="12" width={1} height={1} />
                        <rect x="19" y="12" width={1} height={1} />
                        <rect x="20" y="12" width={1} height={1} />
                        <rect x="1" y="13" width={1} height={1} />
                        <rect x="3" y="13" width={1} height={1} />
                        <rect x="5" y="13" width={1} height={1} />
                        <rect x="6" y="13" width={1} height={1} />
                        <rect x="7" y="13" width={1} height={1} />
                        <rect x="12" y="13" width={1} height={1} />
                        <rect x="13" y="13" width={1} height={1} />
                        <rect x="16" y="13" width={1} height={1} />
                        <rect x="17" y="13" width={1} height={1} />
                        <rect x="18" y="13" width={1} height={1} />
                        <rect x="8" y="14" width={1} height={1} />
                        <rect x="9" y="14" width={1} height={1} />
                        <rect x="11" y="14" width={1} height={1} />
                        <rect x="12" y="14" width={1} height={1} />
                        <rect x="13" y="14" width={1} height={1} />
                        <rect x="17" y="14" width={1} height={1} />
                        <rect x="18" y="14" width={1} height={1} />
                        <rect x="20" y="14" width={1} height={1} />
                        <rect x="8" y="15" width={1} height={1} />
                        <rect x="9" y="15" width={1} height={1} />
                        <rect x="11" y="15" width={1} height={1} />
                        <rect x="12" y="15" width={1} height={1} />
                        <rect x="13" y="15" width={1} height={1} />
                        <rect x="14" y="15" width={1} height={1} />
                        <rect x="17" y="15" width={1} height={1} />
                        <rect x="18" y="15" width={1} height={1} />
                        <rect x="20" y="15" width={1} height={1} />
                        <rect x="7" y="16" width={1} height={1} />
                        <rect x="13" y="16" width={1} height={1} />
                        <rect x="14" y="16" width={1} height={1} />
                        <rect x="15" y="16" width={1} height={1} />
                        <rect x="16" y="16" width={1} height={1} />
                        <rect x="17" y="16" width={1} height={1} />
                        <rect x="18" y="16" width={1} height={1} />
                        <rect x="20" y="16" width={1} height={1} />
                        <rect x="8" y="17" width={1} height={1} />
                        <rect x="9" y="17" width={1} height={1} />
                        <rect x="10" y="17" width={1} height={1} />
                        <rect x="12" y="17" width={1} height={1} />
                        <rect x="15" y="17" width={1} height={1} />
                        <rect x="16" y="17" width={1} height={1} />
                        <rect x="17" y="17" width={1} height={1} />
                        <rect x="18" y="17" width={1} height={1} />
                        <rect x="10" y="18" width={1} height={1} />
                        <rect x="15" y="18" width={1} height={1} />
                        <rect x="18" y="18" width={1} height={1} />
                        <rect x="20" y="18" width={1} height={1} />
                        <rect x="9" y="19" width={1} height={1} />
                        <rect x="14" y="19" width={1} height={1} />
                        <rect x="15" y="19" width={1} height={1} />
                        <rect x="17" y="19" width={1} height={1} />
                        <rect x="18" y="19" width={1} height={1} />
                        <rect x="19" y="19" width={1} height={1} />
                        <rect x="10" y="20" width={1} height={1} />
                        <rect x="11" y="20" width={1} height={1} />
                        <rect x="15" y="20" width={1} height={1} />
                        <rect x="16" y="20" width={1} height={1} />
                        <rect x="18" y="20" width={1} height={1} />
                        <rect x="19" y="20" width={1} height={1} />
                        <rect x="20" y="20" width={1} height={1} />
                        <rect x="0" y="0" width={7} height={7} />
                        <rect x="1" y="1" width={5} height={5} fill="#fff" />
                        <rect x="2" y="2" width={3} height={3} />
                        <rect x="14" y="0" width={7} height={7} />
                        <rect x="15" y="1" width={5} height={5} fill="#fff" />
                        <rect x="16" y="2" width={3} height={3} />
                        <rect x="0" y="14" width={7} height={7} />
                        <rect x="1" y="15" width={5} height={5} fill="#fff" />
                        <rect x="2" y="16" width={3} height={3} />
                      </g>
                    </svg>
                    <span className="w-chip lime">Verified</span>
                  </div>
                </div>
                <div className="w-rows">
                  <div className="w-kv "><span>Passport ID</span><b>AGR-PP-26-00481</b></div>
                  <div className="w-kv "><span>Location</span><b>Asanita, Oyo, Nigeria</b></div>
                  <div className="w-kv "><span>Harvested</span><b>14 Sep 2026</b></div>
                  <div className="w-kv "><span>EUDR documents</span><b>Ready to download</b></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec" id="apps">
        <div className="wrap">
          <div className="head" data-reveal="">
            <p className="eyebrow">Products</p>
            <h2>Built for everyone <br />who depends on agriculture</h2>
            <p>Mobile apps for the people in the field, and web workspaces for the businesses that buy from and lend to them. All of them read from the same evidence.</p>
          </div>
          <div className="apps"><Link className="app app--phone" href="/farmers" data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
  <div className="app__panel">
    <div className="ph" data-screen="f-home" role="img" aria-label="Agrify Farmer app: Home and Agrify Score">
      <div className="ph__in" aria-hidden="true">
        <div className="scr scr--farmer">
          <div className="scr__status"><span>9:41</span><i /><span className="scr__sig"><b /><b /><b /></span></div>
          <div className="scr__top">
            <svg className="s-mark" viewBox="0 0 22 22" aria-hidden="true">
              <circle cx="9" cy="12" r="6.2" fill="none" stroke="currentColor" strokeWidth="2.2" />
              <path d="M15.2 5.8v12.4" stroke="currentColor" strokeWidth="2.2" />
              <circle cx="18.6" cy="4.2" r="2.4" fill="#0CC14C" />
            </svg>
            <span>Greenfield Farms<em>FA</em></span>
          </div>
          <div className="scr__body">
            <h2 className="s-h1 s-hello">Hello, <br />Greenfield Farms</h2>
            <div className="s-card">
              <div className="s-gauge">
                <svg viewBox="0 0 200 104" aria-hidden="true">
                  <line x1="30.0" y1="96.0" x2="12.0" y2="96.0" className="on" style={{ "--k": "0" } as CSSProperties} />
                  <line x1="30.2" y1="90.5" x2="12.3" y2="89.1" className="on" style={{ "--k": "1" } as CSSProperties} />
                  <line x1="30.9" y1="85.0" x2="13.1" y2="82.2" className="on" style={{ "--k": "2" } as CSSProperties} />
                  <line x1="31.9" y1="79.7" x2="14.4" y2="75.5" className="on" style={{ "--k": "3" } as CSSProperties} />
                  <line x1="33.4" y1="74.4" x2="16.3" y2="68.8" className="on" style={{ "--k": "4" } as CSSProperties} />
                  <line x1="35.3" y1="69.2" x2="18.7" y2="62.3" className="on" style={{ "--k": "5" } as CSSProperties} />
                  <line x1="37.6" y1="64.2" x2="21.6" y2="56.0" className="on" style={{ "--k": "6" } as CSSProperties} />
                  <line x1="40.3" y1="59.4" x2="25.0" y2="50.0" className="on" style={{ "--k": "7" } as CSSProperties} />
                  <line x1="43.4" y1="54.9" x2="28.8" y2="44.3" className="on" style={{ "--k": "8" } as CSSProperties} />
                  <line x1="46.8" y1="50.5" x2="33.1" y2="38.8" className="on" style={{ "--k": "9" } as CSSProperties} />
                  <line x1="50.5" y1="46.5" x2="37.8" y2="33.8" className="on" style={{ "--k": "10" } as CSSProperties} />
                  <line x1="54.5" y1="42.8" x2="42.8" y2="29.1" className="on" style={{ "--k": "11" } as CSSProperties} />
                  <line x1="58.9" y1="39.4" x2="48.3" y2="24.8" className="on" style={{ "--k": "12" } as CSSProperties} />
                  <line x1="63.4" y1="36.3" x2="54.0" y2="21.0" className="on" style={{ "--k": "13" } as CSSProperties} />
                  <line x1="68.2" y1="33.6" x2="60.0" y2="17.6" className="on" style={{ "--k": "14" } as CSSProperties} />
                  <line x1="73.2" y1="31.3" x2="66.3" y2="14.7" className="on" style={{ "--k": "15" } as CSSProperties} />
                  <line x1="78.4" y1="29.4" x2="72.8" y2="12.3" className="on" style={{ "--k": "16" } as CSSProperties} />
                  <line x1="83.7" y1="27.9" x2="79.5" y2="10.4" className="on" style={{ "--k": "17" } as CSSProperties} />
                  <line x1="89.0" y1="26.9" x2="86.2" y2="9.1" className="on" style={{ "--k": "18" } as CSSProperties} />
                  <line x1="94.5" y1="26.2" x2="93.1" y2="8.3" className="on" style={{ "--k": "19" } as CSSProperties} />
                  <line x1="100.0" y1="26.0" x2="100.0" y2="8.0" className="on" style={{ "--k": "20" } as CSSProperties} />
                  <line x1="105.5" y1="26.2" x2="106.9" y2="8.3" className="on" style={{ "--k": "21" } as CSSProperties} />
                  <line x1="111.0" y1="26.9" x2="113.8" y2="9.1" className="on" style={{ "--k": "22" } as CSSProperties} />
                  <line x1="116.3" y1="27.9" x2="120.5" y2="10.4" className="on" style={{ "--k": "23" } as CSSProperties} />
                  <line x1="121.6" y1="29.4" x2="127.2" y2="12.3" className="on" style={{ "--k": "24" } as CSSProperties} />
                  <line x1="126.8" y1="31.3" x2="133.7" y2="14.7" className="on" style={{ "--k": "25" } as CSSProperties} />
                  <line x1="131.8" y1="33.6" x2="140.0" y2="17.6" className="on" style={{ "--k": "26" } as CSSProperties} />
                  <line x1="136.6" y1="36.3" x2="146.0" y2="21.0" className="on" style={{ "--k": "27" } as CSSProperties} />
                  <line x1="141.1" y1="39.4" x2="151.7" y2="24.8" className="" style={{ "--k": "28" } as CSSProperties} />
                  <line x1="145.5" y1="42.8" x2="157.2" y2="29.1" className="" style={{ "--k": "29" } as CSSProperties} />
                  <line x1="149.5" y1="46.5" x2="162.2" y2="33.8" className="" style={{ "--k": "30" } as CSSProperties} />
                  <line x1="153.2" y1="50.5" x2="166.9" y2="38.8" className="" style={{ "--k": "31" } as CSSProperties} />
                  <line x1="156.6" y1="54.9" x2="171.2" y2="44.3" className="" style={{ "--k": "32" } as CSSProperties} />
                  <line x1="159.7" y1="59.4" x2="175.0" y2="50.0" className="" style={{ "--k": "33" } as CSSProperties} />
                  <line x1="162.4" y1="64.2" x2="178.4" y2="56.0" className="" style={{ "--k": "34" } as CSSProperties} />
                  <line x1="164.7" y1="69.2" x2="181.3" y2="62.3" className="" style={{ "--k": "35" } as CSSProperties} />
                  <line x1="166.6" y1="74.4" x2="183.7" y2="68.8" className="" style={{ "--k": "36" } as CSSProperties} />
                  <line x1="168.1" y1="79.7" x2="185.6" y2="75.5" className="" style={{ "--k": "37" } as CSSProperties} />
                  <line x1="169.1" y1="85.0" x2="186.9" y2="82.2" className="" style={{ "--k": "38" } as CSSProperties} />
                  <line x1="169.8" y1="90.5" x2="187.7" y2="89.1" className="" style={{ "--k": "39" } as CSSProperties} />
                  <line x1="170.0" y1="96.0" x2="188.0" y2="96.0" className="" style={{ "--k": "40" } as CSSProperties} />
                </svg>
                <b>68</b>
                <span>Agrify Score</span>
              </div>
              <div className="s-line"><b className="s-h3">Good progress</b><span className="s-chip orange">7 points to strong</span></div>
              <p className="s-sub">Improve your score by recording your farming activities through the season.</p>
              <span className="s-link">
                See what improves it{" "}
                <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </div>
            <div className="s-card"><span className="s-label">Collective</span><b className="s-h3">Farming independently</b><span className="s-btn s-btn--q">Join a collective</span></div>
          </div>
          <div className="scr__tabs n4"><span className="on">
  <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
    <path d="M2.5 7 8 2.5 13.5 7v6.5h-11z" />
    <path d="M6.5 13.5v-4h3v4" />
  </svg>
  <b>Home</b>
</span><span className="">
  <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
    <path d="M6 4h8M6 8h8M6 12h8" />
    <circle cx="2.8" cy="4" r=".9" />
    <circle cx="2.8" cy="8" r=".9" />
    <circle cx="2.8" cy="12" r=".9" />
  </svg>
  <b>Farm</b>
</span><span className="">
  <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
    <rect x="2" y="5" width={12} height="8.5" rx="1.5" />
    <path d="M5.5 5V3.5h5V5M2 8.5h12" />
  </svg>
  <b>Market</b>
</span><span className="">
  <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
    <rect x="2" y="4" width={12} height={9} rx="1.5" />
    <path d="M10.5 8.5H12" />
  </svg>
  <b>Wallet</b>
</span></div>
        </div>
      </div>
    </div>
  </div>
  <h3>Farm management software</h3>
  <p>Tailored to every kind of farm, from smallholders and cooperatives to aggregators and large commercial farms.</p>
  <span className="more">
    Learn more{" "}
    <svg className="arr" viewBox="0 0 11 10" aria-hidden="true">
      <path d="M0 5h10M6 1l4 4-4 4" />
    </svg>
  </span>
</Link><Link className="app app--phone" href="/field-agents" data-reveal="" style={{ "--d": "80ms" } as CSSProperties}>
  <div className="app__panel">
    <div className="ph" data-screen="a-farmer" role="img" aria-label="Agrify Field agent app: Farmer profile">
      <div className="ph__in" aria-hidden="true">
        <div className="scr scr--agent">
          <div className="scr__status"><span>9:41</span><i /><span className="scr__sig"><b /><b /><b /></span></div>
          <div className="scr__top">
            <svg className="s-mark" viewBox="0 0 22 22" aria-hidden="true">
              <circle cx="9" cy="12" r="6.2" fill="none" stroke="currentColor" strokeWidth="2.2" />
              <path d="M15.2 5.8v12.4" stroke="currentColor" strokeWidth="2.2" />
              <circle cx="18.6" cy="4.2" r="2.4" fill="#0CC14C" />
            </svg>
            <span>Tunde<em>TA</em></span>
          </div>
          <div className="scr__body">
            <div className="s-back">‹ Farmers</div>
            <h2 className="s-h1">Femi Adewale</h2>
            <p className="s-sub">Greenfield Farms · Asanita, Oyo State</p>
            <div className="s-line"><span className="s-btn s-btn--grey">Log a visit</span><span className="s-btn s-btn--q">Edit profile</span></div>
            <div className="s-card">
              <b className="s-h3">Their farm today</b>
              <p className="s-sub">What Agrify AI understood from the answers.</p>
              <div className="s-grid2 s-grid2--in">
                <div className="s-stat"><span className="s-label">Crop</span><b>Soybean</b></div>
                <div className="s-stat"><span className="s-label">Last harvest</span><b>1.4 t / ha</b></div>
                <div className="s-stat"><span className="s-label">Target</span><b>2 t / ha</b></div>
                <div className="s-stat"><span className="s-label">Farm size</span><b>2.3 ha</b></div>
                <div className="s-stat"><span className="s-label">Practices</span><b>Conventional</b></div>
                <div className="s-stat"><span className="s-label">Farm score</span><b>6.8 / 10</b></div>
              </div>
            </div>
            <div className="s-block lav s-block--note">
              <small>Agrify AI recommends</small>
              <p>Focus on soil health, record farm inputs and improve planting records this season.</p>
            </div>
          </div>
          <div className="scr__tabs n4"><span className="">
  <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
    <path d="M2.5 7 8 2.5 13.5 7v6.5h-11z" />
    <path d="M6.5 13.5v-4h3v4" />
  </svg>
  <b>Home</b>
</span><span className="on">
  <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
    <circle cx="6" cy="6" r="2.2" />
    <path d="M2 13c.4-2.2 2-3.4 4-3.4s3.6 1.2 4 3.4" />
    <path d="M10.5 4.2a2.2 2.2 0 0 1 0 4M12 10c1 .5 1.7 1.5 2 3" />
  </svg>
  <b>Farmers</b>
</span><span className="">
  <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 14s4.5-4 4.5-7.5a4.5 4.5 0 0 0-9 0C3.5 10 8 14 8 14z" />
    <circle cx="8" cy="6.5" r="1.6" />
  </svg>
  <b>Visits</b>
</span><span className="">
  <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
    <path d="M2 5h6.5M12.5 5H14M2 11h1.5M7.5 11H14" />
    <circle cx="10.5" cy="5" r="1.6" />
    <circle cx="5.5" cy="11" r="1.6" />
  </svg>
  <b>Settings</b>
</span></div>
        </div>
      </div>
    </div>
  </div>
  <h3>Field agent app</h3>
  <p>Verify farm evidence on the ground and help farmers improve.</p>
  <span className="more">
    Learn more{" "}
    <svg className="arr" viewBox="0 0 11 10" aria-hidden="true">
      <path d="M0 5h10M6 1l4 4-4 4" />
    </svg>
  </span>
</Link><Link className="app app--web" href="/buyers" data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
  <div className="app__panel">
    <div className="shell " data-live="">
      <div className="shell__head">
        <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2.5 6.5h11l-1.2 6.5H3.7z" />
          <path d="M5.5 6.5 8 3l2.5 3.5" />
        </svg>
        <span>Traced lot</span>
      </div>
      <div className="shell__card">
        <div className="shell__title"><span className="w-tag">LOT-2207</span><b>Yellow maize · 2 t</b></div>
        <p className="shell__desc">Iseyin Grain Growers · Oyo</p>
        <div className="shell__rows">
          <div className="shell__row" style={{ "--k": "0" } as CSSProperties}><span>Origin plots</span><b>3 mapped</b></div>
          <div className="shell__row" style={{ "--k": "1" } as CSSProperties}><span>Satellite check</span><b>No forest loss since 2020</b></div>
          <div className="shell__row" style={{ "--k": "2" } as CSSProperties}><span>Season records</span><b>14 entries</b></div>
          <div className="shell__row" style={{ "--k": "3" } as CSSProperties}><span>EUDR statement</span><b>Ready</b></div>
        </div>
      </div>
      <span className="shell__btn">Download EUDR pack</span>
    </div>
  </div>
  <h3>Sourcing intelligence</h3>
  <p>Verified suppliers, sourcing requests and plot-level traceability for buyers.</p>
  <span className="more">
    Learn more{" "}
    <svg className="arr" viewBox="0 0 11 10" aria-hidden="true">
      <path d="M0 5h10M6 1l4 4-4 4" />
    </svg>
  </span>
</Link><Link className="app app--web" href="/financiers" data-reveal="" style={{ "--d": "80ms" } as CSSProperties}>
  <div className="app__panel">
    <div className="shell " data-live="">
      <div className="shell__head">
        <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 4.5h4l1.5 1.5H14v7H2z" />
        </svg>
        <span>Application</span>
      </div>
      <div className="shell__card">
        <div className="shell__title"><span className="w-tag">APP-118</span><b>Iseyin Grain Growers</b></div>
        <p className="shell__desc">Cooperative · 86 members · soybean and maize</p>
        <div className="shell__rows">
          <div className="shell__row" style={{ "--k": "0" } as CSSProperties}><span>Evidence readiness</span><b>68%</b></div>
          <div className="shell__row" style={{ "--k": "1" } as CSSProperties}><span>Area mapped</span><b>212 ha</b></div>
          <div className="shell__row" style={{ "--k": "2" } as CSSProperties}><span>Expected harvest</span><b>260–290 t</b></div>
          <div className="shell__row" style={{ "--k": "3" } as CSSProperties}><span>Field visit</span><b>Complete</b></div>
        </div>
      </div>
      <span className="shell__btn">Review the evidence</span>
    </div>
  </div>
  <h3>Financier workspace</h3>
  <p>Evaluate agricultural opportunities using verified evidence.</p>
  <span className="more">
    Learn more{" "}
    <svg className="arr" viewBox="0 0 11 10" aria-hidden="true">
      <path d="M0 5h10M6 1l4 4-4 4" />
    </svg>
  </span>
</Link></div>
        </div>
      </section>
      <section className="sec" id="why">
        <div className="wrap split">
          <div className="split__text" data-reveal="">
            <p className="eyebrow">Why now</p>
            <h2>The world needs better evidence of how agriculture works</h2>
            <p>Expectations are rising on every side: responsible sourcing, access to agricultural finance and environmental accountability. 1 in 2 US consumers want to know where their food comes from and how it was farmed, and new rules are turning that proof into a requirement.</p>
          </div>
          <div className="split__media" data-reveal="" style={{ "--d": "120ms" } as CSSProperties}>
            <div className="media media--w " data-regs="">
              <div className="fig"><span>EU 2024</span><b>Pesticide limits</b></div>
              <div className="fig on"><span>30 December 2026</span><b>EUDR</b></div>
              <div className="fig"><span>14 December 2027</span><b>Forced labour ban</b></div>
              <div className="fig"><span>26 July 2029</span><b>CSDDD</b></div>
            </div>
          </div>
        </div>
      </section>
      <section className="band" id="technology">
        <div className="wrap">
          <div className="head head--wide" data-reveal="">
            <p className="eyebrow">Under the hood</p>
            <h2>Four ways of collecting evidence. <br />One verified record for every farm.</h2>
            <p>Every record is built from four independent sources, so no single claim has to be taken on trust.</p>
          </div>
          <div className="sources">
            <article className="source" data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
              <div className="source__art">
                <svg viewBox="0 0 400 200" className="art art--ai" aria-hidden="true">
                  <g className="bars">
                    <line x1="36" x2="36" y1="93.0" y2="107.0" style={{ "--k": "0" } as CSSProperties} />
                    <line x1="43" x2="43" y1="66.0" y2="134.0" style={{ "--k": "1" } as CSSProperties} />
                    <line x1="50" x2="50" y1="78.6" y2="121.4" style={{ "--k": "2" } as CSSProperties} />
                    <line x1="57" x2="57" y1="73.7" y2="126.3" style={{ "--k": "3" } as CSSProperties} />
                    <line x1="64" x2="64" y1="68.3" y2="131.7" style={{ "--k": "4" } as CSSProperties} />
                    <line x1="71" x2="71" y1="87.0" y2="113.0" style={{ "--k": "5" } as CSSProperties} />
                    <line x1="78" x2="78" y1="65.0" y2="135.0" style={{ "--k": "6" } as CSSProperties} />
                    <line x1="85" x2="85" y1="84.1" y2="115.9" style={{ "--k": "7" } as CSSProperties} />
                    <line x1="92" x2="92" y1="69.8" y2="130.2" style={{ "--k": "8" } as CSSProperties} />
                    <line x1="99" x2="99" y1="71.7" y2="128.3" style={{ "--k": "9" } as CSSProperties} />
                    <line x1="106" x2="106" y1="81.2" y2="118.8" style={{ "--k": "10" } as CSSProperties} />
                    <line x1="113" x2="113" y1="65.4" y2="134.6" style={{ "--k": "11" } as CSSProperties} />
                    <line x1="120" x2="120" y1="90.0" y2="110.0" style={{ "--k": "12" } as CSSProperties} />
                    <line x1="127" x2="127" y1="67.0" y2="133.0" style={{ "--k": "13" } as CSSProperties} />
                    <line x1="134" x2="134" y1="76.1" y2="123.9" style={{ "--k": "14" } as CSSProperties} />
                  </g>
                  <path className="wire" d="M146 100h34M232 100h34" />
                  <g className="core">
                    <circle cx="206" cy="100" r="26" />
                    <circle cx="206" cy="100" r="14" />
                    <circle className="dot" cx="232.0" cy="100.0" r="2.2" />
                    <circle className="dot" cx="224.4" cy="118.4" r="2.2" />
                    <circle className="dot" cx="206.0" cy="126.0" r="2.2" />
                    <circle className="dot" cx="187.6" cy="118.4" r="2.2" />
                    <circle className="dot" cx="180.0" cy="100.0" r="2.2" />
                    <circle className="dot" cx="187.6" cy="81.6" r="2.2" />
                    <circle className="dot" cx="206.0" cy="74.0" r="2.2" />
                    <circle className="dot" cx="224.4" cy="81.6" r="2.2" />
                    <circle className="sun" cx="206" cy="100" r="4" />
                  </g>
                  <g className="rec">
                    <rect x="270" y="56" width={96} height={88} rx="6" />
                    <path className="l" style={{ "--k": "0" } as CSSProperties} d="M282 72h22" />
                    <path className="v" style={{ "--k": "0" } as CSSProperties} d="M312 72h40" />
                    <path className="l" style={{ "--k": "1" } as CSSProperties} d="M282 86h22" />
                    <path className="v" style={{ "--k": "1" } as CSSProperties} d="M312 86h28" />
                    <path className="l" style={{ "--k": "2" } as CSSProperties} d="M282 100h22" />
                    <path className="v" style={{ "--k": "2" } as CSSProperties} d="M312 100h42" />
                    <path className="l" style={{ "--k": "3" } as CSSProperties} d="M282 114h22" />
                    <path className="v" style={{ "--k": "3" } as CSSProperties} d="M312 114h32" />
                    <path className="l" style={{ "--k": "4" } as CSSProperties} d="M282 128h22" />
                    <path className="v" style={{ "--k": "4" } as CSSProperties} d="M312 128h36" />
                  </g>
                </svg>
              </div>
              <div className="source__text">
                <span className="chip">AI</span>
                <h3>Captures and structures</h3>
                <p>Farmers speak, type or photograph what happened on the farm, in their own language. Agrify’s AI listens, understands and turns it into a structured record: what was planted, what was applied, where and when.</p>
                <div className="chips"><span className="chip">Voice</span><span className="chip">Photos</span><span className="chip">Text</span><span className="chip">Structured records</span></div>
              </div>
            </article>
            <article className="source" data-reveal="" style={{ "--d": "100ms" } as CSSProperties}>
              <div className="source__art">
                <svg viewBox="0 0 400 200" className="art art--sat" aria-hidden="true">
                  <ellipse className="orbit" cx="200" cy="64" rx="150" ry="34" />
                  <g className="plots">
                    <path className="" d="M82 128h42l-6 22h-42z" />
                    <path className="" d="M132 128h42l-6 22h-42z" />
                    <path className="" d="M182 128h42l-6 22h-42z" />
                    <path className="" d="M232 128h42l-6 22h-42z" />
                    <path className="" d="M282 128h42l-6 22h-42z" />
                    <path className="" d="M68 156h42l-6 22h-42z" />
                    <path className="" d="M118 156h42l-6 22h-42z" />
                    <path className="hit" d="M168 156h42l-6 22h-42z" />
                    <path className="" d="M218 156h42l-6 22h-42z" />
                    <path className="" d="M268 156h42l-6 22h-42z" />
                  </g>
                  <g className="craft">
                    <path className="beam" d="M0 6-26 96h52z" />
                    <rect x="-7" y="-6" width={14} height={12} rx="2" />
                    <path d="M-26-3h16v6h-16zM10-3h16v6H10z" />
                  </g>
                </svg>
              </div>
              <div className="source__text">
                <span className="chip">Satellites</span>
                <h3>Assesses the land</h3>
                <p>Every plot is mapped and watched from orbit. Satellite imagery is compared over time to check land use and confirm no forest was cleared, all the way back to 2020.</p>
                <div className="chips"><span className="chip">Plot mapping</span><span className="chip">Land-use history</span><span className="chip">Deforestation checks</span></div>
              </div>
            </article>
            <article className="source" data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
              <div className="source__art">
                <svg viewBox="0 0 400 200" className="art art--agent" aria-hidden="true">
                  <g className="plots">
                    <path d="M60 50 150 38 156 96 70 108z" />
                    <path d="M162 37 250 30 252 90 168 95z" />
                    <path d="M262 30 340 40 332 96 264 90z" />
                    <path d="M72 120 156 108 160 160 84 170z" />
                    <path className="hit" d="M170 107 252 102 254 156 172 160z" />
                    <path d="M264 102 330 108 322 158 266 156z" />
                  </g>
                  <path className="route" d="M52 176c40-6 62-20 84-40s40-22 74-8" />
                  <circle className="start" cx="52" cy="176" r="4" />
                  <g className="pin">
                    <circle cx="212" cy="130" r="12" />
                    <circle className="core" cx="212" cy="130" r="4" />
                  </g>
                  <g className="tag">
                    <rect x="262" y="52" width={78} height={24} rx="4" />
                    <path d="m272 64 3.5 3.5 6.5-7" />
                    <text x="288" y="68">Verified</text>
                  </g>
                </svg>
              </div>
              <div className="source__text">
                <span className="chip">Field agents</span>
                <h3>Verifies on the ground</h3>
                <p>Trained local agents visit farms in person, guided to the plots that need a closer look. They confirm what remote sensing can’t see and add photo evidence to the record.</p>
                <div className="chips"><span className="chip">In-person visits</span><span className="chip">Photo evidence</span><span className="chip">Flagged-plot checks</span></div>
              </div>
            </article>
            <article className="source" data-reveal="" style={{ "--d": "100ms" } as CSSProperties}>
              <div className="source__art">
                <svg viewBox="0 0 400 200" className="art art--chain" aria-hidden="true">
                  <path className="links" d="M96 122 116 112M186 100l20-10M276 78l20-10" />
                  <g className="cube c1" transform="translate(44 104)">
                    <path d="M0 12 26 0l26 12v26L26 50 0 38z" />
                    <path d="M0 12l26 12 26-12M26 24v26" />
                  </g>
                  <g className="cube c2" transform="translate(134 82)">
                    <path d="M0 12 26 0l26 12v26L26 50 0 38z" />
                    <path d="M0 12l26 12 26-12M26 24v26" />
                  </g>
                  <g className="cube c3" transform="translate(224 60)">
                    <path d="M0 12 26 0l26 12v26L26 50 0 38z" />
                    <path d="M0 12l26 12 26-12M26 24v26" />
                  </g>
                  <g className="cube c4 hit" transform="translate(314 38)">
                    <path d="M0 12 26 0l26 12v26L26 50 0 38z" />
                    <path d="M0 12l26 12 26-12M26 24v26" />
                  </g>
                  <g className="lock" transform="translate(340 6)">
                    <rect x="-9" y="8" width={18} height={14} rx="3" />
                    <path d="M-5 8V4a5 5 0 0 1 10 0v4" />
                  </g>
                </svg>
              </div>
              <div className="source__text">
                <span className="chip">Blockchain</span>
                <h3>Protects the record</h3>
                <p>Each verified record is anchored on a ledger, linked to the one before it. Nothing can be quietly changed later, so every claim has a history you can check.</p>
                <div className="chips"><span className="chip">Anchored on the XRP Ledger</span><span className="chip">Tamper-evident history</span></div>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="sec sec--center cta" id="contact">
        <div className="wrap" data-reveal="">
          <h2>Put trusted agricultural evidence <br />to work</h2>
          <div className="actions actions--center"><a className="btn" href={demoLink}>Request a demo</a></div>
        </div>
      </section>
    </main>
  );
}
