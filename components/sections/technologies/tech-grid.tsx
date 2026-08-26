import { Card } from "../../ui/card";
import { Section } from "../../ui/section";
import { TechLogo } from "./tech-logo";

interface TechItem {
  name: string;
  slug: string;
  description: string;
}

interface TechCategory {
  title: string;
  description: string;
  items: TechItem[];
}

interface TechGridProps {
  categories?: TechCategory[] | false;
  className?: string;
}

const DEFAULT_CATEGORIES: TechCategory[] = [
  {
    title: "Frontend & Web",
    description:
      "Interfaces that load fast, feel native, and hold up as your product grows.",
    items: [
      {
        name: "React",
        slug: "react",
        description:
          "Component-based UI library that powers the majority of modern web apps.",
      },
      {
        name: "Next.js",
        slug: "nextdotjs",
        description:
          "React framework for production: SSR, SSG, routing and API routes built in.",
      },
      {
        name: "TypeScript",
        slug: "typescript",
        description:
          "Typed JavaScript that catches bugs at compile time, not in production.",
      },
      {
        name: "Tailwind CSS",
        slug: "tailwindcss",
        description:
          "Utility-first styling for building custom, consistent UI without leaving your markup.",
      },
    ],
  },
  {
    title: "Mobile",
    description: "One codebase, native performance on both iOS and Android.",
    items: [
      {
        name: "Flutter",
        slug: "flutter",
        description:
          "Google's UI toolkit for natively compiled, high-performance apps from a single codebase.",
      },
      {
        name: "React Native",
        slug: "react",
        description:
          "Build native mobile apps using React, sharing logic and skills with your web team.",
      },
    ],
  },
  {
    title: "Backend & APIs",
    description:
      "Reliable services that handle business logic, auth, and integrations.",
    items: [
      {
        name: "Node.js",
        slug: "nodedotjs",
        description:
          "Event-driven JavaScript runtime for fast, scalable network applications.",
      },
      {
        name: "Express",
        slug: "express",
        description:
          "Minimal, flexible Node.js framework for building REST APIs and web servers.",
      },
      {
        name: "Python",
        slug: "python",
        description:
          "Readable, versatile language that powers everything from APIs to data pipelines.",
      },
      {
        name: "Django",
        slug: "django",
        description:
          "Batteries-included Python framework for building secure, scalable apps quickly.",
      },
    ],
  },
  {
    title: "Data & Storage",
    description: "The right database for the shape and scale of your data.",
    items: [
      {
        name: "PostgreSQL",
        slug: "postgresql",
        description:
          "Rock-solid relational database for structured, transactional data.",
      },
      {
        name: "MongoDB",
        slug: "mongodb",
        description:
          "Flexible, document-based database built for fast iteration and unstructured data.",
      },
      {
        name: "MySQL",
        slug: "mysql",
        description:
          "Widely supported relational database with mature hosting everywhere.",
      },
      {
        name: "Redis",
        slug: "redis",
        description:
          "In-memory store for caching, sessions, and real-time queues.",
      },
    ],
  },
  {
    title: "DevOps & Delivery",
    description: "How we ship, host, and keep your product running smoothly.",
    items: [
      {
        name: "Docker",
        slug: "docker",
        description:
          "Containerized environments so what works on our machine works everywhere.",
      },
      {
        name: "Git",
        slug: "git",
        description:
          "Version control at the core of every project, from day one to launch.",
      },
      {
        name: "GitHub",
        slug: "github",
        description:
          "Code hosting, reviews, and CI/CD pipelines that keep releases predictable.",
      },
      {
        name: "Nginx",
        slug: "nginx",
        description:
          "Battle-tested reverse proxy and web server for high-traffic deployments.",
      },
    ],
  },
];

export default function TechGrid({
  categories = DEFAULT_CATEGORIES,
  className,
}: TechGridProps) {
  return (
    <Section className={className}>
      <div className="max-w-container mx-auto flex flex-col gap-16">
        {categories !== false &&
          categories.map((category) => (
            <div key={category.title} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h2 className="text-2xl font-semibold sm:text-3xl">
                  {category.title}
                </h2>
                <p className="text-muted-foreground max-w-[640px] text-balance">
                  {category.description}
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {category.items.map((item) => (
                  <Card
                    key={item.name}
                    className="bg-card/50 flex flex-col gap-3 p-5"
                  >
                    <TechLogo slug={item.slug} name={item.name} />
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-muted-foreground text-sm text-balance">
                      {item.description}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          ))}
      </div>
    </Section>
  );
}
