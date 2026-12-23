import React from "react";
import BlogHomeClient from "@/components/blog/BlogHomeClient";
import {
  getAllPublishedSummaries,
  getCategoryCounts,
  getFeaturedArticles,
  getPopularArticles,
  includeStagingInBuild,
} from "@/lib/blog/repository";
import { buildBlogIndexMetadata, buildBreadcrumbJsonLd } from "@/lib/blog/seo";
import { getSiteUrl } from "@/lib/blog/categories";

export const metadata = buildBlogIndexMetadata();

export default function BlogIndexPage() {
  const articles = getAllPublishedSummaries();
  const featured = getFeaturedArticles(3);
  const popular = getPopularArticles(5);
  const categoryCounts = getCategoryCounts();
  const isStagingPreview = includeStagingInBuild();

  const siteUrl = getSiteUrl();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: siteUrl },
    { name: "Medical Insurance Resource Center", url: `${siteUrl}/blog` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <BlogHomeClient
        articles={articles}
        featured={featured}
        popular={popular}
        categoryCounts={categoryCounts}
        isStagingPreview={isStagingPreview}
      />
    </>
  );
}
