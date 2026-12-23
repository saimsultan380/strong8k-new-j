import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticleView } from "@/components/BlogArticleView";
import { getBlogBySlug } from "@/lib/blogs-content";
import { BRAND_ASSETS } from "@/lib/tokens";

const SLUG = "strong-8k-iptv-buffering-or-iptv-down";
const article = getBlogBySlug(SLUG);

export const metadata: Metadata = article
  ? {
      title: article.seoTitle,
      description: article.metaDescription,
      alternates: {
        canonical: article.canonical,
      },
      openGraph: {
        title: article.seoTitle,
        description: article.metaDescription,
        url: article.canonical,
        type: "article",
        publishedTime: article.publishedDate,
        images: [
          {
            url: article.image ?? BRAND_ASSETS.ogImagePng,
            width: BRAND_ASSETS.logoDimensions.og.width,
            height: BRAND_ASSETS.logoDimensions.og.height,
            alt: article.imageAlt ?? article.h1,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: article.seoTitle,
        description: article.metaDescription,
        images: [article.image ?? BRAND_ASSETS.ogImagePng],
      },
    }
  : {};

export default function Strong8kIptvBufferingOrDownPage() {
  if (!article) {
    notFound();
  }

  return <BlogArticleView article={article} />;
}
