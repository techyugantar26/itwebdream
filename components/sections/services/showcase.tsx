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
import Link from "next/link";
import { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { RevealItem, Stagger } from "../../ui/reveal";
import { Section } from "../../ui/section";
import { SpotlightCard } from "../../ui/spotlight-card";

interface ServiceItem {
  title: string;
  description: string;
  icon: ReactNode;
  href?: string;
  tags?: string[];
}

interface ServicesShowcaseProps {
  badge?: ReactNode | false;
  title?: string;
  description?: string;
  services?: ServiceItem[];
  footer?: ReactNode;
  className?: string;
}

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    title: "Web Development",
    description:
      "Fast, accessible web apps and marketing sites built with React, Next.js and modern tooling.",
    icon: <Code2 className="size-6 stroke-[1.25] sm:size-7" />,
    href: "/services/web",
    tags: ["React", "Next.js", "Performance-first"],
  },
  {
    title: "Mobile Apps",
    description:
      "Native-feeling iOS and Android apps built with Flutter and React Native.",
    icon: <Smartphone className="size-5 stroke-[1.25]" />,
    href: "/services/mobile",
  },
  {
    title: "Backend & APIs",
    description:
      "Reliable services and APIs built with Node.js, Express, Django and Python.",
    icon: <Server className="size-5 stroke-[1.25]" />,
    href: "/services/backend",
  },
  {
    title: "Cloud & DevOps",
    description:
      "CI/CD, containers and cloud infrastructure that scales with you.",
    icon: <Cloud className="size-5 stroke-[1.25]" />,
  },
  {
    title: "UI/UX Design",
    description:
      "Interfaces that look great and convert, from wireframe to pixel.",
    icon: <Paintbrush className="size-5 stroke-[1.25]" />,
  },
  {
    title: "Custom Software",
    description:
      "Bespoke internal tools and platforms tailored to your workflow.",
    icon: <Puzzle className="size-5 stroke-[1.25]" />,
  },
  {
    title: "E-commerce Solutions",
    description: "Storefronts, checkouts and integrations that drive revenue.",
    icon: <ShoppingCart className="size-5 stroke-[1.25]" />,
  },
  {
    title: "Maintenance & Support",
    description: "Ongoing monitoring, updates and support after you launch.",
    icon: <LifeBuoy className="size-5 stroke-[1.25]" />,
  },
];

// Explicit bento placement on a 4-col x 3-row grid at lg+. The featured tile
// (index 0) takes a 2x2 block; the rest fill around it, with the last tile
// widened to close the final row flush.
const GRID_SPANS = [
  "lg:col-start-1 lg:row-start-1 lg:col-span-2 lg:row-span-2",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-4 lg:row-start-1",
  "lg:col-start-3 lg:row-start-2",
  "lg:col-start-4 lg:row-start-2",
  "lg:col-start-1 lg:row-start-3",
  "lg:col-start-2 lg:row-start-3",
  "lg:col-start-3 lg:row-start-3 lg:col-span-2",
];

function ServiceCard({
  service,
  featured,
  span,
}: {
  service: ServiceItem;
  featured: boolean;
  span: string;
}) {
  const content = (
    <>
      <div
        className={cn(
          "bg-brand/15 text-brand flex items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
          featured ? "size-14" : "size-11",
        )}
      >
        {service.icon}
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className={cn("font-semibold", featured && "text-xl sm:text-2xl")}>
          {service.title}
        </h3>
        <p
          className={cn(
            "text-muted-foreground text-sm text-balance",
            featured && "max-w-[420px] sm:text-base",
          )}
        >
          {service.description}
        </p>
      </div>
      {featured && service.tags && (
        <div className="flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="border-border/60 bg-background/50 text-muted-foreground rounded-full border px-2.5 py-1 text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      {service.href && (
        <div className="text-brand mt-auto flex items-center gap-1 pt-1 text-sm font-medium opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Learn more
          <ArrowRightIcon className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      )}
    </>
  );

  const cardClassName = cn(
    "glass-2 border-border/60 bg-card/50 group relative flex h-full flex-col gap-4 rounded-2xl border backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl",
    featured ? "justify-center p-6 sm:p-8" : "p-5 sm:p-6",
  );

  return (
    <RevealItem className={span}>
      <SpotlightCard className="h-full rounded-2xl">
        {service.href ? (
          <Link href={service.href} className={cardClassName}>
            {content}
          </Link>
        ) : (
          <div className={cardClassName}>{content}</div>
        )}
      </SpotlightCard>
    </RevealItem>
  );
}

export default function ServicesShowcase({
  badge,
  title = "Everything it takes to ship your product",
  description = "From the first line of code to the App Store, we cover the full stack — and everything around it.",
  services = DEFAULT_SERVICES,
  footer,
  className,
}: ServicesShowcaseProps) {
  return (
    <Section className={cn("relative isolate overflow-hidden", className)}>
      {/* zone wash: gives this section its own visible backdrop instead of
          sitting on the same flat page background as every other section.
          Off-center ellipse + slow spin so it reads as a drifting galaxy
          core rather than a static tint; motion-reduce turns it off. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-30 animate-[spin_90s_linear_infinite] opacity-70 motion-reduce:animate-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 55% at 62% 32%, var(--brand) 0%, transparent 70%)",
        }}
      />
      {/* decorative background shapes */}
      <svg
        aria-hidden
        viewBox="0 0 600 600"
        fill="none"
        className="text-brand pointer-events-none absolute -top-20 -right-24 -z-10 size-[520px] animate-[spin_50s_linear_infinite] opacity-35 motion-reduce:animate-none sm:size-[620px]"
      >
        <circle
          cx="300"
          cy="300"
          r="80"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="300"
          cy="300"
          r="150"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="3 9"
        />
        <circle
          cx="300"
          cy="300"
          r="220"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="300"
          cy="300"
          r="290"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="2 11"
        />
        <circle cx="300" cy="80" r="5" fill="currentColor" />
        <circle cx="520" cy="300" r="5" fill="currentColor" />
      </svg>
      <div
        aria-hidden
        className="bg-brand/35 absolute -bottom-32 -left-32 -z-10 size-[420px] rounded-[60%_40%_30%_70%/60%_30%_70%_40%] blur-3xl"
      />
      <div
        aria-hidden
        className="bg-brand-foreground/25 absolute -top-16 left-10 -z-10 size-56 rounded-full blur-3xl"
      />
      <svg
        aria-hidden
        viewBox="0 0 200 40"
        fill="none"
        className="text-brand pointer-events-none absolute top-10 left-8 -z-10 hidden w-40 opacity-40 sm:block"
      >
        <path
          d="M4 4v10M-1 9h10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M100 20v10M95 25h10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M180 2v10M175 7h10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="max-w-container relative mx-auto flex flex-col items-center gap-6 sm:gap-16">
        <div className="flex max-w-[640px] flex-col items-center gap-4 text-center">
          {badge !== false && badge}
          <h2 className="text-3xl leading-tight font-semibold text-balance sm:text-5xl sm:leading-tight">
            {title}
          </h2>
          <p className="text-muted-foreground text-balance sm:text-lg">
            {description}
          </p>
        </div>

        <Stagger className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:grid-rows-3">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              featured={index === 0}
              span={GRID_SPANS[index] ?? ""}
            />
          ))}
        </Stagger>

        {footer}
      </div>
    </Section>
  );
}
