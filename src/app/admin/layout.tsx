import Link from "next/link";

export const metadata = {
  title: "Admin — IndiePro",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f4f1ea] text-navy">
      <header className="border-b border-navy/10 bg-bg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/admin" className="font-display text-lg font-bold tracking-wide">
            INDIE PRO ADMIN
          </Link>
          <nav className="flex gap-4 text-xs font-semibold tracking-widest uppercase">
            <Link href="/admin">Dashboard</Link>
            <Link href="/admin/news">News</Link>
            <Link href="/admin/submissions">Submissions</Link>
            <Link href="/admin/intakes">Intakes</Link>
            <Link href="/">View site</Link>
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-5 py-8">{children}</div>
    </div>
  );
}
