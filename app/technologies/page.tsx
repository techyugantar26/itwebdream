import { MailIcon } from "lucide-react";
import type { Metadata } from "next";

import CTA from "@/components/sections/cta/default";
import AboutHero from "@/components/sections/hero/about";
import StackCombos from "@/components/sections/technologies/stack-combos";
import TechGrid from "@/components/sections/technologies/tech-grid";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "The languages, frameworks and infrastructure ItWebDream builds with — React, Next.js, Node, Django, Python, Flutter, React Native and the best-fit full-stack combinations for your product.",
};

export default function TechnologiesPage() {
  return (
    <>
      <AboutHero
        title="One team, fluent across the full stack"
        badge={
          <Badge variant="outline">
            <span className="text-muted-foreground">Our Technologies</span>
          </Badge>
        }
        description="We pick tools based on what your product actually needs, not what's trendy. Here's everything we build with, and the combinations we reach for most."
      />

      <Section className="pt-0 pb-0 sm:pb-0 md:pb-0">
        <div className="max-w-container mx-auto max-w-[760px] text-center">
          <p className="text-muted-foreground text-balance sm:text-lg">
            Every project starts with the same question: what&apos;s the
            simplest, most maintainable stack that gets this specific product to
            production and keeps it running? That&apos;s why we stay fluent
            across multiple languages and frameworks instead of forcing every
            client into one house stack.
          </p>
        </div>
      </Section>

      <div id="stack">
        <TechGrid />
      </div>

      <StackCombos />

      <CTA
        title="Not sure which stack fits your product?"
        buttons={[
          {
            href: siteConfig.getStartedUrl,
            text: "Talk to Our Team",
            variant: "default",
          },
          {
            href: siteConfig.links.email,
            text: "Email Us",
            variant: "glow",
            icon: <MailIcon className="mr-2 size-4" />,
          },
        ]}
      />
    </>
  );
}
