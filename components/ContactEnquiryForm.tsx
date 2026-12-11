"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle } from "@phosphor-icons/react";
import { SUPPORT_CONTENT } from "@/lib/support-content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { OfficialWhatsAppIcon } from "./FloatingWhatsApp";

/**
 * Interactive Strong 8K IPTV Enquiry Form.
 * Collects all requested fields, formats a clean Strong 8K IPTV message,
 * pushes a GTM/GA4 event, and opens WhatsApp directly (+447848476242).
 */
export function ContactEnquiryForm() {
  const formContent = SUPPORT_CONTENT.directSupportAndForm.form;

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [deviceType, setDeviceType] = useState("");
  const [iptvPlayer, setIptvPlayer] = useState("");
  const [enquiryType, setEnquiryType] = useState<string>(
    formContent.enquiryOptions[0]
  );
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const lines = [
      `Hi Strong 8K IPTV,`,
      `Enquiry Type: ${enquiryType}`,
      `Name: ${fullName.trim()}`,
      `Email: ${email.trim()}`,
      whatsapp.trim() ? `WhatsApp: ${whatsapp.trim()}` : null,
      `Device Type: ${deviceType.trim()}`,
      iptvPlayer.trim() ? `IPTV Player: ${iptvPlayer.trim()}` : null,
      `Message: ${message.trim()}`,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join("\n"));

    if (typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "whatsapp_click",
        button_text: `Contact Form: ${enquiryType}`,
        link_url: url,
        page_path: window.location.pathname,
      });
      if (typeof window.gtag === "function") {
        window.gtag("event", "whatsapp_click", {
          event_category: "engagement",
          event_label: `Contact Form: ${enquiryType}`,
          link_url: url,
          page_path: window.location.pathname,
        });
      }
      window.open(url, "_blank", "noopener,noreferrer");
    }

    setSubmitted(true);
  };

  const inputClass =
    "mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-[length:var(--text-sm)] text-[var(--text)] placeholder:text-[var(--text-2)]/60 transition-colors focus:border-[var(--gold-500)] focus:outline-none";

  const labelClass =
    "block font-heading-editorial text-xs font-semibold text-[var(--text)]";

  return (
    <form
      onSubmit={handleSubmit}
      className="luxury-card rounded-[var(--radius-lg)] p-6 sm:p-8"
    >
      <h3 className="font-heading-editorial text-xl font-semibold text-[var(--text)] sm:text-2xl">
        {formContent.heading}
      </h3>
      <p className="mt-2 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
        {formContent.intro}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-full-name" className={labelClass}>
            Full Name
          </label>
          <input
            id="contact-full-name"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-whatsapp" className={labelClass}>
            WhatsApp Number (Optional)
          </label>
          <input
            id="contact-whatsapp"
            name="whatsapp"
            type="tel"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="+44 ..."
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-device" className={labelClass}>
            Device Type
          </label>
          <input
            id="contact-device"
            name="deviceType"
            type="text"
            required
            value={deviceType}
            onChange={(e) => setDeviceType(e.target.value)}
            placeholder="e.g. Firestick 4K, Samsung Smart TV"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-player" className={labelClass}>
            IPTV Player (Optional)
          </label>
          <input
            id="contact-player"
            name="iptvPlayer"
            type="text"
            value={iptvPlayer}
            onChange={(e) => setIptvPlayer(e.target.value)}
            placeholder="e.g. TiviMate, IBO Player, Smarters"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-enquiry-type" className={labelClass}>
            Enquiry Type
          </label>
          <select
            id="contact-enquiry-type"
            name="enquiryType"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value)}
            className={inputClass}
          >
            {formContent.enquiryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className={labelClass}>
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe what you need help with..."
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="btn-gold-metallic inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[#F5C567]/60 px-6 py-3 text-[length:var(--text-sm)] font-semibold transition-transform duration-[var(--duration-fast)] hover:-translate-y-[2px]"
        >
          <OfficialWhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-[#14110B]" />
          <span>{formContent.submitLabel}</span>
          <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
        </button>

        {submitted && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-text)]">
            <CheckCircle size={16} weight="bold" aria-hidden="true" />
            Enquiry opened in WhatsApp
          </span>
        )}
      </div>

      <p className="mt-4 text-[length:var(--text-xs)] leading-relaxed text-[var(--text-2)]">
        {formContent.disclaimer}
      </p>
    </form>
  );
}
