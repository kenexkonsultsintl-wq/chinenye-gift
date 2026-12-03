import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getArticles } from "@/sanity/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = ["/", "/about", "/expertise", "/work", "/resources", "/insights", "/contact", "/book"];
  // Guide page only appears once the guide is ready
  if (site.flags.guideReady) paths.push("/resources/business-structure-mistakes");

  const articles = await getArticles();

  return [
    ...paths.map((path) => ({ url: `${site.url}${path}` })),
    ...articles.map((a) => ({
      url: `${site.url}/insights/${a.slug}`,
      lastModified: new Date(a.updatedAt),
    })),
  ];
}
