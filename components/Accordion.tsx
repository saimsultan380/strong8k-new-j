"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "@phosphor-icons/react";
import { MOTION_TOKENS } from "@/lib/motion";

export interface AccordionItemData {
  id: string;
  question: string;
  answer: string;
}

export interface AccordionProps {
  items: readonly AccordionItemData[];
  defaultOpenId?: string;
}

/**
 * Accessible WAI-ARIA FAQ Accordion.
 * Full keyboard support (Enter, Space, ArrowUp, ArrowDown, Home, End),
 * 44px+ touch targets, and restrained Framer Motion height reveal.
 */
export function Accordion({ items, defaultOpenId }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenId ?? items[0]?.id ?? null
  );
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = items.length;
    if (count === 0) return;

    let nextIndex: number | null = null;
    if (event.key === "ArrowDown") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowUp") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      triggerRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const buttonId = `${item.id}-trigger`;
        const panelId = `${item.id}-panel`;

        return (
          <div key={item.id} className="group">
            <h3>
              <button
                ref={(el) => {
                  triggerRefs.current[idx] = el;
                }}
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() =>
                  setOpenId((prev) => (prev === item.id ? null : item.id))
                }
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors duration-[var(--duration-fast)] hover:text-[var(--accent-text)]"
              >
                <span className="font-heading-editorial text-base font-semibold leading-snug text-current sm:text-[1.0625rem]">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={[
                    "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border transition-colors duration-[var(--duration-fast)]",
                    isOpen
                      ? "border-[var(--accent-hairline)] bg-[var(--surface-2)] text-[var(--accent-text)]"
                      : "border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-2)] group-hover:border-[var(--accent-hairline)]",
                  ].join(" ")}
                >
                  {isOpen ? (
                    <Minus size={16} weight="regular" />
                  ) : (
                    <Plus size={16} weight="regular" />
                  )}
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: MOTION_TOKENS.ui.accordionDuration,
                    ease: MOTION_TOKENS.ease.framerEditorial,
                  }}
                  className="overflow-hidden"
                >
                  <div className="pb-5 pr-10">
                    <p className="max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
