import { ArrowRightIcon } from "lucide-react";
import { Fragment } from "react";

import { Badge } from "../../ui/badge";
import { Card } from "../../ui/card";
import { Section } from "../../ui/section";
import { TechLogo } from "./tech-logo";

interface ComboLayer {
  name: string;
  slug: string;
}

interface StackCombo {
  title: string;
  bestFor: string;
  description: string;
  layers: ComboLayer[];
}

interface StackCombosProps {
  title?: string;
  description?: string;
  combos?: StackCombo[] | false;
  className?: string;
}

const DEFAULT_COMBOS: StackCombo[] = [
  {
    title: "Startup MVP Stack",
    bestFor: "Best for: launching fast",
    description:
      "One language across the whole stack. Next.js gives you routing, rendering and API routes in a single project, Node/Express handles anything that needs to live outside it, and Postgres keeps your data consistent as the schema evolves. Fastest path from idea to a live, investable product.",
    layers: [
      { name: "Next.js", slug: "nextdotjs" },
      { name: "Node.js", slug: "nodedotjs" },
      { name: "PostgreSQL", slug: "postgresql" },
    ],
  },
  {
    title: "Enterprise Platform Stack",
    bestFor: "Best for: complex business logic",
    description:
      "Django's batteries-included ORM, admin panel and auth save weeks on internal tooling and approval workflows, while React keeps the client-facing experience fast and interactive. Redis sits in front of Postgres to absorb read-heavy traffic without touching the schema.",
    layers: [
      { name: "React", slug: "react" },
      { name: "Django", slug: "django" },
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "Redis", slug: "redis" },
    ],
  },
  {
    title: "Cross-Platform Mobile Stack",
    bestFor: "Best for: iOS + Android from one codebase",
    description:
      "Flutter (or React Native, depending on your team and design needs) ships a single codebase to both app stores. A lightweight Node/Express API and MongoDB behind it let the schema flex as features change, without a migration every sprint.",
    layers: [
      { name: "Flutter", slug: "flutter" },
      { name: "Node.js", slug: "nodedotjs" },
      { name: "MongoDB", slug: "mongodb" },
    ],
  },
  {
    title: "High-Traffic Production Stack",
    bestFor: "Best for: scale and reliability",
    description:
      "Nginx and Docker in front of a Django or Node API let you scale horizontally without re-architecting. Postgres stays the source of truth, Redis absorbs caching and session load, and every layer ships in its own container for predictable, repeatable deploys.",
    layers: [
      { name: "Docker", slug: "docker" },
      { name: "Nginx", slug: "nginx" },
      { name: "Django", slug: "django" },
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "Redis", slug: "redis" },
    ],
  },
];

export default function StackCombos({
  title = "Stacks we recommend, and why",
  description = "There's no single 'best' stack — only the best combination for your product, timeline and traffic. Here are the pairings we reach for most often.",
  combos = DEFAULT_COMBOS,
  className,
}: StackCombosProps) {
  return (
    <Section className={className}>
      <div className="max-w-container mx-auto flex flex-col gap-10 sm:gap-16">
        <div className="flex max-w-[640px] flex-col gap-4">
          <h2 className="text-3xl leading-tight font-semibold text-balance sm:text-4xl">
            {title}
          </h2>
          <p className="text-muted-foreground text-balance sm:text-lg">
            {description}
          </p>
        </div>
        {combos !== false && combos.length > 0 && (
          <div className="grid gap-6 lg:grid-cols-2">
            {combos.map((combo) => (
              <Card
                key={combo.title}
                className="bg-card/50 flex flex-col gap-5 p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-2">
                  {combo.layers.map((layer, index) => (
                    <Fragment key={layer.name}>
                      {index > 0 && (
                        <ArrowRightIcon className="text-muted-foreground size-4 shrink-0" />
                      )}
                      <TechLogo
                        slug={layer.slug}
                        name={layer.name}
                        size={20}
                        className="size-9"
                      />
                    </Fragment>
                  ))}
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-semibold">{combo.title}</h3>
                    <Badge variant="brand-secondary">{combo.bestFor}</Badge>
                  </div>
                  <p className="text-muted-foreground text-balance">
                    {combo.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
