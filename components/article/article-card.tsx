import Image from "next/image";
import Link from "next/link";

import type { PublicArticle } from "@/lib/db/articles";
import { formatDate } from "@/lib/utils/date";
import { cn } from "@/lib/utils/cn";

export function ArticleCard({
  article,
  priority = false,
  headingLevel = 2,
  size = "default",
}: {
  article: PublicArticle;
  priority?: boolean;
  /** Use 3 when the card sits under a section that already has an h2. */
  headingLevel?: 2 | 3;
  /** "lead" gives a larger title and the full excerpt. */
  size?: "default" | "lead";
}) {
  const Heading = headingLevel === 3 ? "h3" : "h2";
  const lead = size === "lead";
  return (
    <article className="group">
      <Link
        href={`/articles/${article.slug}`}
        className="bg-muted block overflow-hidden rounded-xl"
        tabIndex={-1}
        aria-hidden="true"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={article.coverImageUrl}
            alt={article.coverImageAlt}
            fill
            priority={priority}
            sizes={
              lead
                ? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            }
            className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
          />
        </div>
      </Link>
      <div className="mt-4">
        <Link className="eyebrow" href={`/category/${article.category.slug}`}>
          {article.category.name}
        </Link>
        <Heading
          className={cn(
            "mt-2 font-serif font-semibold text-balance",
            lead
              ? "text-[clamp(1.7rem,2.4vw,2.15rem)] leading-[1.08] tracking-[-0.03em]"
              : "text-[1.6rem] leading-[1.1] tracking-[-0.025em]",
          )}
        >
          <Link
            className="decoration-accent decoration-2 underline-offset-4 group-hover:underline"
            href={`/articles/${article.slug}`}
          >
            {article.title}
          </Link>
        </Heading>
        <p
          className={cn(
            "text-muted-foreground mt-3 leading-6",
            lead ? "text-base leading-7" : "line-clamp-3 text-sm",
          )}
        >
          {article.excerpt}
        </p>
        <p className="text-muted-foreground mt-3 text-xs font-semibold">
          <time dateTime={article.publishedAt}>
            {formatDate(article.publishedAt)}
          </time>
          , {article.readingTimeMinutes} min read
        </p>
      </div>
    </article>
  );
}
