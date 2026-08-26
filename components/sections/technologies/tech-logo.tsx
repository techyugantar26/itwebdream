import { cn } from "@/lib/utils";

interface TechLogoProps {
  slug: string;
  name: string;
  size?: number;
  className?: string;
}

export function TechLogo({ slug, name, size = 26, className }: TechLogoProps) {
  return (
    <span
      className={cn(
        "ring-border/50 flex size-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1",
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- third-party SVG icon, not a Next-optimizable local asset */}
      <img
        src={`https://cdn.simpleicons.org/${slug}`}
        alt={`${name} logo`}
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        style={{ width: size, height: size }}
        className="object-contain"
      />
    </span>
  );
}
