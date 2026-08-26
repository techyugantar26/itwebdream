export const siteConfig = {
  name: "ItWebDream",
  url: "https://itwebdream.com",
  getStartedUrl: "/contact",
  ogImage: "https://itwebdream.com/og.jpg",
  description:
    "ItWebDream is a full-stack software studio building web, mobile and backend products with Node, Django, Python, React, Next.js, Flutter and React Native.",
  version: "v1.0",
  links: {
    twitter: "https://twitter.com/itwebdream",
    github: "https://github.com/itwebdream",
    linkedin: "https://linkedin.com/company/itwebdream",
    email: "mailto:itwebdream@gmail.com",
  },
  contact: {
    email: "itwebdream@gmail.com",
    phone: "+91 8707579029",
    address: "Lucknow Sahara Road Jankipuram 226021, Uttar Pradesh",
  },
  // Original Launch UI template pricing/stats — kept so the untouched
  // template components (pricing/default.tsx, stats/default.tsx,
  // logos/default.tsx) still compile and work if used elsewhere.
  pricing: {
    pro: "https://launchui.lemonsqueezy.com/buy/b4798c68-c858-4c34-860b-069b5a0d6c4e",
    team: "https://launchui.lemonsqueezy.com/buy/130d8cfe-e123-464b-9f67-c74c5fedfb45",
  },
  stats: {
    // ItWebDream stats, used on the ItWebDream home page.
    projects: 120,
    clients: 60,
    experience: 8,
    technologies: 15,
    // Original Launch UI template stats, kept for the untouched
    // template components.
    figma: 10989,
    github: 2078,
    cli: 21675,
    total: "34.7k+",
    updated: "24 Jun 2026",
    sections: 74,
    illustrations: 23,
    animations: 15,
    templates: 7,
  },
};

export type SiteConfig = typeof siteConfig;
