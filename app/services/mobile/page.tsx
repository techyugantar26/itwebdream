import { BellIcon, GaugeIcon, RocketIcon, SmartphoneIcon, WifiOffIcon } from "lucide-react";
import type { Metadata } from "next";

import FlutterLogo from "../../../components/logos/flutter";
import ReactNativeLogo from "../../../components/logos/react-native";
import ServiceDetail from "../../../components/sections/service-detail/default";
import { siteConfig } from "../../../config/site";

export const metadata: Metadata = {
  title: "Mobile App Development",
  description: `Mobile app development services from ${siteConfig.name} — native-feeling iOS and Android apps built with Flutter and React Native.`,
};

export default function MobileAppDevelopmentPage() {
  return (
    <ServiceDetail
      badge="Mobile App Development"
      title="Native-feeling apps for iOS and Android"
      description="We build cross-platform mobile apps with Flutter and React Native that feel native, ship fast, and stay in sync with your web and backend."
      techStack={[
        { image: FlutterLogo, name: "Flutter" },
        { image: ReactNativeLogo, name: "React Native" },
      ]}
      features={[
        {
          icon: <SmartphoneIcon className="size-5 stroke-1" />,
          title: "Cross-platform",
          description: "One codebase, native performance on iOS and Android",
        },
        {
          icon: <WifiOffIcon className="size-5 stroke-1" />,
          title: "Offline support",
          description: "Works reliably even with a spotty connection",
        },
        {
          icon: <BellIcon className="size-5 stroke-1" />,
          title: "Push notifications",
          description: "Keep users engaged with real-time updates",
        },
        {
          icon: <RocketIcon className="size-5 stroke-1" />,
          title: "App store deployment",
          description: "We handle submission to the App Store and Google Play",
        },
        {
          icon: <GaugeIcon className="size-5 stroke-1" />,
          title: "Performance tuning",
          description: "Smooth, responsive interactions on every device",
        },
      ]}
      deliverables={[
        "Source code & documentation",
        "App Store & Play Store submission",
        "30 days of post-launch support",
        "Crash reporting & analytics setup",
      ]}
      ctaTitle="Ready to bring your app idea to iOS and Android?"
    />
  );
}
