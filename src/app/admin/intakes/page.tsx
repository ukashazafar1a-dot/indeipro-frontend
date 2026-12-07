"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, type Submission } from "@/lib/api";

type IntakePayload = {
  fullName?: string;
  email?: string;
  cellPhone?: string;
  dateOfBirth?: string;
  [key: string]: unknown;
};

export default function AdminIntakesPage() {
  const router = useRouter();
  const [items, setItems] = useState<Submission[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  async function load() {
    try {
      const data = await apiFetch<{ submissions: Submission[] }>(
        "/api/submissions",
      );
      setItems(data.submissions.filter((s) => s.type === "player_intake"));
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
      <h1 className="mb-6 font-display text-3xl font-bold">Player Intakes</h1>

      {items.length === 0 ? (
        <p className="text-sm text-muted">No intake submissions yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-navy/10">
          <table className="w-full text-sm">
            <thead className="border-b border-navy/10 bg-bg">
              <tr>
                {["Player", "Email", "Cell", "DOB", "Submitted", "Status", ""].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-bold tracking-wide text-navy/60 uppercase"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                let pl: IntakePayload = {};
                try {
                  pl = JSON.parse(typeof item.payload === "string" ? item.payload : "{}");
                } catch {/* */}
                const isExpanded = expanded === item.id;

                return (
                  <>
                    <tr
                      key={item.id}
                      className={`border-b border-navy/5 ${
                        item.isRead ? "bg-white/70" : "bg-white font-medium"
                      }`}
                    >
                      <td className="px-4 py-3">{pl.fullName ?? "—"}</td>
                      <td className="px-4 py-3 text-navy/70">{pl.email ?? "—"}</td>
                      <td className="px-4 py-3 text-navy/70">{pl.cellPhone ?? "—"}</td>
                      <td className="px-4 py-3 text-navy/70">{pl.dateOfBirth ?? "—"}</td>
                      <td className="px-4 py-3 text-navy/50">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">
                        {item.isRead ? (
                          <span className="text-xs text-muted">Read</span>
                        ) : (
                          <span className="rounded-full bg-gold px-2 py-0.5 text-xs font-bold text-white">New</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-3">
                          <button
                            onClick={() => setExpanded(isExpanded ? null : item.id)}
                            className="text-xs font-bold text-navy uppercase hover:text-gold"
                          >
                            {isExpanded ? "Collapse" : "View"}
                          </button>
                          {!item.isRead && (
                            <button
                              onClick={() => markRead(item.id)}
                              className="text-xs font-bold text-navy/50 uppercase hover:text-navy"
                            >
                              Mark read
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr key={`${item.id}-detail`} className="bg-bg">
                        <td colSpan={7} className="px-4 py-4">
                          <pre className="overflow-x-auto whitespace-pre-wrap rounded bg-white/80 p-4 text-xs text-navy/90">
                            {JSON.stringify(pl, null, 2)}
                          </pre>
                        </td>
                      </tr>
                    )}
                  </>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
