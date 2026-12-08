import React from "react";
import Image from "next/image";
import { SITE_CONTENT } from "@/lib/content";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { DeviceRow } from "@/components/DeviceRow";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import {
  IconAndroidPhone,
  IconAppleDevice,
  IconDesktopLaptop,
  IconFirestick,
  IconReceiver,
  IconRoku,
  IconSmartTv,
  IconStbMag,
  IconTvBox,
} from "@/components/CustomIcons";

const PLATFORM_ICONS: React.ReactNode[] = [
  <IconFirestick key="fire" className="h-12 w-12" />,
  <IconAndroidPhone key="android" className="h-12 w-12" />,
  <IconTvBox key="box" className="h-12 w-12" />,
  <IconSmartTv key="smarttv" className="h-12 w-12" />,
  <IconRoku key="roku" className="h-12 w-12" />,
  <IconAppleDevice key="ios" className="h-12 w-12" />,
  <IconDesktopLaptop key="desktop" className="h-12 w-12" />,
  <IconStbMag key="mag" className="h-12 w-12" />,
  <IconReceiver key="enigma" className="h-12 w-12" />,
];

/**
 * Section 10 — Compatible Devices & Supported Platforms (content.md lines 162–196).
 * Features the uploaded Strong 8K multi-device 3D showcase above the 9-platform directory.
 */
export function CompatibleDevicesSection() {
  const data = SITE_CONTENT.compatibleDevices;

  return (
    <Section id="devices" topDivider>
      <Container>
        <SectionHeader
          index={data.index}
          title={data.heading}
          description={data.intro}
          align="split"
        />

        {/* Strong 8K Multi-Device 3D Showcase Graphic */}
        <div
          data-reveal
          className="mt-10 flex items-center justify-center lg:mt-12"
        >
          <Image
            src={BRAND_ASSETS.devicesGraphicWebp}
            alt="Strong 8K IPTV compatible devices — Smart TV, Laptop, Tablet, Smartphone, Streaming Box and Firestick"
            width={BRAND_ASSETS.logoDimensions.devicesGraphic.width}
            height={BRAND_ASSETS.logoDimensions.devicesGraphic.height}
            sizes="(max-width: 1024px) 100vw, 960px"
            className="h-auto w-full max-w-[920px] object-contain drop-shadow-[0_24px_48px_rgba(175,104,25,0.20)]"
          />
        </div>

        {/* 9-Platform Hardware Directory */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.devices.map((dev, idx) => (
            <DeviceRow
              key={dev.platform}
              indexLabel={String(idx + 1).padStart(2, "0")}
              platform={dev.platform}
              details={dev.models}
              icon={PLATFORM_ICONS[idx]}
              mode="card"
            />
          ))}
        </div>

        <div
          data-reveal
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
        >
          <Button
            variant="secondary"
            href={data.guideCta.href}
            isPlaceholder={data.guideCta.isPlaceholder}
          >
            {data.guideCta.label}
          </Button>
          <Button
            variant="primary"
            href={data.trialCta.href}
            isPlaceholder={data.trialCta.isPlaceholder}
            showWhatsApp
            showArrow
          >
            {data.trialCta.label}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
