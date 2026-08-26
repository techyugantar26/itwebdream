import { ReactNode } from "react";

import { cn } from "@/lib/utils";

import Glow from "../../ui/glow";
import { LinkButton, type LinkButtonProps } from "../../ui/link-button";
import { Section } from "../../ui/section";

interface HeroButtonProps extends Omit<LinkButtonProps, "children"> {
  text: string;
}

interface AboutHeroProps {
  title?: string;
  description?: string;
  badge?: ReactNode | false;
  buttons?: HeroButtonProps[] | false;
  className?: string;
}

export default function AboutHero({
  title = "Empowering Businesses with Custom Software Solutions",
  description,
  badge,
  buttons = [],
  className,
}: AboutHeroProps) {
  return (
    <Section
      className={cn(
        "fade-bottom relative overflow-hidden pt-8 pb-0 sm:pt-14 sm:pb-0 md:pt-20 md:pb-0",
        className,
      )}
    >
      <div className="max-w-container mx-auto flex flex-col items-center gap-6 pb-16 text-center sm:gap-8 sm:pb-24">
        {badge !== false && badge && (
          <div className="animate-appear opacity-0">{badge}</div>
        )}
        <h1 className="from-foreground to-foreground dark:to-muted-foreground animate-appear relative z-10 inline-block max-w-[840px] bg-linear-to-r bg-clip-text text-4xl leading-tight font-semibold text-balance text-transparent opacity-0 drop-shadow-2xl delay-75 sm:text-6xl sm:leading-tight">
          {title}
        </h1>
        {description && (
          <p className="text-md animate-appear text-muted-foreground relative z-10 max-w-[720px] font-medium text-balance opacity-0 delay-150 sm:text-xl">
            {description}
          </p>
        )}
        {buttons !== false && buttons.length > 0 && (
          <div className="animate-appear relative z-10 flex flex-wrap justify-center gap-4 opacity-0 delay-300">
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
          </div>
        )}
      </div>
      <Glow
        variant="above"
        className="animate-appear-zoom opacity-0 delay-700"
      />
    </Section>
  );
}
