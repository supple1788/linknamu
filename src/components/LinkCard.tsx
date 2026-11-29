import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  /** 클릭 수. undefined면 불러오는 중, null이면 표시하지 않음 */
  count?: number | null;
};

export default function LinkCard({ link, count }: Props) {
  return (
    // 클릭 수 집계를 위해 /go/[id] 를 거쳐 이동합니다. (프리페치가 집계되지 않도록 <a> 사용)
    <a
      href={`/go/${link.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="relative flex min-h-16 w-full items-center justify-center rounded-2xl border border-zinc-300 bg-white px-20 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 dark:border-zinc-700 dark:bg-zinc-900"
    >
      {link.title}
      <ClickBadge count={count} />
    </a>
  );
}

function ClickBadge({ count }: { count?: number | null }) {
  if (count === null) return null;

  const base =
    "absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium tabular-nums text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400";

  if (count === undefined) {
    return <span aria-hidden className={`${base} h-6 w-12 animate-pulse`} />;
  }

  return (
    <span className={base} aria-label={`클릭 ${count.toLocaleString("ko-KR")}회`}>
      {count.toLocaleString("ko-KR")}회
    </span>
  );
}
