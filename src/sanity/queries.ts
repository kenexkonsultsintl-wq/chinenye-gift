import { cacheLife, cacheTag } from "next/cache";
import type { PortableTextProps } from "@portabletext/react";
import { client } from "./client";

export type ArticleSummary = {
  _id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  coverUrl: string | null;
  coverAlt: string | null;
};

export type Article = ArticleSummary & {
  body: PortableTextProps["value"] | null;
  seoTitle: string | null;
  seoDescription: string | null;
};

export type GalleryItem = {
  _id: string;
  url: string;
  alt: string;
  caption: string | null;
  eventDate: string | null;
};

export const categoryLabels: Record<string, string> = {
  entrepreneurship: "Entrepreneurship",
  "people-and-work": "People & Work",
  "business-systems": "Business Systems",
  "growth-and-sales": "Growth & Sales",
  "career-and-employability": "Career & Employability",
};

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const articleFields = `
  _id,
  title,
  "slug": slug.current,
  category,
  excerpt,
  publishedAt,
  "updatedAt": _updatedAt,
  "coverUrl": coverImage.asset->url,
  "coverAlt": coverImage.alt
`;

export async function getArticles(): Promise<ArticleSummary[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("sanity");
  return client.fetch<ArticleSummary[]>(
    `*[_type == "article" && defined(slug.current)] | order(publishedAt desc) { ${articleFields} }`
  );
}

export async function getArticleSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("sanity");
  return client.fetch<string[]>(
    `*[_type == "article" && defined(slug.current)].slug.current`
  );
}

export async function getArticle(slug: string): Promise<Article | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("sanity");
  return client.fetch<Article | null>(
    `*[_type == "article" && slug.current == $slug][0]{
      ${articleFields},
      seoTitle,
      seoDescription,
      body[]{ ..., _type == "image" => { ..., "url": asset->url } }
    }`,
    { slug }
  );
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("sanity");
  return client.fetch<GalleryItem[]>(
    `*[_type == "galleryItem" && defined(image.asset)] | order(eventDate desc, _createdAt desc) {
      _id,
      "url": image.asset->url,
      alt,
      caption,
      eventDate
    }`
  );
}