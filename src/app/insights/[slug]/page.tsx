import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { ButtonLink } from "@/components/Button";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { categoryLabels, formatDate, getArticle, getArticleSlugs } from "@/sanity/queries";

const PLACEHOLDER = "__placeholder__";
const wrap = "mx-auto max-w-[1200px] px-5 sm:px-8";

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug === PLACEHOLDER) return { title: "Article not found" };
  const article = await getArticle(slug);
  if (!article) return { title: "Article not found" };
  return pageMetadata({
    title: article.seoTitle ?? `${article.title} | ${site.name}`,
    description: article.seoDescription ?? article.excerpt,
    path: `/insights/${slug}`,
    image: article.coverUrl
      ? {
          url: `${article.coverUrl}?w=1200&h=630&fit=crop&auto=format`,
          width: 1200,
          height: 630,
          alt: article.coverAlt ?? article.title,
        }
      : undefined,
    article: { publishedTime: article.publishedAt, modifiedTime: article.updatedAt },
  });
}

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mt-5 text-lg">{children}</p>,
    h2: ({ children }) => <h2 className="mt-10 text-2xl sm:text-3xl">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-8 text-xl sm:text-2xl">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="mt-6 border-l-4 border-flame pl-5 text-xl text-deep">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="mt-5 list-disc space-y-2 pl-6 text-lg">{children}</ul>,
    number: ({ children }) => <ol className="mt-5 list-decimal space-y-2 pl-6 text-lg">{children}</ol>,
  },
  marks: {
    link: ({ value, children }) => {
      const href: string = value?.href ?? "#";
      const external = /^https?:\/\//.test(href);
      return (
        <a
          href={href}
          className="font-semibold text-deep underline underline-offset-2"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) =>
      value?.url ? (
        <figure className="mt-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${value.url}?w=1200&auto=format`}
            alt={value.alt ?? ""}
            loading="lazy"
            className="w-full rounded-2xl"
          />
        </figure>
      ) : null,
  },
};

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === PLACEHOLDER) notFound();

  const article = await getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <article className={`${wrap} py-16 lg:py-24`}>
        <Link href="/insights" className="font-semibold text-deep">
          ← All insights
        </Link>
        <p className="mt-8 text-sm font-semibold uppercase tracking-wide text-deep">
          {categoryLabels[article.category] ?? article.category} • {formatDate(article.publishedAt)}
        </p>
        <h1 className="mt-3 max-w-4xl text-[clamp(2rem,4.5vw,3.75rem)]">{article.title}</h1>
        <p className="mt-5 max-w-[62ch] text-xl">{article.excerpt}</p>

        {article.coverUrl && (
          <div className="mt-10 overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${article.coverUrl}?w=1600&auto=format`}
              alt={article.coverAlt ?? ""}
              className="w-full object-cover"
            />
          </div>
        )}

        <div className="mt-10 max-w-[68ch]">
          <PortableText value={article.body ?? []} components={components} />
        </div>

        <p className="mt-12 max-w-[68ch] border-t border-deep/20 pt-6 text-[0.95rem] font-medium text-deep">
          By Chinenye Gift Ekene, Business & Workforce Strategist, Entrepreneur & Business Growth Advisor.
        </p>
      </article>

      <section className="bg-flame text-ink-strong">
        <div className={`${wrap} py-20`}>
          <h2 className="!text-ink-strong text-3xl sm:text-4xl">Have a similar challenge?</h2>
          <p className="mt-4 max-w-[56ch] text-lg text-ink-strong">
            Let’s discuss what your business needs and the most practical next step.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact">Let’s talk</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}