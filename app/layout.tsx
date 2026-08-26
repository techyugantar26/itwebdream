import "@/app/globals.css";

import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";

import { inter } from "@/lib/fonts";

import ItWebDreamLogo from "../components/logos/itwebdream";
import Footer from "../components/sections/footer/default";
import Navbar from "../components/sections/navbar/default";
import { LayoutLines } from "../components/ui/layout-lines";
import { siteConfig } from "../config/site";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  metadataBase: new URL(siteConfig.url),
  description: siteConfig.description,
  keywords: [
    "Software development company",
    "Web development",
    "Mobile app development",
    "Node.js",
    "Django",
    "React",
    "Next.js",
    "Flutter",
    "React Native",
    "Custom software",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@itwebdream",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
};

const NAV_LINKS = [
  { text: "About", href: "/about" },
  { text: "Services", href: "/services" },
  { text: "Technologies", href: "/technologies" },
  { text: "Reviews", href: "/#testimonials" },
  { text: "Work", href: "/#stats" },
  { text: "FAQ", href: "/#faq" },
];

const CustomNavigation = () => (
  <nav className="hidden items-center gap-6 md:flex">
    {NAV_LINKS.map((link) => (
      <a
        key={link.href}
        href={link.href}
        className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
      >
        {link.text}
      </a>
    ))}
  </nav>
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="dark"
      style={{ colorScheme: "dark" }}
      suppressHydrationWarning
    >
      <body className={`${inter.variable} bg-background font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <main className="bg-background text-foreground min-h-screen w-full">
            <LayoutLines />
            <Navbar
              logo={<ItWebDreamLogo />}
              name={siteConfig.name}
              homeUrl="/"
              mobileLinks={NAV_LINKS}
              actions={[
                { text: "Contact", href: "/contact", isButton: false },
                {
                  text: "Get a Free Quote",
                  href: siteConfig.getStartedUrl,
                  isButton: true,
                  variant: "default",
                },
              ]}
              customNavigation={<CustomNavigation />}
              showModeToggle
            />

            {children}

            <Footer
              logo={<ItWebDreamLogo />}
              name={siteConfig.name}
              columns={[
                {
                  title: "Services",
                  links: [
                    { text: "Web Development", href: "/services/web" },
                    { text: "Mobile Apps", href: "/services/mobile" },
                    { text: "Backend & APIs", href: "/services/backend" },
                    { text: "All Services", href: "/services" },
                  ],
                },
                {
                  title: "Company",
                  links: [
                    { text: "About Us", href: "/about" },
                    { text: "Technologies", href: "/technologies" },
                    { text: "Reviews", href: "/#testimonials" },
                    { text: "Our Work", href: "/#stats" },
                    { text: "FAQ", href: "/#faq" },
                  ],
                },
                {
                  title: "Contact",
                  links: [
                    { text: "Contact Us", href: "/contact" },
                    { text: "Email", href: siteConfig.links.email },
                    { text: "LinkedIn", href: siteConfig.links.linkedin },
                    { text: "GitHub", href: siteConfig.links.github },
                  ],
                },
              ]}
              copyright={`© 2026 ${siteConfig.name}. All rights reserved`}
              policies={[
                { text: "Privacy Policy", href: "#" },
                { text: "Terms of Service", href: "#" },
              ]}
            />
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
