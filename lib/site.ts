// EDIT THIS FILE to add your real details. Anything left as "" shows as "to be added".
export const SITE = {
  name: "S.H.E Empowered",
  motto: "Support · Heal · Empower",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "",            // e.g. "hello@sheempowered.org"
  whatsapp: "",         // digits only with country code, e.g. "2348012345678"
  instagram: "",        // full link
  linkedin: "",
  x: "",
  tiktok: "",
  memberPortal: "https://she-empowered.vercel.app/",
  announcement: { text: "2027 programmes are being planned. Volunteers and partners welcome.", href: "/volunteer" },
};

export const NAV: { label: string; href: string; children?: [string, string][] }[] = [
  { label: "About", href: "/about", children: [["Our story", "/about#story"], ["Mission and vision", "/about#mission"], ["Our values", "/about#values"], ["Leadership and governance", "/about#leadership"]] },
  { label: "Our work", href: "/work", children: [["Five pillars", "/work#pillars"], ["Programmes", "/work#programmes"], ["Projects", "/work#projects"], ["Outreaches and events", "/events"]] },
  { label: "Impact", href: "/impact", children: [["Impact stories", "/impact#stories"], ["Outreach gallery", "/impact#gallery"], ["Reports", "/impact#reports"]] },
  { label: "Get involved", href: "/volunteer", children: [["Volunteer", "/volunteer"], ["Join an outreach", "/events"], ["Become a member", "/membership"], ["Partner with us", "/partner"], ["Donate", "/donate"], ["Propose a project", "/propose"]] },
  { label: "Stories", href: "/stories", children: [["The S.H.E Journal", "/stories#journal"], ["Resources", "/stories#resources"], ["Opportunities board", "/stories#opportunities"], ["News", "/stories#news"]] },
  { label: "Get help", href: "/get-help" },
  { label: "Contact", href: "/contact" },
];
