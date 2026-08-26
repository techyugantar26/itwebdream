import { CompassIcon, type LucideIcon, SparklesIcon } from "lucide-react";
import { ReactNode } from "react";

import { Card } from "../../ui/card";
import { Section } from "../../ui/section";

interface MissionCardProps {
  icon: LucideIcon;
  title: string;
  description: ReactNode;
}

interface MissionProps {
  items?: MissionCardProps[] | false;
  className?: string;
}

const DEFAULT_ITEMS: MissionCardProps[] = [
  {
    icon: SparklesIcon,
    title: "What sets us apart",
    description:
      "We understand that every business is different, and off-the-shelf software rarely addresses the full scope of operational needs. That's why our custom development services are designed to be fully flexible and aligned with your business goals — whether you're looking to improve efficiency, reduce operational costs, or introduce a new digital product.",
  },
  {
    icon: CompassIcon,
    title: "Your vision, our mission",
    description:
      "We take pride in being a trusted partner to our clients. Our ability to translate complex requirements into elegant and effective software is what fuels our long-term partnerships. Whether you need a custom enterprise application or a customer-facing platform, we turn your vision into reality — with precision, performance, and professionalism.",
  },
];

export default function Mission({
  items = DEFAULT_ITEMS,
  className,
}: MissionProps) {
  return (
    <Section className={className}>
      <div className="max-w-container mx-auto">
        {items !== false && items.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2">
            {items.map((item) => (
              <Card
                key={item.title}
                className="bg-card/50 flex flex-col gap-4 p-6 sm:p-8"
              >
                <div className="bg-brand/15 text-brand flex size-11 items-center justify-center rounded-lg">
                  <item.icon className="stroke-1.5 size-5" />
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground text-balance">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
