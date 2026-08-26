import * as React from "react";

import { cn } from "@/lib/utils";

interface CodeLine {
  text: string;
  tone?: "default" | "comment" | "keyword" | "string" | "brand" | "muted";
}

export interface CodeWindowProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  lines?: CodeLine[];
}

const toneClasses: Record<NonNullable<CodeLine["tone"]>, string> = {
  default: "text-foreground/90",
  comment: "text-muted-foreground/70",
  keyword: "text-brand",
  string: "text-emerald-400",
  brand: "text-brand font-medium",
  muted: "text-muted-foreground",
};

const DEFAULT_LINES: CodeLine[] = [
  { text: "$ itwebdream create product", tone: "muted" },
  { text: "> stack: node · django · react · next.js · flutter", tone: "comment" },
  { text: "> installing dependencies...", tone: "comment" },
  { text: "✔ api        ready  http://localhost:8000", tone: "string" },
  { text: "✔ web        ready  http://localhost:3000", tone: "string" },
  { text: "✔ mobile     ready  expo://192.168.1.4:19000", tone: "string" },
  { text: "", tone: "default" },
  { text: "✔ your idea is now shippable.", tone: "brand" },
];

export function CodeWindow({
  className,
  title = "itwebdream — build.sh",
  lines = DEFAULT_LINES,
  ...props
}: CodeWindowProps) {
  return (
    <div
      data-slot="code-window"
      className={cn(
        "bg-background/95 flex w-full flex-col overflow-hidden rounded-xl",
        className,
      )}
      {...props}
    >
      <div className="border-border/50 flex items-center gap-2 border-b px-4 py-3">
        <span className="size-2.5 rounded-full bg-red-500/70" />
        <span className="size-2.5 rounded-full bg-yellow-500/70" />
        <span className="size-2.5 rounded-full bg-green-500/70" />
        <span className="text-muted-foreground ml-2 text-xs font-medium">
          {title}
        </span>
      </div>
      <div className="flex flex-col gap-1.5 px-6 py-6 text-left font-mono text-sm sm:text-base">
        {lines.map((line, i) => (
          <div
            key={i}
            className={cn(
              "whitespace-pre-wrap",
              toneClasses[line.tone ?? "default"],
            )}
          >
            {line.text || " "}
          </div>
        ))}
        <span className="bg-brand mt-1 h-4 w-2 animate-pulse" />
      </div>
    </div>
  );
}

export default CodeWindow;
