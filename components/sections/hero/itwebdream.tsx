"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useRef } from "react";

import { cn } from "@/lib/utils";

import { Badge } from "../../ui/badge";
import { BorderBeam } from "../../ui/border-beam";
import Glow from "../../ui/glow";
import { LinkButton, type LinkButtonProps } from "../../ui/link-button";
import { Mockup, MockupFrame } from "../../ui/mockup";
import { fadeUpItem, RevealItem, Stagger, zoomItem } from "../../ui/reveal";
import { Section } from "../../ui/section";

interface HeroButtonProps extends Omit<LinkButtonProps, "children"> {
  text: string;
}

interface StackChipProps {
  label: string;
}

interface FloatingCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  position: "left" | "right";
  delay: string;
}

interface ItWebDreamHeroProps {
  title?: string;
  description?: string;
  mockup?: ReactNode | false;
  badge?: ReactNode | false;
  buttons?: HeroButtonProps[] | false;
  stack?: StackChipProps[] | false;
  floatingCards?: FloatingCardProps[] | false;
  className?: string;
}

export default function ItWebDreamHero({
  title = "We turn your big idea into shipped software",
  description = "ItWebDream is a full-stack software studio. We design, build and ship web, mobile and backend products with Node, Django, Python, React, Next.js, Flutter and React Native.",
  mockup,
  badge,
  buttons = [],
  stack = [],
  floatingCards = [],
  className,
}: ItWebDreamHeroProps) {
  const spotlightRef = useRef<HTMLDivElement>(null);

  function handleSpotlightMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = spotlightRef.current?.getBoundingClientRect();
    if (!rect) return;
    spotlightRef.current!.style.setProperty(
      "--spot-x",
      `${e.clientX - rect.left}px`,
    );
    spotlightRef.current!.style.setProperty(
      "--spot-y",
      `${e.clientY - rect.top}px`,
    );
  }

  return (
    <Section
      className={cn(
        "fade-bottom relative overflow-hidden pt-8 pb-0 sm:pt-14 sm:pb-0 md:pt-20 md:pb-0",
        className,
      )}
    >
      <div
        ref={spotlightRef}
        aria-hidden
        onMouseMove={handleSpotlightMove}
        onMouseEnter={(e) =>
          e.currentTarget.style.setProperty("--spotlight-opacity", "0.08")
        }
        onMouseLeave={(e) =>
          e.currentTarget.style.setProperty("--spotlight-opacity", "0")
        }
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(600px circle at var(--spot-x, 50%) var(--spot-y, 30%), var(--brand) 0%, transparent 70%)",
          opacity: "var(--spotlight-opacity, 0)",
        }}
      />

      <Stagger className="max-w-container relative mx-auto flex flex-col gap-8 sm:gap-12">
        <div className="flex flex-col items-center gap-4 text-center sm:gap-6">
          {badge !== false && badge && <RevealItem>{badge}</RevealItem>}
          <motion.h1
            variants={fadeUpItem}
            className="from-foreground to-foreground dark:to-muted-foreground relative z-10 inline-block bg-linear-to-r bg-clip-text text-4xl leading-tight font-semibold text-balance text-transparent drop-shadow-2xl sm:text-6xl sm:leading-tight md:text-7xl md:leading-tight"
          >
            {title}
          </motion.h1>
          <motion.p
            variants={fadeUpItem}
            className="text-md text-muted-foreground relative z-10 max-w-180 font-medium text-balance sm:text-xl"
          >
            {description}
          </motion.p>
          {stack !== false && stack.length > 0 && (
            <RevealItem className="relative z-10 flex flex-wrap justify-center gap-2">
              {stack.map((chip) => (
                <Badge key={chip.label} variant="outline" className="font-normal">
                  {chip.label}
                </Badge>
              ))}
            </RevealItem>
          )}
          {buttons !== false && buttons.length > 0 && (
            <RevealItem className="relative z-10 flex justify-center gap-4">
              {buttons.map((button) => (
                <LinkButton
                  key={`${button.href}-${button.text}`}
                  variant={button.variant || "default"}
                  size="lg"
                  href={button.href}
                  icon={button.icon}
                  iconRight={button.iconRight}
                >
                  {button.text}
                </LinkButton>
              ))}
            </RevealItem>
          )}
          {mockup !== false && (
            <RevealItem
              variants={zoomItem}
              className="relative w-full pt-10 sm:pt-14"
            >
              <MockupFrame className="relative" size="small">
                <Mockup
                  type="responsive"
                  className="bg-background/90 w-full rounded-xl border-0"
                >
                  {mockup}
                </Mockup>
                <BorderBeam size={140} duration={10} borderWidth={1.5} />
              </MockupFrame>

              {floatingCards !== false &&
                floatingCards.map((card) => (
                  <div
                    key={card.label}
                    style={{ animationDelay: card.delay }}
                    className={cn(
                      "animate-appear-zoom glass-2 absolute z-20 hidden items-center gap-3 rounded-xl px-4 py-3 opacity-0 shadow-xl backdrop-blur-md sm:flex",
                      card.position === "left"
                        ? "-top-4 -left-4 sm:-top-6 sm:-left-10"
                        : "top-28 -right-4 sm:top-36 sm:-right-10",
                    )}
                  >
                    <div className="bg-brand/15 text-brand flex size-9 items-center justify-center rounded-lg">
                      {card.icon}
                    </div>
                    <div className="text-left">
                      <div className="text-foreground text-lg leading-none font-semibold">
                        {card.value}
                      </div>
                      <div className="text-muted-foreground text-xs">
                        {card.label}
                      </div>
                    </div>
                  </div>
                ))}

              <Glow variant="top" className="animate-appear-zoom opacity-0 delay-1000" />
            </RevealItem>
          )}
        </div>
      </Stagger>
    </Section>
  );
}
