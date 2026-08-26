"use client";

import { Slot } from "@radix-ui/react-slot";
import { motion, type Variants } from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

const MotionSlot = motion.create(Slot);

const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASE },
  },
};

export const zoomItem: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: EASE },
  },
};

interface StaggerProps extends React.ComponentProps<typeof motion.div> {
  staggerDelay?: number;
  once?: boolean;
}

export function Stagger({
  className,
  staggerDelay = 0.12,
  once = true,
  children,
  ...props
}: StaggerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-80px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: staggerDelay } },
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface RevealItemProps extends React.ComponentProps<typeof motion.div> {
  asChild?: boolean;
}

export function RevealItem({
  className,
  variants = fadeUpItem,
  asChild,
  ...props
}: RevealItemProps) {
  const Comp = asChild ? MotionSlot : motion.div;
  return <Comp variants={variants} className={cn(className)} {...props} />;
}
