import {
  Code2Icon,
  DatabaseIcon,
  GitBranchIcon,
  ServerIcon,
  SmartphoneIcon,
} from "lucide-react";
import { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { BorderBeam } from "../../ui/border-beam";
import { RevealItem, Stagger } from "../../ui/reveal";
import { Section } from "../../ui/section";
import { SpotlightCard } from "../../ui/spotlight-card";
import { TechLogo } from "./tech-logo";

interface StackTech {
  name: string;
  slug: string;
}

interface StackCategory {
  title: string;
  blurb: string;
  icon: ReactNode;
  items: StackTech[];
  span: string;
  featured?: boolean;
}

interface StackBentoProps {
  title?: string;
  badge?: ReactNode | false;
  categories?: StackCategory[];
  className?: string;
}

const DEFAULT_CATEGORIES: StackCategory[] = [
  {
    title: "Frontend & Web",
    blurb: "Fast, accessible interfaces that hold up at scale.",
    icon: <Code2Icon className="size-4" />,
    span: "lg:col-span-2 lg:col-start-1 lg:row-start-1",
    items: [
      { name: "React", slug: "react" },
      { name: "Next.js", slug: "nextdotjs" },
      { name: "TypeScript", slug: "typescript" },
      { name: "Tailwind CSS", slug: "tailwindcss" },
    ],
  },
  {
    title: "Backend & APIs",
    blurb: "Business logic and APIs, in whichever language fits the job.",
    icon: <ServerIcon className="size-4" />,
    span: "lg:col-span-2 lg:col-start-3 lg:row-start-1 lg:row-span-2",
    featured: true,
    items: [
      { name: "Node.js", slug: "nodedotjs" },
      { name: "Express", slug: "express" },
      { name: "Python", slug: "python" },
      { name: "Django", slug: "django" },
      { name: "PHP", slug: "php" },
      { name: "Laravel", slug: "laravel" },
    ],
  },
  {
    title: "Mobile",
    blurb: "One codebase, native feel on iOS and Android.",
    icon: <SmartphoneIcon className="size-4" />,
    span: "lg:col-span-2 lg:col-start-5 lg:row-start-1",
    items: [
      { name: "Flutter", slug: "flutter" },
      { name: "React Native", slug: "react" },
    ],
  },
  {
    title: "Database & Storage",
    blurb: "The right store for the shape of your data.",
    icon: <DatabaseIcon className="size-4" />,
    span: "lg:col-span-2 lg:col-start-1 lg:row-start-2",
    items: [
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "MongoDB", slug: "mongodb" },
      { name: "MySQL", slug: "mysql" },
    ],
  },
  {
    title: "DevOps & Delivery",
    blurb: "Ship, containerize and scale with confidence.",
    icon: <GitBranchIcon className="size-4" />,
    span: "lg:col-span-2 lg:col-start-5 lg:row-start-2",
    items: [
      { name: "Docker", slug: "docker" },
      { name: "Git", slug: "git" },
      { name: "GitHub", slug: "github" },
    ],
  },
];

export default function StackBento({
  title = "One team, every layer of your stack",
  badge,
  categories = DEFAULT_CATEGORIES,
  className,
}: StackBentoProps) {
  return (
    <Section className={cn("relative isolate overflow-hidden", className)}>
      {/* zone wash: gives this section its own visible backdrop instead of
          sitting on the same flat page background as every other section.
          Off-center ellipse + slow spin so it reads as a drifting galaxy
          core rather than a static tint; motion-reduce turns it off. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-30 animate-[spin_90s_linear_infinite] opacity-60 motion-reduce:animate-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 55% at 38% 30%, var(--brand) 0%, transparent 70%)",
        }}
      />
      {/* dot-grid texture, tinted with the brand color so it actually reads
          against a near-white background instead of blending into it */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(var(--brand) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 60% 55% at 50% 35%, black 40%, transparent 100%)",
        }}
      />
      <div
        aria-hidden
        className="bg-brand/40 absolute -top-32 -left-24 -z-10 size-80 rounded-full blur-3xl"
      />
      <div
        aria-hidden
        className="bg-brand-foreground/35 absolute -right-16 -bottom-24 -z-10 size-96 rounded-full blur-3xl"
      />

      <div className="max-w-container relative mx-auto flex flex-col items-center gap-4 sm:gap-6">
        {badge !== false && badge}
        <h2 className="max-w-[640px] text-center text-3xl leading-tight font-semibold text-balance sm:text-5xl sm:leading-tight">
          {title}
        </h2>

        <Stagger className="mt-6 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6 lg:grid-rows-2">
          {categories.map((category) => (
            <RevealItem key={category.title} className={category.span}>
              <SpotlightCard
                className={cn(
                  "border-border/60 bg-card/60 hover:border-brand/40 flex h-full flex-col gap-4 rounded-2xl border p-6 backdrop-blur-sm transition-colors",
                )}
              >
                {category.featured && (
                  <BorderBeam size={100} duration={9} borderWidth={1.5} />
                )}
                <div className="flex items-center gap-2">
                  <span className="bg-brand/15 text-brand flex size-8 items-center justify-center rounded-lg">
                    {category.icon}
                  </span>
                  <h3 className="font-semibold">{category.title}</h3>
                </div>
                <p className="text-muted-foreground text-sm text-balance">
                  {category.blurb}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  {category.items.map((item) => (
                    <TechLogo
                      key={item.name}
                      slug={item.slug}
                      name={item.name}
                      size={18}
                      className="size-9"
                    />
                  ))}
                </div>
              </SpotlightCard>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
