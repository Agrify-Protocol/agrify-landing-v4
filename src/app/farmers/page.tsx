import { emailLink } from "@/components/marketing/links";
import { ProductHero } from "@/components/marketing/ProductHero";
import type { CSSProperties } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agrify farm management software — Farm better, prove it, earn more",
  description: "Record the season by voice, photo or text and turn it into evidence buyers and lenders trust.",
  openGraph: { images: ["/marketing/hero/farmers.webp"] },
};

export default function FarmersPage() {
  return (
    <main id="main" tabIndex={-1}>
      <ProductHero
        image="/marketing/hero/farmers.webp"
        label="Farm management software"
        title={<>Farm better. <br />Prove it. Earn more.</>}
        description="Farm management software for every kind of farm, from smallholders and cooperatives to aggregators and large commercial farms. Record the season by voice, photo or text and turn it into evidence buyers and lenders trust."
        action={{ href: emailLink("Join Agrify"), label: "Join free" }}
      />
      <section className="gains-sec">
        <div className="wrap gains">
          <article data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
            <h3>Farm better</h3>
            <p>Simple tasks for every stage of the season, and advice on what to improve next.</p>
          </article>
          <article data-reveal="" style={{ "--d": "80ms" } as CSSProperties}>
            <h3>Sell verified produce</h3>
            <p>Respond to buyer requests for your crop and sell with evidence at a fairer price.</p>
          </article>
          <article data-reveal="" style={{ "--d": "160ms" } as CSSProperties}>
            <h3>Access finance</h3>
            <p>Lenders can finally see your farm, so you can apply with evidence.</p>
          </article>
        </div>
      </section>
      <section className="sec" id="how">
        <div className="wrap">
          <div className="head" data-reveal="">
            <h2>How Agrify works for you</h2>
            <p>Four steps from your field to better buyers and finance.</p>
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
              <h3>Record as you farm</h3>
              <p>Pick what you farm, then answer simple tasks by voice, photo or text.</p>
            </article>
            <article className="tile" data-reveal="" style={{ "--d": "90ms" } as CSSProperties}>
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
              <h3>Get verified</h3>
              <p>We check your plot with satellite data and field visits.</p>
            </article>
            <article className="tile" data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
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
              <h3>Get your passport</h3>
              <p>Your season becomes a Digital Produce Passport that buyers and lenders can trust.</p>
            </article>
            <article className="tile" data-reveal="" style={{ "--d": "90ms" } as CSSProperties}>
              <div className="tile__panel">
                <div className="w w-opps" data-live="">
                  <div className="w-top"><b>Matched to your farm</b><span className="w-chip ">3 new</span></div>
                  <div className="w-opp o1">
                    <span className="w-av">SI</span>
                    <div><b>Oyo Soybean Pre-Financing 2027</b><small>Stanbic IBTC · per applicant</small></div>
                    <strong>$20k – $150k</strong>
                    <span className="w-chip lime">You qualify</span>
                  </div>
                  <div className="w-opp o2">
                    <span className="w-av">HM</span>
                    <div><b>Grade 1 soybean for Ibadan mill</b><small>Harvest Mills · pickup from Asanita store</small></div>
                    <strong>75 t</strong>
                    <span className="w-chip orange">Negotiating</span>
                  </div>
                  <div className="w-opp o3">
                    <span className="w-av">NC</span>
                    <div><b>Sesame seed for export</b><small>Northline · paid within 3 days of weighing</small></div>
                    <strong>40 t</strong>
                    <span className="w-chip ">New</span>
                  </div>
                </div>
              </div>
              <h3>Sell and access finance</h3>
              <p>Respond to buyer requests and financing offers. Buyer payments are held in escrow until delivery.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="head" data-reveal="">
            <h2>Tailored to the way <br />you farm</h2>
          </div>
          <div className="gains gains--cards">
            <article data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
              <h3>Smallholders</h3>
              <p>Record by voice in your own language, on any phone. Free to join.</p>
            </article>
            <article data-reveal="" style={{ "--d": "70ms" } as CSSProperties}>
              <h3>Cooperatives and aggregators</h3>
              <p>See every member’s records in one place and sell verified volume together.</p>
            </article>
            <article data-reveal="" style={{ "--d": "140ms" } as CSSProperties}>
              <h3>Large farms</h3>
              <p>Manage many plots, teams and seasons, with records ready for buyers and auditors.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="sec" id="aggregators">
        <div className="wrap split">
          <div className="split__text" data-reveal="">
            <h2>Every member’s harvest, in one view</h2>
            <p>Your members record in the app. You see the whole collective: who is verified, what is missing and how much verified volume you can sell.</p>
          </div>
          <div className="split__media" data-reveal="" style={{ "--d": "120ms" } as CSSProperties}>
            <div className="media media--w " data-regs="">
              <p className="media__t">Asanita Soybean Project</p>
              <div className="fig"><span>Members</span><b>128</b></div>
              <div className="fig on"><span>Verified volume</span><b>86.2 t</b></div>
              <div className="fig"><span>Passports issued</span><b>41</b></div>
              <div className="fig"><span>Records missing</span><b>7 members</b></div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap split">
          <div className="split__text" data-reveal="">
            <h2>Buyers come to you</h2>
            <p>Buyers post what they need on Agrify. Requests that match your crop and area reach you, and your passport shows them what you grew.</p>
          </div>
          <div className="split__media" data-reveal="" style={{ "--d": "120ms" } as CSSProperties}>
            <div className="media media--w " data-regs="">
              <p className="media__t">Requests for your crops</p>
              <div className="fig on"><span>Soybean · 5 t · Ibadan</span><b>Due 30 Jun</b></div>
              <div className="fig"><span>Yellow maize · 2 t · Oyo</span><b>Due 12 Jul</b></div>
              <div className="fig"><span>Sorghum · 8 t · Kaduna</span><b>Due 2 Aug</b></div>
              <div className="fig"><span>Cassava · 20 t · Ogun</span><b>Due 18 Aug</b></div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="head" data-reveal="">
            <h2>Crops, livestock, <br />poultry or fish</h2>
            <p>Pick what you farm when you sign up. Your tasks, records and passport follow its stages.</p>
          </div>
          <div className="kinds">
            <article className="kind" data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
              <div className="kind__flow">
                <span className="w-chip">Planting</span>
                <svg className="chev" viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M3.5 1.5 7 5l-3.5 3.5" />
                </svg>
                <span className="w-chip lime">Growing</span>
                <svg className="chev" viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M3.5 1.5 7 5l-3.5 3.5" />
                </svg>
                <span className="w-chip">Harvesting</span>
              </div>
              <h3>Crops</h3>
              <p>Grains, legumes, vegetables and tree crops</p>
            </article>
            <article className="kind" data-reveal="" style={{ "--d": "70ms" } as CSSProperties}>
              <div className="kind__flow">
                <span className="w-chip">Breeding</span>
                <svg className="chev" viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M3.5 1.5 7 5l-3.5 3.5" />
                </svg>
                <span className="w-chip lime">Rearing</span>
                <svg className="chev" viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M3.5 1.5 7 5l-3.5 3.5" />
                </svg>
                <span className="w-chip">Sale</span>
              </div>
              <h3>Livestock</h3>
              <p>Cattle, goats, sheep and pigs</p>
            </article>
            <article className="kind" data-reveal="" style={{ "--d": "140ms" } as CSSProperties}>
              <div className="kind__flow">
                <span className="w-chip">Stocking</span>
                <svg className="chev" viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M3.5 1.5 7 5l-3.5 3.5" />
                </svg>
                <span className="w-chip lime">Rearing</span>
                <svg className="chev" viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M3.5 1.5 7 5l-3.5 3.5" />
                </svg>
                <span className="w-chip">Sale</span>
              </div>
              <h3>Poultry</h3>
              <p>Broilers, layers and eggs</p>
            </article>
            <article className="kind" data-reveal="" style={{ "--d": "210ms" } as CSSProperties}>
              <div className="kind__flow">
                <span className="w-chip">Stocking</span>
                <svg className="chev" viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M3.5 1.5 7 5l-3.5 3.5" />
                </svg>
                <span className="w-chip lime">Grow-out</span>
                <svg className="chev" viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M3.5 1.5 7 5l-3.5 3.5" />
                </svg>
                <span className="w-chip">Harvesting</span>
              </div>
              <h3>Fish</h3>
              <p>Catfish, tilapia and other fish ponds</p>
            </article>
          </div>
        </div>
      </section>
      <section className="sec sec--center cta" id="contact">
        <div className="wrap" data-reveal="">
          <h2>Ready to prove your harvest?</h2>
          <div className="actions actions--center"><a className="btn" href={emailLink("Join Agrify")}>Join Agrify for free</a></div>
        </div>
      </section>
    </main>
  );
}
