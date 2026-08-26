import {
  ArrowRightIcon,
  Cloud,
  Code2,
  LifeBuoy,
  Paintbrush,
  Puzzle,
  Server,
  ShoppingCart,
  Smartphone,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import CTA from "../../components/sections/cta/default";
import { Badge } from "../../components/ui/badge";
import Glow from "../../components/ui/glow";
import { Section } from "../../components/ui/section";
import { siteConfig } from "../../config/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Software development services from ${siteConfig.name} — web, mobile, backend, cloud, UI/UX, e-commerce, custom software and ongoing support.`,
};

interface ServiceCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  href?: string;
}

const SERVICES: ServiceCard[] = [
  {
    icon: <Code2 className="size-6 stroke-1" />,
    title: "Web Development",
    description:
      "Fast, accessible web apps and marketing sites built with React, Next.js and modern tooling.",
    href: "/services/web",
  },
  {
    icon: <Smartphone className="size-6 stroke-1" />,
    title: "Mobile Apps",
    description:
      "Native-feeling iOS and Android apps built with Flutter and React Native.",
    href: "/services/mobile",
  },
  {
    icon: <Server className="size-6 stroke-1" />,
    title: "Backend & APIs",
    description:
      "Reliable services and APIs built with Node.js, Express, Django and Python.",
    href: "/services/backend",
  },
  {
    icon: <Cloud className="size-6 stroke-1" />,
    title: "Cloud & DevOps",
    description:
      "CI/CD, containers and cloud infrastructure that scales with you.",
  },
  {
    icon: <Paintbrush className="size-6 stroke-1" />,
    title: "UI/UX Design",
    description:
      "Interfaces that look great and convert, from wireframe to pixel.",
  },
  {
    icon: <Puzzle className="size-6 stroke-1" />,
    title: "Custom Software",
    description:
      "Bespoke internal tools and platforms tailored to your workflow.",
  },
  {
    icon: <ShoppingCart className="size-6 stroke-1" />,
    title: "E-commerce Solutions",
    description:
      "Storefronts, checkouts and integrations that drive revenue.",
  },
  {
    icon: <LifeBuoy className="size-6 stroke-1" />,
    title: "Maintenance & Support",
    description:
      "Ongoing monitoring, updates and support after you launch.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Section className="fade-bottom overflow-hidden pb-0 sm:pb-0 md:pb-0">
        <div className="max-w-container mx-auto flex flex-col items-center gap-6 text-center sm:gap-8">
          <Badge variant="outline" className="animate-appear">
            What we do
          </Badge>
          <h1 className="animate-appear delay-75 relative z-10 max-w-[820px] text-4xl leading-tight font-semibold text-balance opacity-0 sm:text-6xl sm:leading-tight">
            Everything it takes to ship your product
          </h1>
          <p className="text-md animate-appear text-muted-foreground relative z-10 max-w-[680px] font-medium text-balance opacity-0 delay-150 sm:text-xl">
            From the first line of code to the App Store, we cover the full
            stack — web, mobile, backend, and everything around it.
          </p>
          <div className="relative w-full pt-6">
            <Glow variant="top" className="animate-appear-zoom opacity-0 delay-500" />
          </div>
        </div>
      </Section>

      <Section>
        <div className="max-w-container mx-auto grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const content = (
              <>
                <div className="bg-brand/15 text-brand flex size-11 items-center justify-center rounded-lg">
                  {service.icon}
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="font-semibold">{service.title}</div>
                  <p className="text-muted-foreground text-sm text-balance">
                    {service.description}
                  </p>
                </div>
                {service.href && (
                  <div className="text-brand mt-1 flex items-center gap-1 text-sm font-medium">
                    Learn more
                    <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                )}
              </>
            );

            const className =
              "group border-border bg-card hover:border-brand/40 flex flex-col items-start gap-3 rounded-xl border p-6 transition-colors";

            return service.href ? (
              <Link key={service.title} href={service.href} className={className}>
                {content}
              </Link>
            ) : (
              <div key={service.title} className={className}>
                {content}
              </div>
            );
          })}
        </div>
      </Section>

      <CTA
        title="Not sure which service you need? Let's talk it through."
        buttons={[
          {
            href: siteConfig.getStartedUrl,
            text: "Get a Free Quote",
            variant: "default",
            iconRight: <ArrowRightIcon className="ml-2 size-4" />,
          },
        ]}
      />
    </>
  );
}
