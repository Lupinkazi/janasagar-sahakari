import Link from "next/link";

export function Pagination({ page, pages, category, english }: { page: number; pages: number; category?: string; english?: boolean }) {
  if (pages < 2) return null;
  const href = (n: number) => `?page=${n}${category ? `&category=${category}` : ""}`;
  return (
    <nav className="content-section__inner" aria-label={english ? "Pages" : "पृष्ठहरू"}>
      {page > 1 && <Link prefetch={false} href={href(page - 1)}>← {english ? "Previous" : "अघिल्लो"}</Link>}
      {" "}<span>{page} / {pages}</span>{" "}
      {page < pages && <Link prefetch={false} href={href(page + 1)}>{english ? "Next" : "अर्को"} →</Link>}
    </nav>
  );
}
