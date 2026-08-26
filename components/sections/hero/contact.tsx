import { cn } from "@/lib/utils";

import { Section } from "../../ui/section";

interface ContactHeroProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  imageUrl?: string;
  imageAlt?: string;
  className?: string;
}

export default function ContactHero({
  eyebrow = "Usually reply within 24 hours",
  title = "Let's start the conversation",
  description = "Whether you have a fully scoped project or just an idea, tell us what you're building — we'll help you figure out the right stack, timeline and budget.",
  imageUrl = "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=1920&q=80&auto=format&fit=crop",
  imageAlt = "Scrabble tiles spelling out Contact Us",
  className,
}: ContactHeroProps) {
  return (
    <Section
      className={cn("pt-8 pb-8 sm:pt-12 sm:pb-12 md:pt-16 md:pb-16", className)}
    >
      <div className="max-w-container mx-auto">
        <div className="group relative isolate flex h-[320px] items-center justify-center overflow-hidden rounded-2xl sm:h-[400px] lg:h-[460px]">
          {/* eslint-disable-next-line @next/next/no-img-element -- external hero photo, not a local/optimizable asset */}
          <img
            src={imageUrl}
            alt={imageAlt}
            fetchPriority="high"
            className="absolute inset-0 -z-20 size-full scale-100 object-cover brightness-[0.5] saturate-[0.65] transition-transform duration-[1200ms] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/80 via-black/40 to-black/20" />

          <div className="flex flex-col items-center gap-4 px-6 text-center transition-transform duration-700 ease-out group-hover:-translate-y-2">
            {eyebrow && (
              <span className="animate-appear inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white/90 opacity-0 backdrop-blur-md">
                {eyebrow}
              </span>
            )}
            <h1 className="animate-appear max-w-[640px] text-3xl leading-tight font-semibold text-balance text-white opacity-0 drop-shadow-md delay-100 sm:text-5xl sm:leading-tight">
              {title}
            </h1>
            <p className="animate-appear max-w-[560px] text-sm font-medium text-balance text-white/85 opacity-0 delay-200 sm:text-lg">
              {description}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
