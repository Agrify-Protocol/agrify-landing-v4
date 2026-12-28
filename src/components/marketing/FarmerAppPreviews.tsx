import type { ReactNode } from "react";

const tabIcons = {
  Home: <><path d="M2.5 7 8 2.5 13.5 7v6.5h-11z" /><path d="M6.5 13.5v-4h3v4" /></>,
  Farmers: <><circle cx="6" cy="6" r="2.2" /><path d="M2 13c.4-2.2 2-3.4 4-3.4s3.6 1.2 4 3.4M10.5 4.2a2.2 2.2 0 0 1 0 4M12 10c1 .5 1.7 1.5 2 3" /></>,
  Records: <>
    <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" />
    <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" />
    <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" />
    <rect x="9" y="9" width="4.5" height="4.5" rx="1" />
  </>,
  Farm: <><path d="M6 4h8M6 8h8M6 12h8" /><circle cx="2.8" cy="4" r=".9" /><circle cx="2.8" cy="8" r=".9" /><circle cx="2.8" cy="12" r=".9" /></>,
  Market: <><rect x="2" y="5" width="12" height="8.5" rx="1.5" /><path d="M5.5 5V3.5h5V5M2 8.5h12" /></>,
  Wallet: <><rect x="2" y="4" width="12" height="9" rx="1.5" /><path d="M10.5 8.5H12" /></>,
};

const screens = {
  suppliers: {
    id: "g-suppliers",
    app: "aggregator",
    label: "Agrify Aggregator app: Supplier records",
    name: "Asanita Collective",
    initials: "AC",
    tabs: ["Home", "Farmers", "Records", "Market"],
    activeTab: "Farmers",
  },
  opportunities: {
    id: "f-opps",
    app: "farmer",
    label: "Agrify Farmer app: Opportunities",
    name: "Greenfield Farms",
    initials: "FA",
    tabs: ["Home", "Farm", "Market", "Wallet"],
    activeTab: "Market",
  },
} as const;

function FarmerPhone({ screen, children }: { screen: keyof typeof screens; children: ReactNode }) {
  const { id, app, label, name, initials, tabs, activeTab } = screens[screen];

  return (
    <div className="tile__panel tile__panel--phone">
      <div className="ph" data-screen={id} role="img" aria-label={label}>
        <div className="ph__in" aria-hidden="true">
          <div className={`scr scr--${app}`}>
            <div className="scr__status"><span>9:41</span><i /><span className="scr__sig"><b /><b /><b /></span></div>
            <div className="scr__top">
              <svg className="s-mark" viewBox="0 0 22 22">
                <circle cx="9" cy="12" r="6.2" fill="none" stroke="currentColor" strokeWidth="2.2" />
                <path d="M15.2 5.8v12.4" stroke="currentColor" strokeWidth="2.2" />
                <circle cx="18.6" cy="4.2" r="2.4" fill="#0CC14C" />
              </svg>
              <span>{name}<em>{initials}</em></span>
            </div>
            <div className="scr__body">{children}</div>
            <div className="scr__tabs n4">
              {tabs.map((tab) => (
                <span key={tab} className={tab === activeTab ? "on" : undefined}>
                  <svg className="i" viewBox="0 0 16 16">{tabIcons[tab]}</svg>
                  <b>{tab}</b>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const farmers = [
  { initials: "FA", name: "Femi Adewale", farm: "Greenfield Farms · 4.6 t soybean", status: "Verified" },
  { initials: "AB", name: "Aisha Bello", farm: "Bello Family Farm · 2.1 t soybean", status: "Verified" },
  { initials: "MI", name: "Musa Ibrahim", farm: "Ibrahim Plots · records missing", status: "Step 4 due" },
  { initials: "YL", name: "Yusuf Lawal", farm: "Lawal Soy · 3.4 t soybean", status: "Verified" },
];

export function SupplierRecordsPreview() {
  return (
    <FarmerPhone screen="suppliers">
      <h2 className="s-h1">Farmers</h2>
      <p className="s-sub">128 farmers in Asanita Soybean Project.</p>
      <div className="s-input s-input--search">
        <svg className="i" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.2" /><path d="m10.2 10.2 3.3 3.3" /></svg>
        <i>Search farmer, farm or village</i>
      </div>
      <div className="s-line">
        <span className="s-chip">Village</span><span className="s-chip">Set-up status</span><span className="s-chip lime">Verified only</span>
      </div>
      <div className="s-card s-people">
        {farmers.map(({ initials, name, farm, status }) => (
          <div className="s-person" key={name}>
            <span className="s-av s-av--q">{initials}</span>
            <div><b>{name}</b><small>{farm}</small></div>
            <span className={`s-chip ${status === "Verified" ? "lime" : "orange"}`}>{status}</span>
          </div>
        ))}
      </div>
      <div className="s-grid2">
        <div className="s-stat"><span className="s-label">Verified produce</span><b>86.2 t</b></div>
        <div className="s-stat"><span className="s-label">Passports issued</span><b>41</b></div>
      </div>
    </FarmerPhone>
  );
}

const opportunities = [
  {
    initial: "M", title: "Oyo Soybean Pre-Financing 2027", partner: "Meridian Agri Bank · Soybean, Maize",
    amount: "$20k – $150k", status: "You qualify", color: "lime", terms: "Per applicant · closes in 32 days",
  },
  {
    initial: "G", title: "Grade 1 Soybean for Ibadan Mill", partner: "Goldfield Mills · Buyer",
    amount: "75 t", status: "Negotiating", color: "orange", terms: "Pickup from Asanita store",
  },
  {
    initial: "N", title: "Sesame Seed for Export", partner: "Northline Commodities · Buyer",
    amount: "40 t", status: "New", color: "", terms: "Payment within 3 days of weighing",
  },
];

export function FarmerOpportunitiesPreview() {
  return (
    <FarmerPhone screen="opportunities">
      <h2 className="s-h1">Opportunities</h2>
      <p className="s-sub">Financing and produce requests matched to your farm.</p>
      <div className="s-seg"><b>Financing</b><span>Produce requests</span></div>
      {opportunities.map(({ initial, title, partner, amount, status, color, terms }) => (
        <div className="s-card s-opp" key={title}>
          <div className="s-line">
            <span className="s-av">{initial}</span>
            <div><b>{title}</b><small>{partner}</small></div>
          </div>
          <div className="s-line">
            <span className="s-big">{amount}</span><span className={`s-chip ${color}`}>{status}</span>
          </div>
          <small>{terms}</small>
        </div>
      ))}
    </FarmerPhone>
  );
}
