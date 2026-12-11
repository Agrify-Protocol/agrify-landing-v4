export const contactEmail = "delz@agrify.earth";

export function emailLink(subject: string, body?: string) {
  const draft = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`;
  return body ? `${draft}&body=${encodeURIComponent(body)}` : draft;
}

export const demoLink = emailLink("Agrify demo");

export const productLinks = [
  { href: "/farmers", label: "Farm management" },
  { href: "/field-agents", label: "Field agent app" },
  { href: "/buyers", label: "Sourcing intelligence" },
  { href: "/financiers", label: "Financier workspace" },
];

export const siteLinks = {
  about: { href: "/#about", label: "About" },
  passport: { href: "/#passport", label: "Digital Produce Passport" },
  how: { href: "/#how", label: "How it works" },
  ecosystem: { href: "/#ecosystem", label: "The ecosystem" },
  technology: { href: "/#technology", label: "Technology" },
};
