import React from "react";
import { SITE_CONTENT } from "@/lib/content";
import { Container } from "@/components/Container";
import { DeviceRow } from "@/components/DeviceRow";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 11 — Compatible IPTV Players (content.md lines 201–228).
 * 11-row architectural technical directory mapping platforms to recommended IPTV players.
 */
export function CompatiblePlayersSection() {
  const data = SITE_CONTENT.compatiblePlayers;

  return (
    <Section id="players" topDivider>
      <Container>
        <SectionHeader
          index={data.index}
          title={data.heading}
          description={data.intro}
          align="split"
        />

        <div className="mt-12 overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-1)] shadow-[var(--shadow-panel)] lg:mt-14">
          {/* Table Header Rail */}
          <div className="hidden border-b border-[var(--border)] bg-[var(--surface-2)] px-4 py-3.5 md:grid md:grid-cols-12 md:gap-6">
            <div className="micro-index pl-10 font-semibold text-[var(--accent-text)] md:col-span-4">
              {data.headers.platforms}
            </div>
            <div className="micro-index font-semibold text-[var(--accent-text)] md:col-span-8">
              {data.headers.players}
            </div>
          </div>

          {/* Mobile Visible Column Header */}
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 md:hidden">
            <span className="micro-index text-[var(--text-2)]">
              {data.headers.platforms}
            </span>
            <span className="micro-index text-[var(--text-2)]">
              {data.headers.players}
            </span>
          </div>

          <div className="px-4 sm:px-2">
            {data.rows.map((row, idx) => (
              <DeviceRow
                key={row.platform}
                indexLabel={String(idx + 1).padStart(2, "0")}
                platform={row.platform}
                details={row.players}
                mode="ledger"
                isNote={"isNote" in row ? row.isNote : false}
              />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
