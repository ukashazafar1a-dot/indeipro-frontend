import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getApiUrl, type NewsPost } from "@/lib/api";
import { images } from "@/lib/content";

export const instant = false;

async function getPost(slug: string) {
  try {
    const res = await fetch(`${getApiUrl()}/api/news/${slug}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as {
      post: NewsPost;
      prev: { slug: string; title: string } | null;
      next: { slug: string; title: string } | null;
    };
  } catch {
    return null;
  }
}

async function NewsArticle({ slug }: { slug: string }) {
  const data = await getPost(slug);
  if (!data?.post) notFound();

  const { post, prev, next } = data;

  return (
    <article>
      {post.coverImageUrl ? (
        <div
          className="min-h-[280px] bg-cover bg-center md:min-h-[360px]"
          style={{
            backgroundImage: `url(${post.coverImageUrl || images.facilityHero})`,
          }}
        />
      ) : null}

      <div className="mx-auto max-w-3xl px-3 py-16 md:px-4">
        <h1 className="font-display text-4xl font-bold text-navy md:text-5xl">
          {post.title}
        </h1>
        {post.excerpt ? (
          <p className="mt-4 text-lg text-muted">{post.excerpt}</p>
        ) : null}

        {post.videoUrl ? (
          <div className="mt-8 aspect-video overflow-hidden bg-navy">
            <iframe
              src={post.videoUrl}
              title={post.title}
              className="h-full w-full"
              allowFullScreen
            />
          </div>
        ) : null}

        <div
          className="prose prose-neutral mt-10 max-w-none leading-relaxed text-navy/90"
          dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
        />

        <div className="mt-14 flex flex-col gap-6 border-t border-navy/10 pt-8 sm:flex-row sm:justify-between">
          {prev ? (
            <Link href={`/news/${prev.slug}`} className="text-sm text-navy">
              <span className="block text-[10px] tracking-widest text-muted uppercase">
                Previous
              </span>
              {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/news/${next.slug}`}
              className="text-right text-sm text-navy"
            >
              <span className="block text-[10px] tracking-widest text-muted uppercase">
                Next
              </span>
              {next.title}
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default async function NewsPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <Suspense
      fallback={
        <p className="px-5 py-20 text-center text-sm text-muted">
          Loading post…
        </p>
      }
    >
      <NewsArticle slug={slug} />
    </Suspense>
  );
}
