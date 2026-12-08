import React from "react";
import { SITE_CONTENT } from "@/lib/content";
import { Container } from "@/components/Container";
import { FeatureBlock } from "@/components/FeatureBlock";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import {
  IconAntiFreeze,
  IconEasySetup,
  IconEpgCatchup,
  IconFlexiblePlans,
  IconLibrary,
  IconMultiDevice,
  IconStreamQuality,
  IconSupport,
} from "@/components/CustomIcons";

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  library: <IconLibrary className="h-12 w-12" />,
  quality: <IconStreamQuality className="h-12 w-12" />,
  antifreeze: <IconAntiFreeze className="h-12 w-12" />,
  epg: <IconEpgCatchup className="h-12 w-12" />,
  setup: <IconEasySetup className="h-12 w-12" />,
  plans: <IconFlexiblePlans className="h-12 w-12" />,
  devices: <IconMultiDevice className="h-12 w-12" />,
  support: <IconSupport className="h-12 w-12" />,
};

/**
 * Section 05 — 8 Key Features (content.md lines 250–267).
 * Variable-span 12-column Bento Grid with realistic 3D metallic-gold icon tiles.
 */
export function KeyFeaturesSection() {
  const data = SITE_CONTENT.keyFeatures;

  return (
    <Section id="features" topDivider>
      <Container>
        <SectionHeader
          index={data.index}
          title={data.heading}
          description={data.intro}
          align="split"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
          {data.features.map((feat, idx) => (
            <FeatureBlock
              key={feat.id}
              indexLabel={`0${idx + 1} · 8K`}
              title={feat.title}
              description={feat.description}
              icon={FEATURE_ICONS[feat.id]}
              featured={"featured" in feat ? feat.featured : false}
              layout={feat.id === "support" ? "horizontal" : "vertical"}
              className={[
                feat.id === "support" ? "md:col-span-2" : "",
                feat.span,
              ]
                .filter(Boolean)
                .join(" ")}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
