import { CloudIcon, DatabaseIcon, GitBranchIcon, PuzzleIcon, ShieldCheckIcon } from "lucide-react";
import type { Metadata } from "next";

import DjangoLogo from "../../../components/logos/django";
import ExpressLogo from "../../../components/logos/express";
import NodeLogo from "../../../components/logos/node";
import PythonLogo from "../../../components/logos/python";
import ServiceDetail from "../../../components/sections/service-detail/default";
import { siteConfig } from "../../../config/site";

export const metadata: Metadata = {
  title: "Backend & API Development",
  description: `Backend and API development services from ${siteConfig.name} — secure, scalable services built with Node.js, Express, Django and Python.`,
};

export default function BackendDevelopmentPage() {
  return (
    <ServiceDetail
      badge="Backend & APIs"
      title="Backend systems built to scale with you"
      description="We design and build reliable APIs and backend services with Node.js, Express, Django and Python — secure, well-documented, and ready to grow."
      techStack={[
        { image: NodeLogo, name: "Node.js" },
        { image: ExpressLogo, name: "Express" },
        { image: DjangoLogo, name: "Django" },
        { image: PythonLogo, name: "Python" },
      ]}
      features={[
        {
          icon: <DatabaseIcon className="size-5 stroke-1" />,
          title: "Database design",
          description: "Schemas that scale and stay maintainable",
        },
        {
          icon: <ShieldCheckIcon className="size-5 stroke-1" />,
          title: "Authentication & security",
          description: "Secure auth, roles and permissions from the start",
        },
        {
          icon: <CloudIcon className="size-5 stroke-1" />,
          title: "Cloud infrastructure",
          description: "Deployed on scalable, monitored infrastructure",
        },
        {
          icon: <PuzzleIcon className="size-5 stroke-1" />,
          title: "Third-party integrations",
          description: "Payments, email, SMS and more, wired up cleanly",
        },
        {
          icon: <GitBranchIcon className="size-5 stroke-1" />,
          title: "CI/CD pipelines",
          description: "Automated testing and deployment on every push",
        },
      ]}
      deliverables={[
        "Source code & API documentation",
        "CI/CD pipeline setup",
        "30 days of post-launch support",
        "Monitoring & logging setup",
      ]}
      ctaTitle="Ready to build the backend for your product?"
    />
  );
}
