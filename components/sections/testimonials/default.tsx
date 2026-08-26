"use client";

import { ChevronLeftIcon, ChevronRightIcon, QuoteIcon, StarIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { Badge } from "../../ui/badge";
import { BorderBeam } from "../../ui/border-beam";
import { RevealItem, Stagger } from "../../ui/reveal";
import { Section } from "../../ui/section";

interface Testimonial {
  name: string;
  location: string;
  rating: number;
  quote: string;
}

interface TestimonialsProps {
  title?: string;
  badge?: React.ReactNode | false;
  items?: Testimonial[];
  className?: string;
  autoplayMs?: number;
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    name: "Sandeep Kumar",
    location: "Delhi NCR",
    rating: 5,
    quote:
      "The team delivered a dynamic online shop management portal with features like product tracking, order processing, inventory control, and user-friendly dashboards. It's responsive, secure, and easy to manage. Perfectly tailored to streamline daily operations and boost efficiency. A reliable solution for managing online stores effortlessly. Highly recommended!",
  },
  {
    name: "Azam Khan",
    location: "Bengaluru, India",
    rating: 5,
    quote:
      "We built a fast-loading, professional website that showcases our service offerings perfectly. Throughout the process, everything was tailored to our needs, from the layout to the functionality. The mobile-friendly website is easy to manage, enhances client engagement, and is mobile-friendly.",
  },
  {
    name: "Rahul Maurya",
    location: "Punjab",
    rating: 5,
    quote:
      "They developed a full-featured e-commerce portal with product management, secure checkout, user accounts, order tracking, inventory control, and admin dashboard. The design is sleek, responsive, and optimized for performance. It offers a seamless shopping experience. A complete solution for launching and scaling online stores. Highly reliable and well-executed work!",
  },
  {
    name: "Dr. Pradeep Mishra",
    location: "Lucknow, Uttar Pradesh",
    rating: 5,
    quote:
      "They built a comprehensive hospital management portal with modules for patient records, appointments, billing, staff management, and reports. The system is secure, efficient, and easy to use. It streamlines hospital operations and enhances patient care. A reliable solution for modern healthcare needs. Delivered professionally and on schedule.",
  },
  {
    name: "Piyush Mishra",
    location: "Lucknow, Uttar Pradesh",
    rating: 5,
    quote:
      "They developed a modern coaching center portal with dashboards for students and teachers, managing admissions, fees, attendance, and performance. The system is intuitive, secure, and streamlines daily operations. It greatly improves communication and tracking. A complete solution for coaching institutes seeking efficient digital management. Delivered on time with precision!",
  },
  {
    name: "Vibhoj",
    location: "Lucknow, Uttar Pradesh",
    rating: 5,
    quote:
      "They built a feature-rich real estate portal with property listings, advanced search filters, agent logins, and inquiry management. The design is modern, responsive, and user-focused. It simplifies property browsing and lead generation. An ideal platform for realtors and agencies seeking a professional online presence. Excellent work and timely delivery!",
  },
  {
    name: "Manvendra Singh",
    location: "Kanpur, Uttar Pradesh",
    rating: 5,
    quote:
      "Developed a robust university portal with multi-college logins, student record management, and role-based dashboards for admins, faculty, and students. The platform is scalable, secure, and simplifies academic operations. Custom-built to meet institutional needs, it enhances data access, communication, and efficiency. Ideal for modern educational institutions and universities.",
  },
];

function initials(name: string) {
  return name
    .replace(/^Dr\.\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function Testimonials({
  title = "What Our Clients Say",
  badge = (
    <Badge variant="outline" className="border-brand/30 text-brand">
      5-star rated by our clients
    </Badge>
  ),
  items = DEFAULT_TESTIMONIALS,
  className,
  autoplayMs = 7000,
}: TestimonialsProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = items.length;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused || count <= 1) return;
    timerRef.current = setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, autoplayMs);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused, count, autoplayMs]);

  if (count === 0) return null;

  const active = items[index];

  function goTo(next: number) {
    setIndex(((next % count) + count) % count);
  }

  return (
    <Section className={className}>
      <div className="max-w-container mx-auto flex flex-col items-center gap-10">
        <Stagger className="flex flex-col items-center gap-6">
          {badge !== false && <RevealItem>{badge}</RevealItem>}
          <RevealItem asChild>
            <h2 className="max-w-[560px] text-center text-3xl leading-tight font-semibold sm:text-5xl sm:leading-tight">
              {title}
            </h2>
          </RevealItem>
        </Stagger>

        <div
          className="flex w-full max-w-[880px] items-center gap-3 sm:gap-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => goTo(index - 1)}
            className="border-border bg-card hover:border-brand/40 hover:text-brand flex size-10 shrink-0 items-center justify-center rounded-full border shadow-sm transition-colors"
          >
            <ChevronLeftIcon className="size-5" />
          </button>

          <div className="relative flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -16, filter: "blur(4px)" }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="border-border bg-card glass-2 relative flex flex-col items-center gap-4 rounded-2xl border p-6 text-center shadow-xl sm:p-10"
              >
                <BorderBeam size={80} duration={7} borderWidth={1.25} />
                <QuoteIcon className="text-brand/20 absolute top-5 left-5 size-10 sm:size-14" />

                <div className="bg-brand/15 text-brand flex size-12 items-center justify-center rounded-full text-base font-semibold">
                  {initials(active.name)}
                </div>

                <div className="flex flex-col items-center gap-1">
                  <div className="font-semibold">{active.name}</div>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: active.rating }).map((_, i) => (
                      <StarIcon
                        key={i}
                        className="fill-brand text-brand size-4"
                      />
                    ))}
                  </div>
                  <div className="text-muted-foreground text-sm">
                    {active.location}
                  </div>
                </div>

                <p className="text-muted-foreground max-w-[640px] text-balance sm:text-lg">
                  &quot;{active.quote}&quot;
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => goTo(index + 1)}
            className="border-border bg-card hover:border-brand/40 hover:text-brand flex size-10 shrink-0 items-center justify-center rounded-full border shadow-sm transition-colors"
          >
            <ChevronRightIcon className="size-5" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          {items.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Go to testimonial from ${item.name}`}
              onClick={() => goTo(i)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === index ? "bg-brand w-6" : "bg-border w-1.5",
              )}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
