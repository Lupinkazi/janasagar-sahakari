import Link from "next/link";

export function Pagination({ page, pages, category }: { page: number; pages: number; category?: string }) {
  if (pages < 2) return null;
  const href = (n: number) => `?page=${n}${category ? `&category=${category}` : ""}`;
  return (
    <nav className="content-section__inner" aria-label="पृष्ठहरू">
      {page > 1 && <Link prefetch={false} href={href(page - 1)}>← अघिल्लो</Link>}
      {" "}<span>{page} / {pages}</span>{" "}
      {page < pages && <Link prefetch={false} href={href(page + 1)}>अर्को →</Link>}
    </nav>
  );
}
