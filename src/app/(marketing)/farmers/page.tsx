import { ProducePassportCover } from "@/components/marketing/ProducePassportCover";
import { VoiceWaveform } from "@/components/marketing/VoiceWaveform";
import { roleDestinations } from "@/components/marketing/links";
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
        title={<>Farm better. <br />Prove it. Earn more.</>}
        description="Farm management software for every kind of farm, from smallholders and cooperatives to aggregators and large commercial farms. Record the season by voice, photo or text and turn it into evidence buyers and lenders trust."
        action={{ href: roleDestinations.farmer, label: "Join free" }}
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
                    <VoiceWaveform />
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
                  <ProducePassportCover />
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
          <div className="actions actions--center"><a className="btn" href={roleDestinations.farmer}>Join Agrify for free</a></div>
        </div>
      </section>
    </main>
  );
}
