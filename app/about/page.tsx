import {
  Building2Icon,
  GraduationCapIcon,
  MailIcon,
  MonitorSmartphoneIcon,
  ShoppingCartIcon,
  SmartphoneIcon,
} from "lucide-react";
import type { Metadata } from "next";

import Mission from "@/components/sections/about/mission";
import Services from "@/components/sections/about/services";
import Story from "@/components/sections/about/story";
import CTA from "@/components/sections/cta/default";
import AboutHero from "@/components/sections/hero/about";
import Stats from "@/components/sections/stats/default";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "ItWebDream is a custom software development company delivering tailored web, mobile, eCommerce, education and enterprise solutions for businesses worldwide.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero
        badge={
          <Badge variant="outline">
            <span className="text-muted-foreground">About ItWebDream</span>
          </Badge>
        }
        description="A custom software development company delivering exceptional IT solutions tailored to the unique needs of businesses around the world."
      />

      <Story />

      <div id="services">
        <Services
          title="Everything it takes to ship your product"
          description="From first line of code to post-launch support, we cover every layer your business needs to grow online."
          items={[
            {
              title: "Web Application Development",
              description:
                "Responsive, user-friendly, and robust applications that run smoothly across platforms.",
              icon: <MonitorSmartphoneIcon className="size-5 stroke-1" />,
            },
            {
              title: "Mobile App Development",
              description:
                "Native and cross-platform mobile apps designed to deliver seamless experiences on Android and iOS.",
              icon: <SmartphoneIcon className="size-5 stroke-1" />,
            },
            {
              title: "eCommerce Solutions",
              description:
                "Customized online shopping platforms with secure payment gateways, inventory systems, and user dashboards.",
              icon: <ShoppingCartIcon className="size-5 stroke-1" />,
            },
            {
              title: "Educational Platforms",
              description:
                "Feature-rich learning management systems (LMS) with virtual classrooms, assessments, and course management.",
              icon: <GraduationCapIcon className="size-5 stroke-1" />,
            },
            {
              title: "Enterprise Solutions",
              description:
                "Scalable ERP, CRM, and workflow automation systems tailored for large-scale organizations.",
              icon: <Building2Icon className="size-5 stroke-1" />,
            },
          ]}
        />
      </div>

      <div id="why-us">
        <Mission />
      </div>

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

      <CTA
        title="Your vision, our mission. Let's build it together."
        buttons={[
          {
            href: siteConfig.getStartedUrl,
            text: "Get a Free Quote",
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
