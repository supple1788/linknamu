import { Suspense } from "react";
import { connection } from "next/server";
import type { LinkItem } from "@/data/profile";
import { getClickCounts } from "@/lib/mongodb";
import LinkCard from "./LinkCard";

type ListProps = {
  links: LinkItem[];
  /** undefined면 클릭 수를 불러오는 중, null이면 클릭 수를 표시하지 않음 */
  counts?: Record<string, number> | null;
};

function LinkListView({ links, counts }: ListProps) {
  return (
    <ul className="flex w-full flex-col gap-6">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={counts === undefined ? undefined : counts === null ? null : (counts[link.id] ?? 0)}
          />
        </li>
      ))}
    </ul>
  );
}

// 클릭 수는 요청할 때마다 DB에서 새로 읽습니다.
async function LinkListWithCounts({ links }: { links: LinkItem[] }) {
  await connection();
  const counts = await getClickCounts();
  return <LinkListView links={links} counts={counts} />;
}

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 링크 카드는 바로 보여주고, 클릭 수만 뒤이어 채워 넣습니다.
  return (
    <Suspense fallback={<LinkListView links={links} />}>
      <LinkListWithCounts links={links} />
    </Suspense>
  );
}
