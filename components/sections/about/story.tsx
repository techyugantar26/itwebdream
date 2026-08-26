import { CheckIcon } from "lucide-react";
import { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Section } from "../../ui/section";

interface StoryProps {
  eyebrow?: string;
  title?: string;
  lead?: ReactNode;
  body?: ReactNode;
  highlights?: string[] | false;
  className?: string;
}

const DEFAULT_HIGHLIGHTS = [
  "Best-in-class industry practices",
  "Deep technical expertise",
  "Strong grasp of diverse business domains",
  "Partners at every stage, from startups to enterprises",
];

export default function Story({
  eyebrow = "Who we are",
  title = "A team dedicated to your digital transformation",
  lead = "We are a consummate Custom Software Development company committed to delivering exceptional IT solutions tailored to meet the unique needs of businesses around the world. With a clear focus on innovation, quality, and customer satisfaction, we empower organizations to embrace digital transformation and navigate complex technology landscapes with confidence.",
  body = "Our success is driven by a team of highly skilled, passionate professionals who bring together best industry practices, deep technical expertise, and a thorough understanding of diverse business domains. From startups to enterprises, we partner with companies at every stage of their digital journey to build scalable, secure, and performance-driven software applications that drive real value.",
  highlights = DEFAULT_HIGHLIGHTS,
  className,
}: StoryProps) {
  return (
    <Section className={className}>
      <div className="max-w-container mx-auto grid gap-10 sm:grid-cols-[minmax(0,320px)_1fr] sm:gap-16">
        <div className="flex flex-col gap-4">
          <span className="text-brand text-sm font-semibold tracking-wide uppercase">
            {eyebrow}
          </span>
          <h2 className="text-3xl leading-tight font-semibold text-balance sm:text-4xl sm:leading-tight">
            {title}
          </h2>
        </div>
        <div className="flex flex-col gap-6">
          <p className="text-foreground text-lg font-medium text-balance sm:text-xl">
            {lead}
          </p>
          <p className="text-muted-foreground text-balance">{body}</p>
          {highlights !== false && highlights.length > 0 && (
            <ul className="mt-2 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <li
                  key={item}
                  className={cn(
                    "text-foreground flex items-start gap-2 text-sm font-medium",
                  )}
                >
                  <CheckIcon className="text-brand mt-0.5 size-4 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Section>
  );
}
