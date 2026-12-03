import type { Metadata } from "next";
import { site } from "@/lib/site";

type Image = { url: string; width: number; height: number; alt: string };

type Options = {
  title: string;
  description: string;
  /** Path starting with "/", for example "/about". Used for the canonical URL. */
  path: string;
  image?: Image;
  article?: { publishedTime: string; modifiedTime?: string };
};

export function pageMetadata({ title, description, path, image, article }: Options): Metadata {
  const img = image ?? site.ogImage;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: article ? "article" : "website",
      url: path,
      title,
      description,
      siteName: site.name,
      locale: "en_NG",
      images: [img],
      ...(article
        ? {
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime,
            authors: [site.name],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [img.url],
    },
  };
}
