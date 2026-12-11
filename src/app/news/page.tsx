import { Suspense } from "react";
import Link from "next/link";
import { getApiUrl, type NewsPost } from "@/lib/api";
import { images } from "@/lib/content";

export const metadata = { title: "News" };

async function getPosts(): Promise<NewsPost[]> {
  try {
    const res = await fetch(`${getApiUrl()}/api/news`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = (await res.json()) as { posts: NewsPost[] };
    return data.posts ?? [];
  } catch {
    return [];
  }
}

async function NewsGrid() {
  const posts = await getPosts();

  return (
    // Live: 2-col grid ~606px cards, columnGap 33px, rowGap 37px, side inset ~90px
    <section className="mx-auto grid w-full max-w-[1244px] grid-cols-1 gap-x-[33px] gap-y-[37px] px-5 py-14 sm:px-8 md:grid-cols-2 md:px-0 md:py-16">
      {posts.length === 0 ? (
        <p className="text-[#182c52] md:col-span-2">No news posts yet.</p>
      ) : (
        posts.map((post) => {
          const src = post.coverImageUrl || images.facility2;
          return (
            <article key={post.id} className="group min-w-0">
              <Link href={`/news/${post.slug}`} className="block">
                {/* Live uses natural image aspect (16:9 or ~3:2), full card width */}
                <div className="relative mb-5 w-full overflow-hidden bg-navy-mid">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt=""
                    className="block h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                {/* Live: Oswald 600 / 27px / #182C52 / lh 35.1 / mb 9px */}
                <h2 className="mb-[9px] font-display text-[27px] leading-[35.1px] font-semibold text-[#182c52] transition-colors group-hover:text-gold">
                  {post.title}
                </h2>
                {post.excerpt ? (
                  // Live: Helvetica 400 / 15px / #182C52 / lh 22.5px
                  <p className="font-[Helvetica,Arial,sans-serif] text-[15px] leading-[22.5px] font-normal text-[#182c52]">
                    {post.excerpt}
                  </p>
                ) : null}
              </Link>
            </article>
          );
        })
      )}
    </section>
  );
}

function NewsHero() {
  return (
    <div
      className="relative flex min-h-[320px] flex-col items-center justify-center px-3 py-16 md:min-h-[400px] md:px-4"
      style={{
        backgroundImage: `url(${images.newsHero})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/45" aria-hidden />
      {/* Live hero title: Oswald 500 / 74px / white */}
      <h1 className="relative z-10 font-display text-5xl font-medium tracking-wide text-white md:text-[74px] md:leading-none">
        News
      </h1>
      <div className="relative z-10 mt-4 inline-flex items-center gap-2 font-display text-2xl font-bold tracking-wide uppercase md:text-3xl">
        <span className="text-white">INDIE</span>
        <span className="rounded bg-gold px-2 py-0.5 text-navy">PRO</span>
      </div>
    </div>
  );
}

export default function NewsPage() {
  return (
    <>
      <NewsHero />
      <Suspense
        fallback={
          <p className="px-3 py-16 text-center text-sm text-[#182c52] md:px-4">
            Loading news…
          </p>
        }
      >
        <NewsGrid />
      </Suspense>
    </>
  );
}
