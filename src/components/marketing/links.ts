export const contactEmail = "delz@agrify.earth";

export function emailLink(subject: string) {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`;
}

export const getStartedLink = "/get-started";

export const roleDestinations = {
  farmer: "https://farmer.agrify.earth/",
  fieldAgent: emailLink("Agrify field agent application"),
  buyer: "https://marketplace.agrify.earth/",
  financier: emailLink("Agrify financing partnership enquiry"),
};

export const productLinks = [
  { href: "/farmers", label: "Farm management" },
  { href: "/field-agents", label: "Field agent app" },
  { href: "/buyers", label: "Sourcing intelligence" },
  { href: "/financiers", label: "Financier workspace" },
];

export const siteLinks = {
  about: { href: "/#about", label: "About" },
  how: { href: "/#how", label: "How it works" },
  ecosystem: { href: "/#ecosystem", label: "The ecosystem" },
  technology: { href: "/#technology", label: "Technology" },
};
