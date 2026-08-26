import { ArrowRightIcon, Mail, Rocket, Users } from "lucide-react";

import CTA from "../components/sections/cta/default";
import FAQ from "../components/sections/faq/default";
import Hero from "../components/sections/hero/itwebdream";
import ServicesShowcase from "../components/sections/services/showcase";
import Stats from "../components/sections/stats/default";
import StackBento from "../components/sections/technologies/stack-bento";
import Testimonials from "../components/sections/testimonials/default";
import { Badge } from "../components/ui/badge";
import { CodeWindow } from "../components/ui/code-window";
import { LinkButton } from "../components/ui/link-button";
import { siteConfig } from "../config/site";

export default function Home() {
  return (
    <>
      <Hero
        title="We turn your big idea into shipped software"
        description="ItWebDream is a full-stack software studio. We design, build and ship web, mobile and backend products with Node, Django, Python, React, Next.js, Flutter and React Native."
        badge={
          <Badge variant="outline">
            <span className="text-muted-foreground">
              Now booking new projects for Q4 2026
            </span>
            <a
              href={siteConfig.getStartedUrl}
              className="flex items-center gap-1"
            >
              Get a free quote
              <ArrowRightIcon className="size-3" />
            </a>
          </Badge>
        }
        stack={[
          { label: "Node.js" },
          { label: "Django" },
          { label: "React" },
          { label: "Next.js" },
          { label: "Flutter" },
        ]}
        buttons={[
          {
            href: siteConfig.getStartedUrl,
            text: "Get a Free Quote",
            variant: "default",
          },
          {
            href: "#stats",
            text: "View Our Work",
            variant: "glow",
          },
        ]}
        mockup={<CodeWindow />}
        floatingCards={[
          {
            icon: <Rocket className="size-4" />,
            value: `${siteConfig.stats.projects}+`,
            label: "Projects shipped",
            position: "left",
            delay: "0.9s",
          },
          {
            icon: <Users className="size-4" />,
            value: `${siteConfig.stats.clients}+`,
            label: "Happy clients",
            position: "right",
            delay: "1.1s",
          },
        ]}
      />

      <div id="technologies">
        <StackBento
          badge={
            <Badge variant="outline" className="border-brand/30 text-brand">
              Full-stack, end to end
            </Badge>
          }
        />
      </div>

      <div id="services">
        <ServicesShowcase
          badge={
            <Badge variant="outline" className="border-brand/30 text-brand">
              What we do
            </Badge>
          }
          footer={
            <LinkButton href="/services" variant="outline" size="lg">
              View All Services
            </LinkButton>
          }
        />
      </div>

      <div id="testimonials">
        <Testimonials />
      </div>

      <div id="stats">
        <Stats
          items={[
            {
              label: "delivered",
              value: siteConfig.stats.projects,
              suffix: "+",
              description: "projects shipped across web, mobile and backend",
            },
            {
              label: "trusted by",
              value: siteConfig.stats.clients,
              suffix: "+",
              description: "clients, from early-stage startups to enterprises",
            },
            {
              label: "over",
              value: siteConfig.stats.experience,
              suffix: "yrs",
              description: "combined experience shipping production software",
            },
            {
              label: "fluent in",
              value: siteConfig.stats.technologies,
              suffix: "+",
              description: "languages and frameworks across the full stack",
            },
          ]}
        />
      </div>

      <div id="faq">
        <FAQ
          title="Questions and Answers"
          items={[
            {
              question: "What technologies does ItWebDream work with?",
              answer: (
                <p className="text-muted-foreground mb-4 max-w-[640px] text-balance">
                  We work across the full stack: Node.js, Express, Python and
                  Django on the backend; React and Next.js for the web; Flutter
                  and React Native for mobile. If your project needs a specific
                  tool or framework, we&apos;ll match it.
                </p>
              ),
            },
            {
              question: "How long does a typical project take?",
              answer: (
                <p className="text-muted-foreground mb-4 max-w-[640px] text-balance">
                  A focused MVP usually takes 4–8 weeks. Larger platforms are
                  broken into milestones so you see working software every
                  couple of weeks rather than waiting for one big reveal.
                </p>
              ),
            },
            {
              question: "How do we get started and what does it cost?",
              answer: (
                <p className="text-muted-foreground mb-4 max-w-[640px] text-balance">
                  Every project starts with a free scoping call. From there we
                  send a fixed-price or milestone-based quote depending on how
                  well-defined the requirements are — no surprise invoices.
                </p>
              ),
            },
            {
              question: "Do you support the product after launch?",
              answer: (
                <p className="text-muted-foreground mb-4 max-w-[640px] text-balance">
                  Yes. Every engagement includes a handover period, and most
                  clients continue with us on a retainer for monitoring, bug
                  fixes and new features as the product grows.
                </p>
              ),
            },
          ]}
        />
      </div>

      <CTA
        title="Have a project in mind? Let's build it together."
        buttons={[
          {
            href: siteConfig.getStartedUrl,
            text: "Get a Free Quote",
            variant: "default",
            iconRight: <ArrowRightIcon className="ml-2 size-4" />,
          },
          {
            href: siteConfig.links.email,
            text: "Email Us",
            variant: "glow",
            icon: <Mail className="mr-2 size-4" />,
          },
        ]}
      />
    </>
  );
}
