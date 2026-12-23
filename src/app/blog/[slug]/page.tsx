import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ArticleDetailClient from "@/components/blog/ArticleDetailClient";
import {
  getAllPublishedArticles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/blog/repository";
import {
  buildArticleJsonLd,
  buildArticleMetadata,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from "@/lib/blog/seo";
import { getSiteUrl } from "@/lib/blog/categories";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = getAllPublishedArticles();
  if (articles.length === 0) {
    return [{ slug: "_placeholder" }];
  }
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return {
      title: "Article Not Found | Ultra Pro One Insurance Solutions",
      robots: { index: false, follow: false },
    };
  }
  return buildArticleMetadata(article);
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles(article, 3);
  const siteUrl = getSiteUrl();

  const articleJsonLd = buildArticleJsonLd(article);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: siteUrl },
    { name: "Blog", url: `${siteUrl}/blog` },
    { name: article.categoryName, url: `${siteUrl}/blog/category/${article.category}` },
    { name: article.title, url: `${siteUrl}/blog/${article.slug}` },
  ]);
  const faqJsonLd = buildFaqJsonLd(article);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <ArticleDetailClient article={article} relatedArticles={relatedArticles} />
    </>
  );
}
