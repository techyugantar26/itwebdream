import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { ReactNode } from "react";

import { siteConfig } from "@/config/site";

import { Section } from "../../ui/section";
import { ContactForm } from "./contact-form";

interface ContactInfoItem {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
}

interface ContactProps {
  title?: string | false;
  description?: string | false;
  items?: ContactInfoItem[] | false;
  className?: string;
}

const DEFAULT_ITEMS: ContactInfoItem[] = [
  {
    icon: <MailIcon className="size-5" />,
    label: "Email",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
  },
  {
    icon: <PhoneIcon className="size-5" />,
    label: "Phone",
    value: siteConfig.contact.phone,
    href: `tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`,
  },
  {
    icon: <MapPinIcon className="size-5" />,
    label: "Address",
    value: siteConfig.contact.address,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.contact.address)}`,
  },
];

export default function Contact({
  title = "Get In Touch",
  description = "Ready to start your project? Contact us today for a free consultation.",
  items = DEFAULT_ITEMS,
  className,
}: ContactProps) {
  return (
    <Section className={className}>
      <div className="max-w-container mx-auto flex flex-col gap-12">
        {(title !== false || description !== false) && (
          <div className="flex flex-col items-center gap-4 text-center">
            {title !== false && (
              <h1 className="text-3xl leading-tight font-semibold text-balance sm:text-5xl sm:leading-tight">
                {title}
              </h1>
            )}
            {description !== false && (
              <p className="text-muted-foreground max-w-[600px] text-balance sm:text-lg">
                {description}
              </p>
            )}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start lg:gap-10">
          <ContactForm />

          {items !== false && items.length > 0 && (
            <div className="border-border bg-card flex flex-col gap-6 rounded-xl border p-6 sm:p-8">
              <h2 className="text-lg font-semibold">Contact information</h2>
              <div className="flex flex-col gap-5">
                {items.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.label === "Address" ? "_blank" : undefined}
                    rel={item.label === "Address" ? "noreferrer" : undefined}
                    className="group flex items-start gap-4"
                  >
                    <div className="bg-brand/15 text-brand flex size-10 shrink-0 items-center justify-center rounded-lg">
                      {item.icon}
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <div className="text-sm font-semibold">{item.label}</div>
                      <div className="text-muted-foreground group-hover:text-foreground text-sm text-balance transition-colors">
                        {item.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
