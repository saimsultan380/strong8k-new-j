import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ImageSquare } from "@phosphor-icons/react/dist/ssr";
import { BLOG_ARTICLES } from "@/lib/blogs-content";
import { BRAND_ASSETS } from "@/lib/tokens";
import { WHATSAPP_LINKS } from "@/lib/whatsapp";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Motif8K } from "@/components/Motif8K";
import { Section } from "@/components/Section";

const CANONICAL_BLOGS = "https://strong8kiptv-uk.com/blogs/";

export const metadata: Metadata = {
  title: "Strong 8K IPTV Blogs & Streaming Guides | Strong 8K",
  description:
    "Explore Strong 8K IPTV guides, multi-device connection walkthroughs, setup tips, and streaming tutorials on the Strong 8K IPTV blog.",
  alternates: {
    canonical: CANONICAL_BLOGS,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: CANONICAL_BLOGS,
    siteName: "Strong 8K IPTV",
    title: "Strong 8K IPTV Blogs & Streaming Guides | Strong 8K",
    description:
      "Explore Strong 8K IPTV guides, multi-device connection walkthroughs, setup tips, and streaming tutorials on the Strong 8K IPTV blog.",
    images: [
      {
        url: BRAND_ASSETS.ogImagePng,
        width: BRAND_ASSETS.logoDimensions.og.width,
        height: BRAND_ASSETS.logoDimensions.og.height,
        alt: "Strong 8K IPTV Blogs & Streaming Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Strong 8K IPTV Blogs & Streaming Guides | Strong 8K",
    description:
      "Explore Strong 8K IPTV guides, multi-device connection walkthroughs, setup tips, and streaming tutorials on the Strong 8K IPTV blog.",
    images: [BRAND_ASSETS.ogImagePng],
  },
};

export default function BlogsIndexPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://strong8kiptv-uk.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blogs",
        item: CANONICAL_BLOGS,
      },
    ],
  };

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Strong 8K IPTV Blogs & Guides",
    url: CANONICAL_BLOGS,
    blogPost: BLOG_ARTICLES.map((post) => ({
      "@type": "BlogPosting",
      headline: post.h1,
      description: post.metaDescription,
      url: post.canonical,
      datePublished: post.publishedDate,
      image: post.image
        ? `https://strong8kiptv-uk.com${post.image}`
        : `https://strong8kiptv-uk.com${BRAND_ASSETS.ogImagePng}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbJsonLd, blogJsonLd]),
        }}
      />

      {/* Editorial Magazine Header */}
      <section className="relative overflow-hidden bg-[var(--bg)] pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
          style={{ background: "var(--gold-soft-glow)" }}
        />

        <Container className="relative z-10">
          <div className="relative w-full">
            <Motif8K
              variant="filled"
              className="pointer-events-none absolute -top-6 right-0 w-[280px] opacity-70 sm:-top-10 sm:w-[440px]"
            />

            <div className="relative z-10 mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3.5 py-1 shadow-[var(--shadow-card)]">
              <span aria-hidden="true" className="gold-sphere-3d h-2 w-2" />
              <span className="micro-index text-[10px] font-semibold text-[var(--text)]">
                STRONG 8K · EDITORIAL GUIDES &amp; BLOGS
              </span>
            </div>

            <h1 className="relative z-10 max-w-4xl font-display-editorial text-3xl font-semibold text-[var(--text)] sm:text-5xl lg:text-6xl">
              Strong <span className="text-gold-metallic">8K</span> Streaming
              Journal &amp; Setup{" "}
              <span className="text-gold-metallic">Blogs</span>
            </h1>

            <p className="relative z-10 mt-4 max-w-2xl text-[length:var(--text-lead)] leading-relaxed text-[var(--text-2)]">
              In-depth tutorials, multi-device connection walkthroughs, device
              setup guides, and troubleshooting articles crafted to help you get
              the most out of your Strong 8K IPTV experience.
            </p>
          </div>
        </Container>
      </section>

      {/* 3-Column Row Grid (ready for additional blogs) */}
      <Section id="blog-articles" className="!pt-4 sm:!pt-6">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-[var(--grid-gap)]">
            {BLOG_ARTICLES.map((post, idx) => (
              <article
                key={post.slug}
                data-reveal
                className="luxury-card group flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-lg)]"
              >
                <div>
                  <Link
                    href={post.href}
                    aria-label={post.cardTitle}
                    className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden border-b border-[var(--border)] bg-[var(--surface-2)]"
                  >
                    {post.image ? (
                      <Image
                        src={post.image}
                        alt={post.imageAlt ?? post.cardTitle}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <>
                        <ImageSquare
                          size={32}
                          weight="thin"
                          aria-hidden="true"
                          className="text-[var(--accent-text)] opacity-60 transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="micro-index mt-2 text-[10px] text-[var(--text-2)]">
                          IMAGE SLOT · {String(idx + 1).padStart(2, "0")}
                        </span>
                      </>
                    )}
                  </Link>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="micro-index inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--accent-text)]">
                        <span
                          aria-hidden="true"
                          className="gold-sphere-3d h-1.5 w-1.5"
                        />
                        {post.category}
                      </span>
                      <span className="micro-index text-[10px] text-[var(--text-2)]">
                        {post.readTime}
                      </span>
                    </div>

                    <h2 className="mt-4 font-heading-editorial text-lg font-semibold leading-snug text-[var(--text)] transition-colors group-hover:text-[var(--accent-text)] sm:text-xl">
                      <Link href={post.href}>{post.cardTitle}</Link>
                    </h2>

                    <p className="mt-2.5 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                      {post.cardExcerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <Link
                    href={post.href}
                    className="btn-gold-metallic inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[#F5C567]/60 px-4 py-2.5 text-xs font-semibold transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-[2px]"
                  >
                    <span>Read Full Guide</span>
                    <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Bottom Subscription & Trial Band */}
      <Section id="blogs-cta" className="!pt-4">
        <Container>
          <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--gold-500)]/65 bg-[var(--surface-2)] p-7 shadow-[var(--shadow-panel)] sm:p-10">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: "var(--gold-soft-glow)" }}
            />
            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <span className="micro-index font-semibold text-[var(--accent-text)]">
                  STRONG 8K IPTV
                </span>
                <h2 className="font-heading-editorial text-2xl font-semibold text-[var(--text)] sm:text-3xl">
                  Ready to Stream with{" "}
                  <span className="text-gold-metallic">Strong 8K IPTV</span>?
                </h2>
                <p className="text-[length:var(--text-body)] leading-relaxed text-[var(--text-2)]">
                  Start with a 24-hour free trial with no card required, or
                  compare our 1, 3, 6, and 12-month UK subscription plans with
                  instant WhatsApp activation.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="primary"
                  href="/strong-8k-subscription/"
                  showArrow
                >
                  View 8K Subscription Plans
                </Button>
                <Button
                  variant="secondary"
                  href={WHATSAPP_LINKS.freeTrial}
                  showWhatsApp
                >
                  24-Hour Free Trial
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
