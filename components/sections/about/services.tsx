import { ReactNode } from "react";

import { Item, ItemDescription, ItemIcon, ItemTitle } from "../../ui/item";
import { Section } from "../../ui/section";

interface ServiceProps {
  title: string;
  description: string;
  icon: ReactNode;
}

interface ServicesProps {
  title?: string;
  description?: string;
  items?: ServiceProps[] | false;
  className?: string;
}

export default function Services({
  title = "What we build",
  description,
  items = [],
  className,
}: ServicesProps) {
  return (
    <Section className={className}>
      <div className="max-w-container mx-auto flex flex-col items-center gap-6 sm:gap-16">
        <div className="flex max-w-[640px] flex-col items-center gap-4 text-center">
          <h2 className="text-3xl leading-tight font-semibold sm:text-5xl sm:leading-tight">
            {title}
          </h2>
          {description && (
            <p className="text-muted-foreground text-balance sm:text-lg">
              {description}
            </p>
          )}
        </div>
        {items !== false && items.length > 0 && (
          <div className="grid auto-rows-fr grid-cols-1 gap-0 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {items.map((item) => (
              <Item
                key={item.title}
                className="border-border/50 sm:rounded-xl sm:border"
              >
                <ItemTitle className="flex items-center gap-2 text-base">
                  <ItemIcon>{item.icon}</ItemIcon>
                  {item.title}
                </ItemTitle>
                <ItemDescription className="max-w-none">
                  {item.description}
                </ItemDescription>
              </Item>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
