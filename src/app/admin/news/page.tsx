"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, type NewsPost } from "@/lib/api";

const emptyForm = {
  slug: "",
  title: "",
  excerpt: "",
  coverImageUrl: "",
  bodyHtml: "",
  status: "published" as "draft" | "published",
};

export default function AdminNewsPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    try {
      const data = await apiFetch<{ posts: NewsPost[] }>("/api/news/admin/all");
      setPosts(data.posts);
    } catch {
      router.replace("/admin/login");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await apiFetch("/api/news/admin", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setForm(emptyForm);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this post?")) return;
    await apiFetch(`/api/news/admin/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-10">
      <h1 className="font-display text-3xl font-bold">News</h1>

      <form
        onSubmit={onSubmit}
        className="space-y-3 rounded-lg border border-navy/10 bg-white p-6"
      >
        <h2 className="font-display text-xl font-bold">New post</h2>
        {(
          [
            ["title", "Title"],
            ["slug", "Slug"],
            ["excerpt", "Excerpt"],
            ["coverImageUrl", "Cover image URL"],
          ] as const
        ).map(([key, label]) => (
          <label key={key} className="block text-sm font-semibold">
            {label}
            <input
              className="mt-1 w-full border border-navy/20 px-3 py-2"
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              required={key === "title" || key === "slug"}
            />
          </label>
        ))}
        <label className="block text-sm font-semibold">
          Body HTML
          <textarea
            className="mt-1 w-full border border-navy/20 px-3 py-2"
            rows={5}
            value={form.bodyHtml}
            onChange={(e) => setForm({ ...form, bodyHtml: e.target.value })}
            required
          />
        </label>
        <label className="block text-sm font-semibold">
          Status
          <select
            className="mt-1 w-full border border-navy/20 px-3 py-2"
            value={form.status}
            onChange={(e) =>
              setForm({
                ...form,
                status: e.target.value as "draft" | "published",
              })
            }
          >
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </label>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <button
          type="submit"
          disabled={saving}
          className="bg-navy px-5 py-2 text-xs font-bold tracking-wide text-white uppercase disabled:opacity-60"
        >
          {saving ? "Saving..." : "Create post"}
        </button>
      </form>

      <div className="space-y-3">
        {posts.map((post) => (
          <div
            key={post.id}
            className="flex flex-col gap-2 rounded-lg border border-navy/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-semibold">{post.title}</p>
              <p className="text-xs text-muted">
                /{post.slug} · {post.status}
              </p>
            </div>
            <button
              type="button"
              onClick={() => remove(post.id)}
              className="text-xs font-bold tracking-wide text-red-700 uppercase"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
