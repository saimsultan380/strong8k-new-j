import React from "react";
import { HeroSection } from "@/sections/HeroSection";
import { ProviderOverviewSection } from "@/sections/ProviderOverviewSection";
import { PricingPlansSection } from "@/sections/PricingPlansSection";
import { WhatIsStrongSection } from "@/sections/WhatIsStrongSection";
import { EntertainmentSection } from "@/sections/EntertainmentSection";
import { KeyFeaturesSection } from "@/sections/KeyFeaturesSection";
import { PriceComparisonSection } from "@/sections/PriceComparisonSection";
import { FreeTrialSection } from "@/sections/FreeTrialSection";
import { ActivationStepsSection } from "@/sections/ActivationStepsSection";
import { CompatibleDevicesSection } from "@/sections/CompatibleDevicesSection";
import { CompatiblePlayersSection } from "@/sections/CompatiblePlayersSection";
import { ResellerPanelSection } from "@/sections/ResellerPanelSection";
import { FaqSection } from "@/sections/FaqSection";
import { ClosingCtaSection } from "@/sections/ClosingCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProviderOverviewSection />
      <PricingPlansSection />
      <WhatIsStrongSection />
      <EntertainmentSection />
      <KeyFeaturesSection />
      <PriceComparisonSection />
      <FreeTrialSection />
      <ActivationStepsSection />
      <CompatibleDevicesSection />
      <CompatiblePlayersSection />
      <ResellerPanelSection />
      <FaqSection />
      <ClosingCtaSection />
    </>
  );
}
