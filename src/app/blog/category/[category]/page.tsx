import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CategoryPageClient from "@/components/blog/CategoryPageClient";
import {
  BLOG_CATEGORIES,
  getCategoryBySlug,
  getSiteUrl,
} from "@/lib/blog/categories";
import { getArticlesByCategory } from "@/lib/blog/repository";
import { buildBreadcrumbJsonLd, buildCategoryMetadata } from "@/lib/blog/seo";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return BLOG_CATEGORIES.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return { title: "Category Not Found" };
  }
  return buildCategoryMetadata(category);
}

export default async function BlogCategoryPage({ params }: CategoryPageProps) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const articles = getArticlesByCategory(category.slug);
  const siblingCategories = BLOG_CATEGORIES.filter(
    (c) => c.group === category.group && c.slug !== category.slug
  );

  const siteUrl = getSiteUrl();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: siteUrl },
    { name: "Blog", url: `${siteUrl}/blog` },
    { name: category.name, url: `${siteUrl}/blog/category/${category.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <CategoryPageClient
        category={category}
        articles={articles}
        siblingCategories={siblingCategories}
      />
    </>
  );
}
