import { ArrowRightIcon, CheckIcon } from "lucide-react";
import { ReactNode } from "react";

import { siteConfig } from "@/config/site";

import { Badge } from "../../ui/badge";
import Glow from "../../ui/glow";
import { Item, ItemDescription, ItemIcon, ItemTitle } from "../../ui/item";
import { LinkButton } from "../../ui/link-button";
import Logo from "../../ui/logo";
import { Section } from "../../ui/section";

interface TechItem {
  image: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  name: string;
}

interface FeatureItem {
  icon: ReactNode;
  title: string;
  description: string;
}

interface ServiceDetailProps {
  badge: string;
  title: string;
  description: string;
  techStack: TechItem[];
  featuresTitle?: string;
  features: FeatureItem[];
  deliverables?: string[];
  ctaTitle?: string;
}

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description: "We scope requirements, users and success metrics together.",
  },
  {
    step: "02",
    title: "Design",
    description: "Wireframes and UI design turn the scope into a clear plan.",
  },
  {
    step: "03",
    title: "Develop",
    description: "We build in milestones, with working software every sprint.",
  },
  {
    step: "04",
    title: "Deploy & Support",
    description: "We ship, hand over, and stay on for monitoring and fixes.",
  },
];

export default function ServiceDetail({
  badge,
  title,
  description,
  techStack,
  featuresTitle = "What's included",
  features,
  deliverables,
  ctaTitle = "Have a project in mind? Let's build it together.",
}: ServiceDetailProps) {
  return (
    <>
      <Section className="fade-bottom overflow-hidden pb-0 sm:pb-0 md:pb-0">
        <div className="max-w-container mx-auto flex flex-col items-center gap-6 text-center sm:gap-8">
          <Badge variant="outline" className="animate-appear">
            {badge}
          </Badge>
          <h1 className="animate-appear delay-75 relative z-10 max-w-[820px] text-4xl leading-tight font-semibold text-balance opacity-0 sm:text-6xl sm:leading-tight">
            {title}
          </h1>
          <p className="text-md animate-appear text-muted-foreground relative z-10 max-w-[680px] font-medium text-balance opacity-0 delay-150 sm:text-xl">
            {description}
          </p>
          <div className="animate-appear relative z-10 flex flex-wrap justify-center gap-4 opacity-0 delay-300">
            <LinkButton href={siteConfig.getStartedUrl} size="lg">
              Get a Free Quote
            </LinkButton>
            <LinkButton
              href="/services"
              variant="glow"
              size="lg"
              iconRight={<ArrowRightIcon className="ml-2 size-4" />}
            >
              All Services
            </LinkButton>
          </div>

          {techStack.length > 0 && (
            <div className="animate-appear relative z-10 flex flex-wrap items-center justify-center gap-6 pt-6 opacity-0 delay-500 sm:gap-8">
              {techStack.map((tech) => (
                <Logo key={tech.name} image={tech.image} name={tech.name} />
              ))}
            </div>
          )}

          <div className="relative w-full pt-10">
            <Glow variant="top" className="animate-appear-zoom opacity-0 delay-700" />
          </div>
        </div>
      </Section>

      <Section>
        <div className="max-w-container mx-auto flex flex-col items-center gap-6 sm:gap-16">
          <h2 className="max-w-[560px] text-center text-3xl leading-tight font-semibold sm:text-5xl sm:leading-tight">
            {featuresTitle}
          </h2>
          <div className="grid auto-rows-fr grid-cols-2 gap-0 sm:grid-cols-3 sm:gap-4">
            {features.map((feature) => (
              <Item key={feature.title}>
                <ItemTitle className="flex items-center gap-2">
                  <ItemIcon>{feature.icon}</ItemIcon>
                  {feature.title}
                </ItemTitle>
                <ItemDescription>{feature.description}</ItemDescription>
              </Item>
            ))}
          </div>

          {deliverables && deliverables.length > 0 && (
            <div className="border-border bg-card w-full max-w-[720px] rounded-xl border p-6 sm:p-8">
              <h3 className="mb-4 text-lg font-semibold">
                Every engagement includes
              </h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <CheckIcon className="text-brand mt-0.5 size-4 shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      <Section>
        <div className="max-w-container mx-auto flex flex-col items-center gap-6 sm:gap-16">
          <h2 className="max-w-[560px] text-center text-3xl leading-tight font-semibold sm:text-5xl sm:leading-tight">
            How we work
          </h2>
          <div className="grid w-full gap-4 sm:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="border-border bg-card flex flex-col gap-2 rounded-xl border p-5"
              >
                <div className="text-brand text-sm font-semibold">
                  {item.step}
                </div>
                <div className="font-semibold">{item.title}</div>
                <div className="text-muted-foreground text-sm">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="group relative overflow-hidden">
        <div className="max-w-container relative z-10 mx-auto flex flex-col items-center gap-6 text-center sm:gap-8">
          <h2 className="max-w-[640px] text-3xl leading-tight font-semibold sm:text-5xl sm:leading-tight">
            {ctaTitle}
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <LinkButton href={siteConfig.getStartedUrl} size="lg">
              Get a Free Quote
            </LinkButton>
            <LinkButton href={siteConfig.links.email} variant="glow" size="lg">
              Email Us
            </LinkButton>
          </div>
        </div>
        <div className="absolute top-0 left-0 h-full w-full translate-y-[1rem] opacity-80 transition-all duration-500 ease-in-out group-hover:translate-y-[-2rem] group-hover:opacity-100">
          <Glow variant="bottom" />
        </div>
      </Section>
    </>
  );
}
