import type { Metadata } from "next";
import { AGENCY_CONFIG } from "@/lib/data";
import { getSiteUrl } from "./categories";
import { BlogArticle, BlogCategory } from "./types";

export function buildBlogIndexMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/blog`;
  const title = `Medical Insurance Resource Center | ${AGENCY_CONFIG.name}`;
  const description =
    "In-depth, fact-checked guides on Medicare, Affordable Care Act Marketplace plans, Covered California subsidies, deductibles, claims, and small business health insurance.";

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: AGENCY_CONFIG.name,
      locale: "en_US",
      images: [
        {
          url: `${siteUrl}/logo.png`,
          width: 1200,
          height: 630,
          alt: `${AGENCY_CONFIG.name} Medical Insurance Resource Center`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function buildCategoryMetadata(category: BlogCategory): Metadata {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/blog/category/${category.slug}`;
  const title = `${category.name} Guides & Articles | ${AGENCY_CONFIG.shortName}`;
  const description = `${category.description} Fact-checked health insurance resources from ${AGENCY_CONFIG.name}.`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: AGENCY_CONFIG.name,
      locale: "en_US",
    },
  };
}

export function buildArticleMetadata(article: BlogArticle): Metadata {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/blog/${article.slug}`;
  const imageUrl = article.featuredImage.url.startsWith("http")
    ? article.featuredImage.url
    : `${siteUrl}${article.featuredImage.url}`;

  return {
    title: article.seoTitle,
    description: article.metaDescription,
    keywords: [article.primaryKeyword, ...article.secondaryKeywords],
    authors: [{ name: article.author.name }],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: article.seoTitle,
      description: article.metaDescription,
      url,
      type: "article",
      siteName: AGENCY_CONFIG.name,
      locale: "en_US",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      section: article.categoryName,
      tags: article.tags,
      images: [
        {
          url: imageUrl,
          width: article.featuredImage.width,
          height: article.featuredImage.height,
          alt: article.featuredImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.metaDescription,
      images: [imageUrl],
    },
    robots:
      article.status === "staging"
        ? { index: false, follow: false }
        : { index: true, follow: true },
  };
}

export function buildArticleJsonLd(article: BlogArticle) {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/blog/${article.slug}`;
  const imageUrl = article.featuredImage.url.startsWith("http")
    ? article.featuredImage.url
    : `${siteUrl}${article.featuredImage.url}`;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    image: [imageUrl],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    wordCount: article.wordCount,
    articleSection: article.categoryName,
    keywords: [article.primaryKeyword, ...article.secondaryKeywords].join(", "),
    inLanguage: "en-US",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Organization",
      name: article.author.name,
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: AGENCY_CONFIG.name,
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
      },
    },
    citation: article.sources.map((s) => s.url),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildFaqJsonLd(article: BlogArticle) {
  if (!article.faqs || article.faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
