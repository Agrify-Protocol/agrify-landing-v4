import { VisitPhotos } from "@/components/marketing/VisitPhotos";
import { roleDestinations } from "@/components/marketing/links";
import { ProductHero } from "@/components/marketing/ProductHero";
import type { CSSProperties } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agrify for field agents — Be the trusted eyes on the ground",
  description: "Register farmers, walk boundaries and carry out the checks buyers and lenders ask for.",
  openGraph: { images: ["/marketing/hero/field-agents.webp"] },
};

export default function FieldAgentsPage() {
  return (
    <main id="main" tabIndex={-1}>
      <ProductHero
        image="/marketing/hero/field-agents.webp"
        title={<>Be the trusted eyes <br />on the ground</>}
        description="Register farmers, walk boundaries and carry out the checks buyers and lenders ask for."
        action={{ href: roleDestinations.fieldAgent, label: "Apply now", opensEmail: true }}
      />
      <section className="gains-sec" aria-labelledby="gains-heading">
        <h2 className="visually-hidden" id="gains-heading">What you get with Agrify</h2>
        <div className="wrap gains">
          <article data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
            <h3>Work with structure</h3>
            <p>Know which farms to visit next and which checks each one needs.</p>
          </article>
          <article data-reveal="" style={{ "--d": "80ms" } as CSSProperties}>
            <h3>Put local knowledge to work</h3>
            <p>What you see on the ground becomes evidence buyers and lenders rely on.</p>
          </article>
          <article data-reveal="" style={{ "--d": "160ms" } as CSSProperties}>
            <h3>Train with us</h3>
            <p>We train you on the app before your first visit, and you start with a team lead.</p>
          </article>
        </div>
      </section>
      <section className="sec" id="how">
        <div className="wrap">
          <div className="head" data-reveal="">
            <h2>What a field agent does</h2>
            <p>Everything happens in the Field Agent app.</p>
          </div>
          <div className="tiles tiles--2">
            <article className="tile" data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
              <div className="tile__panel tile__panel--phone">
                <div className="ph" data-screen="a-home" role="img" aria-label="Agrify Field agent app: Field agent home">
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
                        <h2 className="s-h1">Hello, Tunde</h2>
                        <div className="s-line s-switch"><span>Asanita Soybean Project</span><span className="s-chip ">Switch</span></div>
                        <div className="s-card">
                          <b className="s-h3">Add a farmer</b>
                          <p className="s-sub">Enter their phone number. You will set up their farm together.</p>
                          <div className="s-input"><span>+234</span><i>Farmer’s phone number</i></div>
                          <span className="s-btn">Add farmer</span>
                        </div>
                        <div className="s-grid2">
                          <div className="s-stat"><span className="s-label">Farmers in this collective</span><b>128</b></div>
                          <div className="s-stat"><span className="s-label">Set-up incomplete</span><b>7</b></div>
                        </div>
                        <div className="s-card">
                          <div className="s-line"><b className="s-h3">Visits this week</b><span className="s-label">3 of 5</span></div>
                          <div className="s-bar"><i style={{ "width": "60%" } as CSSProperties} /></div>
                          <div className="s-task on "><i>
  <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
    <path d="m3.5 8.2 3 3 6-6.4" />
  </svg>
</i><span>Femi Adewale · boundary walk</span></div>
                          <div className="s-task  "><i>
  <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
    <path d="m3.5 8.2 3 3 6-6.4" />
  </svg>
</i><span>Musa Ibrahim · step 4</span></div>
                        </div>
                      </div>
                      <div className="scr__tabs n4"><span className="on">
  <svg className="i " viewBox="0 0 16 16" aria-hidden="true">
    <path d="M2.5 7 8 2.5 13.5 7v6.5h-11z" />
    <path d="M6.5 13.5v-4h3v4" />
  </svg>
  <b>Home</b>
</span><span className="">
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
              <h3>Add farmers</h3>
              <p>Set up each farm with the farmer, in their own words.</p>
            </article>
            <article className="tile" data-reveal="" style={{ "--d": "90ms" } as CSSProperties}>
              <div className="tile__panel">
                <div className="w w-bound" data-live="">
                  <div className="w-top"><b>Walk the boundary</b><span className="w-chip lime">Recording</span></div>
                  <div className="w-map w-map--walk" aria-hidden="true">
                    <svg viewBox="0 0 350 180" preserveAspectRatio="none">
                      <g className="grid">
                        <path d="M0 48h350M0 98h350M0 140h350M70 0v180M150 0v180M236 0v180M300 0v180" />
                      </g>
                      <path className="walk" pathLength="100" d="M96 58 188 34 262 78 240 140 132 148 84 104z" />
                      <g className="pts">
                        <circle style={{ "--k": "0" } as CSSProperties} cx="96" cy="58" r="3.2" />
                        <circle style={{ "--k": "1" } as CSSProperties} cx="188" cy="34" r="3.2" />
                        <circle style={{ "--k": "2" } as CSSProperties} cx="262" cy="78" r="3.2" />
                        <circle style={{ "--k": "3" } as CSSProperties} cx="240" cy="140" r="3.2" />
                        <circle style={{ "--k": "4" } as CSSProperties} cx="132" cy="148" r="3.2" />
                        <circle style={{ "--k": "5" } as CSSProperties} cx="84" cy="104" r="3.2" />
                      </g>
                    </svg>
                  </div>
                  <div className="w-grid3">
                    <div><small>Area</small><b>2.3 ha</b></div>
                    <div><small>GPS points</small><b>14</b></div>
                    <div><small>Accuracy</small><b>± 3 m</b></div>
                  </div>
                </div>
              </div>
              <h3>Walk the boundary</h3>
              <p>Measure each plot by walking it with your phone.</p>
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
                  <VisitPhotos />
                  <span className="w-btn w-btn--ink">Submit visit report</span>
                </div>
              </div>
              <h3>Log requested visits</h3>
              <p>Complete the checks buyers and lenders ask for, with photos.</p>
            </article>
            <article className="tile" data-reveal="" style={{ "--d": "90ms" } as CSSProperties}>
              <div className="tile__panel tile__panel--phone">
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
              <h3>Help farmers improve</h3>
              <p>See what Agrify AI recommends for each farm, and help the farmer act on it.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="head" data-reveal="">
            <h2>If this sounds like you, <br />apply below</h2>
          </div>
          <div className="gains gains--cards">
            <article data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
              <h3>A smartphone</h3>
              <p>Android or iPhone, with a working camera.</p>
            </article>
            <article data-reveal="" style={{ "--d": "70ms" } as CSSProperties}>
              <h3>Local knowledge</h3>
              <p>You know the farms and communities you cover.</p>
            </article>
            <article data-reveal="" style={{ "--d": "140ms" } as CSSProperties}>
              <h3>Our training</h3>
              <p>We train you on the app before your first visit.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="sec sec--center cta" id="contact">
        <div className="wrap" id="join" data-reveal>
          <h2>Know your area? Become a field agent.</h2>
          <div className="actions actions--center">
            <a className="btn" href={roleDestinations.fieldAgent} aria-label="Apply now by email">Apply now</a>
          </div>
        </div>
      </section>
    </main>
  );
}
