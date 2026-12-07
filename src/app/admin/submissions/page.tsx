"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, type Submission } from "@/lib/api";

export default function AdminSubmissionsPage() {
  const router = useRouter();
  const [items, setItems] = useState<Submission[]>([]);

  async function load() {
    try {
      const data = await apiFetch<{ submissions: Submission[] }>(
        "/api/submissions",
      );
      setItems(data.submissions);
    } catch {
      router.replace("/admin/login");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function markRead(id: string) {
    await apiFetch(`/api/submissions/${id}/read`, { method: "PATCH" });
    await load();
  }

  return (
    <div>
      <h1 className="mb-6 font-display text-3xl font-bold">Submissions</h1>
      <div className="space-y-4">
        {items.length === 0 ? (
          <p className="text-sm text-muted">No submissions yet.</p>
        ) : (
          items.map((item) => {
            const payload =
              typeof item.payload === "string"
                ? item.payload
                : JSON.stringify(item.payload, null, 2);
            return (
              <article
                key={item.id}
                className={`rounded-lg border p-4 ${
                  item.isRead
                    ? "border-navy/10 bg-white/70"
                    : "border-gold bg-white"
                }`}
              >
                <div className="mb-2 flex items-center justify-between gap-3">
                  <p className="text-xs font-bold tracking-widest uppercase">
                    {item.type} · {new Date(item.createdAt).toLocaleString()}
                  </p>
                  {!item.isRead ? (
                    <button
                      type="button"
                      onClick={() => markRead(item.id)}
                      className="text-xs font-bold tracking-wide text-navy uppercase"
                    >
                      Mark read
                    </button>
                  ) : (
                    <span className="text-xs text-muted">Read</span>
                  )}
                </div>
                <pre className="overflow-x-auto whitespace-pre-wrap text-sm text-navy/90">
                  {payload}
                </pre>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
