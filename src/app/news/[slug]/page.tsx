import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getApiUrl, type NewsPost } from "@/lib/api";

export const instant = false;

/** Live single-post template uses this shared facility banner (not each post cover) */
const POST_HERO =
  "https://indiepro.com/wp-content/uploads/2026/01/b6ba0d9e796389f44f15dcce7ef5ef01388f6667-scaled.jpg";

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

function ChevronLeft() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 256 512"
      className="h-[1em] w-[1em] fill-current"
    >
      <path d="M31.7 239l136-136c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9L127.9 256l96.4 96.4c9.4 9.4 9.4 24.6 0 33.9L201.7 409c-9.4 9.4-24.6 9.4-33.9 0l-136-136c-9.5-9.4-9.5-24.6-.1-34z" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 256 512"
      className="h-[1em] w-[1em] fill-current"
    >
      <path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z" />
    </svg>
  );
}

async function NewsArticle({ slug }: { slug: string }) {
  const data = await getPost(slug);
  if (!data?.post) notFound();

  const { post, prev, next } = data;
  // Live: caption under title only on video posts; body only on non-video posts
  const showCaption = Boolean(post.videoUrl && post.excerpt);
  const bodyText = post.bodyHtml?.replace(/<[^>]+>/g, "").trim() ?? "";
  const showBody = !post.videoUrl && bodyText.length > 0;

  return (
    <article>
      {/* Shared 500px hero — matches live Elementor banner */}
      <div
        className="h-[320px] w-full bg-cover bg-center md:h-[500px]"
        style={{ backgroundImage: `url(${POST_HERO})` }}
        role="img"
        aria-hidden
      />

      {/* Live content column ~1240px, ~92px inset at 1440 */}
      <div className="mx-auto w-full max-w-[1240px] px-5 pt-10 pb-16 sm:px-8 md:px-0 md:pt-12 md:pb-20">
        {/* Live: Oswald 400 / 48px / black / lh 1 */}
        <h1 className="font-display text-[32px] leading-none font-normal text-black md:text-[48px] md:whitespace-nowrap">
          {post.title}
        </h1>

        {showCaption ? (
          // Live caption: Helvetica 20px / black / lh 34 / mt 20
          <p className="mt-5 font-[Helvetica,Arial,sans-serif] text-[20px] leading-[34px] font-normal text-black">
            {post.excerpt}
          </p>
        ) : null}

        {post.videoUrl ? (
          <div className={`${showCaption ? "mt-0" : "mt-5"} w-full bg-black`}>
            <video
              className="aspect-video h-auto w-full"
              controls
              playsInline
              preload="metadata"
              src={post.videoUrl}
            />
          </div>
        ) : null}

        {/* Live body: Helvetica 20px / black / lh 34 */}
        {showBody ? (
          <div
            className="news-body mt-5 font-[Helvetica,Arial,sans-serif] text-[20px] leading-[34px] font-normal text-black [&_a]:text-[#182c52] [&_a]:underline [&_strong]:font-bold [&_p]:mb-0 [&_p+p]:mt-0"
            dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
          />
        ) : null}

        {/* Prev / Next — live Elementor post navigation */}
        <nav
          className="mt-14 flex items-stretch gap-0 border-t border-transparent pt-2"
          aria-label="Post Navigation"
        >
          <div className="flex min-w-0 flex-1">
            {prev ? (
              <Link
                href={`/news/${prev.slug}`}
                className="group flex min-w-0 items-start gap-3 text-black"
              >
                <span className="mt-1 text-[18px] text-[#182c52]">
                  <ChevronLeft />
                </span>
                <span className="min-w-0">
                  <span className="block font-[Helvetica,Arial,sans-serif] text-[16px] font-normal uppercase">
                    Previous
                  </span>
                  <span className="mt-1 block font-[Helvetica,Arial,sans-serif] text-[14px] font-normal text-[#182c52] group-hover:underline">
                    {prev.title}
                  </span>
                </span>
              </Link>
            ) : null}
          </div>

          {(prev || next) && (
            <div className="mx-4 w-px shrink-0 self-stretch bg-gold" aria-hidden />
          )}

          <div className="flex min-w-0 flex-1 justify-end">
            {next ? (
              <Link
                href={`/news/${next.slug}`}
                className="group flex min-w-0 items-start gap-3 text-right text-black"
              >
                <span className="min-w-0">
                  <span className="block font-[Helvetica,Arial,sans-serif] text-[16px] font-normal uppercase">
                    Next
                  </span>
                  <span className="mt-1 block font-[Helvetica,Arial,sans-serif] text-[14px] font-normal text-[#182c52] group-hover:underline">
                    {next.title}
                  </span>
                </span>
                <span className="mt-1 text-[18px] text-[#182c52]">
                  <ChevronRight />
                </span>
              </Link>
            ) : null}
          </div>
        </nav>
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
        <p className="px-5 py-20 text-center text-sm text-black">Loading post…</p>
      }
    >
      <NewsArticle slug={slug} />
    </Suspense>
  );
}
