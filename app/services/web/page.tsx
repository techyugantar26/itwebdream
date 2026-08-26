import {
  BarChart3Icon,
  Gauge,
  ScanFaceIcon,
  ServerIcon,
  SquarePenIcon,
} from "lucide-react";
import type { Metadata } from "next";

import NextJsLogo from "../../../components/logos/nextjs";
import ReactLogo from "../../../components/logos/react";
import TailwindLogo from "../../../components/logos/tailwind";
import TypeScriptLogo from "../../../components/logos/typescript";
import ServiceDetail from "../../../components/sections/service-detail/default";
import { siteConfig } from "../../../config/site";

export const metadata: Metadata = {
  title: "Web Development",
  description: `Web development services from ${siteConfig.name} — fast, accessible, SEO-friendly websites and web apps built with React and Next.js.`,
};

export default function WebDevelopmentPage() {
  return (
    <ServiceDetail
      badge="Web Development"
      title="Websites and web apps that work as hard as you do"
      description="We design and build fast, accessible, SEO-friendly web experiences with React and Next.js — from marketing sites to full-blown web applications."
      techStack={[
        { image: ReactLogo, name: "React" },
        { image: NextJsLogo, name: "Next.js" },
        { image: TypeScriptLogo, name: "TypeScript" },
        { image: TailwindLogo, name: "Tailwind" },
      ]}
      features={[
        {
          icon: <Gauge className="size-5 stroke-1" />,
          title: "SEO & performance",
          description: "Optimized for search engines and fast load times",
        },
        {
          icon: <ScanFaceIcon className="size-5 stroke-1" />,
          title: "Accessibility",
          description: "Built to WCAG standards so every user can use it",
        },
        {
          icon: <SquarePenIcon className="size-5 stroke-1" />,
          title: "CMS integration",
          description: "Manage content and pages without touching code",
        },
        {
          icon: <ServerIcon className="size-5 stroke-1" />,
          title: "API integration",
          description: "Connects cleanly to your backend or third-party services",
        },
        {
          icon: <BarChart3Icon className="size-5 stroke-1" />,
          title: "Analytics & tracking",
          description: "Data-informed decisions from day one",
        },
      ]}
      deliverables={[
        "Source code & documentation",
        "Deployment to production",
        "30 days of post-launch support",
        "Performance & SEO audit",
      ]}
      ctaTitle="Ready to build your website or web app?"
    />
  );
}
