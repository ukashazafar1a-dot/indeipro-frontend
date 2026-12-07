"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<{ admin: { email: string } }>("/api/auth/me")
      .then((data) => setEmail(data.admin.email))
      .catch(() => router.replace("/admin/login"));
  }, [router]);

  async function logout() {
    await apiFetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
  }

  if (!email) {
    return <p className="text-sm text-muted">Checking session...</p>;
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">Dashboard</h1>
          <p className="text-sm text-muted">Signed in as {email}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="border border-navy px-4 py-2 text-xs font-bold tracking-wide uppercase"
        >
          Log out
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Link
          href="/admin/news"
          className="rounded-lg border border-navy/10 bg-white p-6 shadow-sm transition hover:border-gold"
        >
          <h2 className="font-display text-xl font-bold">News</h2>
          <p className="mt-2 text-sm text-muted">
            Create, edit, and publish news posts.
          </p>
        </Link>
        <Link
          href="/admin/submissions"
          className="rounded-lg border border-navy/10 bg-white p-6 shadow-sm transition hover:border-gold"
        >
          <h2 className="font-display text-xl font-bold">Submissions</h2>
          <p className="mt-2 text-sm text-muted">
            View contact form messages from the site.
          </p>
        </Link>
      </div>
    </div>
  );
}
