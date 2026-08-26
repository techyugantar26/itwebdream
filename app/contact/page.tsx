import type { Metadata } from "next";

import Contact from "../../components/sections/contact/default";
import ContactHero from "../../components/sections/hero/contact";
import { siteConfig } from "../../config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name}. ${siteConfig.description}`,
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <Contact title={false} description={false} />
    </>
  );
}
