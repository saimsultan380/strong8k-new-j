import React from "react";
import { SITE_CONTENT } from "@/lib/content";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import {
  IconEasySetup,
  IconFlexiblePlans,
  IconLibrary,
  IconStreamQuality,
} from "@/components/CustomIcons";

const STEP_ICONS = [
  <IconFlexiblePlans key="s1" className="h-12 w-12" />,
  <IconLibrary key="s2" className="h-12 w-12" />,
  <IconEasySetup key="s3" className="h-12 w-12" />,
  <IconStreamQuality key="s4" className="h-12 w-12" />,
];

/**
 * Section 09 — 4-Step Activation Process (content.md lines 269–281).
 */
export function ActivationStepsSection() {
  const data = SITE_CONTENT.activationSteps;

  return (
    <Section id="activation" topDivider>
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index={data.index}
            title={data.heading}
            description={data.intro}
          />

          <div
            data-reveal
            className="flex shrink-0 flex-wrap items-center gap-3"
          >
            <Button
              variant="secondary"
              href={data.contactCta.href}
              isPlaceholder={data.contactCta.isPlaceholder}
            >
              {data.contactCta.label}
            </Button>
            <Button
              variant="primary"
              href={data.trialCta.href}
              isPlaceholder={data.trialCta.isPlaceholder}
              showArrow
            >
              {data.trialCta.label}
            </Button>
          </div>
        </div>

        <ol
          role="list"
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-[var(--grid-gap)]"
        >
          {data.steps.map((step, idx) => (
            <li
              key={step.number}
              data-reveal
              className="luxury-card group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-md)] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  {STEP_ICONS[idx]}
                  <span className="font-display-editorial tabular-figures text-gold-metallic text-3xl font-semibold">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
