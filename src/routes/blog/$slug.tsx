import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronRight, Download } from "lucide-react";
import { BlogCta } from "@/components/blog-cta";
import { JsonLd } from "@/components/json-ld";
import { useLocalPricing } from "@/components/local-pricing";
import { MarkdownBody } from "@/components/markdown-body";
import { SiteShell } from "@/components/site-shell";
import { blogSeoDescription, blogSeoTitle } from "@/data/blog-seo";
import { getPost, isMacStorageGuide, relatedPosts } from "@/data/blog";
import { SITE, WINDOWS_DOWNLOAD_HREF } from "@/data/site";
import { BUY_HREF } from "@/lib/buy";
import { blogPostingJsonLd, extractFaqsFromMarkdown, faqJsonLd, ogImage, pageHead } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { recordPostView } from "@/lib/post-views";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    if (params.slug === "grandperspective-vs-dissectmac") {
      throw redirect({
        to: "/blog/$slug",
        params: { slug: "grandperspective-vs-scanmydisk" },
        statusCode: 301,
      });
    }
    const post = getPost(params.slug);
    if (!post) throw notFound();
    const related = relatedPosts(params.slug).map(({ slug, title, excerpt, date, tags, author }) => ({
      slug,
      title,
      excerpt,
      date,
      tags,
      author,
    }));
    return { post, related };
  },
  headers: () => ({
    "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300",
  }),
  head: ({ loaderData }) => {
    if (!loaderData) {
      return pageHead({
        title: "Scan My Disk Blog",
        description: "Disk space guides from ScanMyDisk. Available now for Windows. macOS coming soon.",
        path: "/blog",
      });
    }
    const { post } = loaderData;
    const description = blogSeoDescription(post.slug, post.excerpt);
    return pageHead({
      title: blogSeoTitle(post.slug, `${post.title} | ${SITE.name}`),
      description,
      path: `/blog/${post.slug}`,
      type: "article",
      published: post.date,
      ogTitle: post.title,
      image: ogImage(post.slug),
    });
  },
  component: BlogPostPage,
  notFoundComponent: () => (
    <SiteShell>
      <div className="mx-auto max-w-xl px-6 py-32 text-center">
        <h1 className="text-3xl font-bold">Post not found</h1>
        <p className="mt-3 text-muted">That guide doesn't exist.</p>
        <Link to="/blog" className="mt-6 inline-block text-sm text-primary">
          Back to blog
        </Link>
      </div>
    </SiteShell>
  ),
});

function BlogPostPage() {
  const { post, related } = Route.useLoaderData();
  const price = useLocalPricing();
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    recordPostView({ data: post.slug })
      .then((result) => {
        if (!cancelled) setViews(result.views);
      })
      .catch(() => {
        if (!cancelled) setViews(null);
      });
    return () => {
      cancelled = true;
    };
  }, [post.slug]);

  const faqs = extractFaqsFromMarkdown(post.body);

  return (
    <SiteShell>
      <JsonLd
        data={blogPostingJsonLd({
          title: post.title,
          description: blogSeoDescription(post.slug, post.excerpt),
          slug: post.slug,
          date: post.date,
          author: post.author,
        })}
      />
      {faqs.length > 0 ? <JsonLd data={faqJsonLd(faqs)} /> : null}
      <article className="mx-auto max-w-3xl px-6 py-12">
        <Link
          to="/blog"
          className="mb-8 inline-flex items-center text-sm text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="mr-2 size-4" />
          Back to blog
        </Link>
        <header className="mb-8">
          <h1 className="font-display mb-6 text-4xl leading-tight font-medium tracking-tight text-fg md:text-5xl">
            {post.title}
          </h1>
          <div className="mb-8 flex items-center gap-4 border-b border-border pb-8 text-muted">
            <span className="font-medium text-fg">{post.author}</span>
            <span className="h-1 w-1 rounded-full bg-fg/20" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {views !== null ? (
              <>
                <span className="h-1 w-1 rounded-full bg-fg/20" />
                <span className="tabular-nums">
                  {views.toLocaleString()} {views === 1 ? "view" : "views"}
                </span>
              </>
            ) : null}
          </div>
          {isMacStorageGuide(post.slug) ? (
            <p className="mb-8 rounded-xl border border-border bg-card px-4 py-3 text-sm leading-relaxed text-muted">
              This article is a macOS storage guide. ScanMyDisk is currently available for Windows 10
              and Windows 11. The macOS version is coming soon.
            </p>
          ) : (
            <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-primary/25 bg-card p-4 sm:flex-row sm:items-center sm:px-5">
              <div className="text-sm leading-snug">
                <p className="font-semibold text-fg">
                  See what’s eating your C: drive in seconds — Free to Scan
                </p>
                <p className="mt-0.5 text-muted">
                  {SITE.brand} gives you 9 Explore Views, SHA-256 duplicates &amp; Cleanup Profiles free. Early Bird cleanup unlock: {price.lifetimePrice} (reg. <s>{price.regularPrice}</s>).
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <a
                  href={WINDOWS_DOWNLOAD_HREF}
                  download="ScanMyDisk-Setup-x64.exe"
                  data-ml-goal="download_installer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-primary-fg transition-all hover:brightness-110"
                >
                  <Download className="size-3.5 shrink-0" />
                  <span>Download Free</span>
                </a>
                <a
                  href={BUY_HREF}
                  data-ml-goal="initiate_checkout"
                  data-ml-goal-plan="pro"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg px-3.5 py-2 text-xs font-medium whitespace-nowrap text-fg transition-colors hover:border-primary/40"
                >
                  <span>Unlock · {price.lifetimePrice} Early Bird</span>
                  <ArrowRight className="size-3.5 shrink-0 text-primary" />
                </a>
              </div>
            </div>
          )}
        </header>
        <div>
          <MarkdownBody markdown={post.body} />
        </div>

        <BlogCta isMac={isMacStorageGuide(post.slug)} />

        <section className="mt-12 border-t border-border pt-8">
          <h2 className="font-display mb-4 text-xl font-medium text-fg">Continue Reading</h2>
          <div className="grid gap-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                to="/blog/$slug"
                params={{ slug: r.slug }}
                className="group flex items-start gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/30"
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-fg transition-colors group-hover:text-primary">
                    {r.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-sm text-muted">{r.excerpt}</p>
                </div>
                <ChevronRight className="mt-1 h-5 w-5 text-muted transition-colors group-hover:text-primary" />
              </Link>
            ))}
          </div>
        </section>
      </article>
    </SiteShell>
  );
}
