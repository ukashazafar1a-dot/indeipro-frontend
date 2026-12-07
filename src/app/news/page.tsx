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
    <section className="grid w-full gap-x-10 gap-y-12 px-6 py-14 md:grid-cols-2 md:px-10">
      {posts.length === 0 ? (
        <p className="text-muted md:col-span-2">No news posts yet.</p>
      ) : (
        posts.map((post) => (
          <article key={post.id} className="group">
            <Link href={`/news/${post.slug}`} className="block">
              <div className="relative mb-5 aspect-[16/10] overflow-hidden bg-navy-mid">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url(${post.coverImageUrl || images.facility2})`,
                  }}
                />
              </div>
              <h2 className="font-display text-2xl font-bold text-navy transition-colors group-hover:text-gold md:text-[1.75rem]">
                {post.title}
              </h2>
              {post.excerpt ? (
                <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
              ) : null}
            </Link>
          </article>
        ))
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
      <h1 className="relative z-10 font-display text-5xl font-bold tracking-wide text-white/90 md:text-6xl lg:text-7xl">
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
          <p className="px-3 py-16 text-center text-sm text-muted md:px-4">
            Loading news…
          </p>
        }
      >
        <NewsGrid />
      </Suspense>
    </>
  );
}
