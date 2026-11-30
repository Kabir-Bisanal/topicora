import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ArticleCard } from "@/components/article/article-card";
import { Container } from "@/components/ui/container";
import {
  getAllCategories,
  getCategoryArticleCounts,
  getFeaturedArticle,
  getPublishedArticles,
} from "@/lib/db/articles";
import { formatDate } from "@/lib/utils/date";

export const revalidate = 300;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [featured, latest, categories, counts] = await Promise.all([
    getFeaturedArticle(),
    getPublishedArticles({ pageSize: 12 }),
    getAllCategories(),
    getCategoryArticleCounts(),
  ]);

  const recent = latest.articles.filter(
    (article) => article.id !== featured?.id,
  );
  const leads = recent.slice(0, 2);
  const more = recent.slice(2, 7);

  return (
    <>
      <Container className="pt-8 pb-14 sm:pt-12 sm:pb-20">
        <div className="border-border mb-8 flex flex-col gap-x-8 gap-y-2 border-b pb-6 sm:mb-10 lg:flex-row lg:items-baseline lg:justify-between">
          <h1 className="font-serif text-2xl font-semibold tracking-[-0.02em] sm:text-[1.75rem] lg:shrink-0">
            Ideas worth understanding, made practical.
          </h1>
          <p className="text-muted-foreground max-w-md text-base leading-7 lg:text-right">
            Long reads on technology, money, culture and everyday choices, with
            the reasoning and sources laid out.
          </p>
        </div>

        {featured ? (
          <article className="group grid items-center gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14">
            <Link
              className="bg-muted relative block aspect-[16/10] overflow-hidden rounded-2xl"
              href={`/articles/${featured.slug}`}
              tabIndex={-1}
              aria-hidden="true"
            >
              <Image
                src={featured.coverImageUrl}
                alt={featured.coverImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.015]"
              />
            </Link>
            <div>
              <Link
                className="eyebrow"
                href={`/category/${featured.category.slug}`}
              >
                {featured.category.name}
              </Link>
              <h2 className="mt-4 font-serif text-[clamp(2.1rem,3.3vw,3.25rem)] leading-[1.04] font-[560] tracking-[-0.035em] text-balance">
                <Link
                  className="decoration-accent decoration-[0.06em] underline-offset-[0.12em] group-hover:underline"
                  href={`/articles/${featured.slug}`}
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="text-muted-foreground mt-6 text-lg leading-8">
                {featured.excerpt}
              </p>
              <p className="text-muted-foreground mt-6 text-sm font-semibold">
                <time dateTime={featured.publishedAt}>
                  {formatDate(featured.publishedAt)}
                </time>
                , {featured.readingTimeMinutes} min read
              </p>
            </div>
          </article>
        ) : null}
      </Container>

      {recent.length ? (
        <section
          className="border-border bg-surface border-y py-14 sm:py-18"
          aria-labelledby="latest-heading"
        >
          <Container>
            <div className="mb-10 flex items-baseline justify-between gap-5">
              <h2 className="headline-md" id="latest-heading">
                Latest
              </h2>
              <Link
                className="text-accent text-sm font-bold underline-offset-4 hover:underline"
                href="/articles"
              >
                All articles
              </Link>
            </div>
            <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-14">
              <div className="grid gap-12 md:grid-cols-2 md:gap-8">
                {leads.map((article) => (
                  <ArticleCard
                    article={article}
                    headingLevel={3}
                    size="lead"
                    key={article.id}
                  />
                ))}
              </div>
              {more.length ? (
                <div className="lg:border-border lg:border-l lg:pl-10">
                  <h3 className="text-muted-foreground text-sm font-bold">
                    Also recent
                  </h3>
                  <ol className="divide-border mt-2 divide-y">
                    {more.map((article) => (
                      <li className="py-5" key={article.id}>
                        <Link
                          className="eyebrow"
                          href={`/category/${article.category.slug}`}
                        >
                          {article.category.name}
                        </Link>
                        <p className="mt-1.5 font-serif text-xl leading-snug font-semibold tracking-[-0.015em] text-balance">
                          <Link
                            className="decoration-accent decoration-2 underline-offset-4 hover:underline"
                            href={`/articles/${article.slug}`}
                          >
                            {article.title}
                          </Link>
                        </p>
                        <p className="text-muted-foreground mt-2 text-xs font-semibold">
                          <time dateTime={article.publishedAt}>
                            {formatDate(article.publishedAt)}
                          </time>
                          , {article.readingTimeMinutes} min read
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}
            </div>
          </Container>
        </section>
      ) : null}

      <Container className="py-14 sm:py-20">
        <h2 className="headline-md mb-9">Explore by category</h2>
        <div className="border-border grid border-t border-l sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((item) => {
            const count = counts[item.slug] ?? 0;
            return (
              <Link
                className="group border-border bg-surface hover:bg-muted flex min-h-52 flex-col border-r border-b p-6 transition-colors"
                href={`/category/${item.slug}`}
                key={item.id}
              >
                <h3 className="group-hover:text-accent font-serif text-2xl font-semibold tracking-tight">
                  {item.name}
                </h3>
                <p className="text-muted-foreground mt-3 text-sm leading-6">
                  {item.description}
                </p>
                <p className="text-muted-foreground mt-auto pt-6 text-xs font-semibold">
                  {count === 1 ? "1 article" : `${count} articles`}
                </p>
              </Link>
            );
          })}
        </div>
      </Container>
    </>
  );
}
